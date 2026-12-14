#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"

if [ "$#" -ne 1 ] || { [ "$1" != "open" ] && [ "$1" != "close" ]; }; then
  echo "Usage: make server {open|close}" >&2
  exit 1
fi

mode="$1"
tag="${TAG:-latest}"
platform="linux/amd64"
name="oreamo-server-$mode-$tag"

staging="$(mktemp -d)"
trap 'rm -rf "$staging"' EXIT

mkdir -p "$staging/oreamo/litellm" "$root/bundle"
cp "$root/agent/docker/litellm/config.yaml" "$staging/oreamo/litellm/"
cp "$root/compose.production.yaml" "$staging/oreamo/compose.yaml"
cp "$root/scripts/server-init.sh" "$staging/oreamo/init.sh"
chmod +x "$staging/oreamo/init.sh"
printf "OREAMO_VERSION='%s'\nBUNDLE_MODE='%s'\n" "$tag" "$mode" > "$staging/oreamo/release.env"

if [ "$mode" = "close" ]; then
  mkdir -p "$staging/oreamo/localstack/init"
  cp "$root/api/docker/localstack/init/init-s3.sh" "$staging/oreamo/localstack/init/"
  chmod +x "$staging/oreamo/localstack/init/init-s3.sh"

  images=()
  while IFS= read -r image; do
    images+=("$image")
  done < <(sed -n 's/^ *image: *//p' "$root/compose.production.yaml" | sed "s/\${OREAMO_VERSION}/$tag/")

  for image in "${images[@]}"; do
    docker pull --platform "$platform" "$image"
  done
  docker save --platform "$platform" -o "$staging/oreamo/images.tar" "${images[@]}"
fi

COPYFILE_DISABLE=1 tar --no-xattrs -C "$staging" -cf "$root/bundle/$name.tar" oreamo

cd "$root/bundle"
if command -v sha256sum > /dev/null; then
  sha256sum "$name.tar" > "$name.tar.sha256"
else
  shasum -a 256 "$name.tar" > "$name.tar.sha256"
fi

echo "bundle/$name.tar"
echo "bundle/$name.tar.sha256"
