#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

title="$1"
type="$2"
assignee="$3"
labels="${4:-}"
body="$(cat)"

if [ "${body%%$'\n'*}" != "# $type" ]; then
  echo "Body must start with '# $type'. Pass the title only as the first argument." >&2
  exit 1
fi

repository="$(gh repo view --json nameWithOwner --jq '.nameWithOwner')"

label_args=()
if [ -n "$labels" ]; then
  IFS=',' read -ra label_names <<< "$labels"
  for name in "${label_names[@]}"; do
    label_args+=(-f "labels[]=$name")
  done
fi

gh api -X POST "repos/$repository/issues" -f title="$title" -f type="$type" -f body="$body" -f "assignees[]=$assignee" ${label_args[@]+"${label_args[@]}"} --jq '"\(.html_url) (type: \(.type.name // "None"))"'
