#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

random() {
  head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n'
}

ask() {
  local name="$1" message="$2" default="${3:-}" value

  while true; do
    read -r -p "$message${default:+ [$default]}: " value
    value="${value:-$default}"
    if [ -n "$value" ] && [[ "$value" != *"'"* ]]; then
      break
    fi
    echo "Enter a value without single quotes." >&2
  done

  printf -v "$name" '%s' "$value"
}

ask_secret() {
  local name="$1" message="$2" length="$3" value

  while true; do
    read -r -s -p "$message (Enter to generate): " value
    echo
    value="${value:-$(random)}"
    if [ "${#value}" -ge "$length" ] && [[ "$value" != *"'"* ]]; then
      break
    fi
    echo "Enter at least $length characters without single quotes." >&2
  done

  printf -v "$name" '%s' "$value"
}

if ! docker compose version > /dev/null 2>&1; then
  echo "Docker with Compose is not installed." >&2
  exit 1
fi

if [ -e .env ]; then
  echo ".env already exists. Edit it and run 'docker compose up -d'." >&2
  exit 1
fi

. ./release.env

if [ "$BUNDLE_MODE" = "close" ]; then
  docker load -i images.tar
fi

ask HOST "Server domain or IP" "localhost"
ask WEB_PORT "Web port" "3000"
ask API_PORT "API port" "8080"

web_url="http://$HOST"
[ "$WEB_PORT" = "80" ] || web_url="$web_url:$WEB_PORT"
api_url="http://$HOST"
[ "$API_PORT" = "80" ] || api_url="$api_url:$API_PORT"

ask WEB_URL "Web URL opened in the browser" "$web_url"
ask API_URL "API URL called by the browser" "$api_url"
WEB_URL="${WEB_URL%/}"
API_URL="${API_URL%/}"

COOKIE_SECURE="false"
[[ "$WEB_URL" != https://* ]] || COOKIE_SECURE="true"

ask_secret DB_PASSWORD "Database password" 8
ask_secret JWT_SECRET "JWT secret" 32
ask_secret SERVER_KEY "Server key between api and agent" 16
ask INITIAL_PASSWORD "Initial password of new users"
LITELLM_MASTER_KEY="sk-$(random)"
LLM_API_KEY_SECRET="$(random)"

if [ "$BUNDLE_MODE" = "close" ]; then
  COMPOSE_PROFILES="close"
  AWS_REGION="ap-northeast-2"
  S3_ENDPOINT="http://localstack:4566"
  S3_BUCKET="oreamo"
  S3_ACCESS_KEY="test"
  S3_SECRET_KEY="test"
else
  COMPOSE_PROFILES=""
  ask AWS_REGION "AWS region" "ap-northeast-2"
  ask S3_ENDPOINT "S3 endpoint" "https://s3.$AWS_REGION.amazonaws.com"
  ask S3_BUCKET "S3 bucket"
  ask S3_ACCESS_KEY "S3 access key"
  ask S3_SECRET_KEY "S3 secret key"
fi

umask 077
for name in COMPOSE_PROFILES OREAMO_VERSION WEB_PORT API_PORT WEB_URL API_URL COOKIE_SECURE \
  DB_PASSWORD JWT_SECRET SERVER_KEY INITIAL_PASSWORD \
  AWS_REGION S3_ENDPOINT S3_BUCKET S3_ACCESS_KEY S3_SECRET_KEY \
  LITELLM_MASTER_KEY LLM_API_KEY_SECRET; do
  printf "%s='%s'\n" "$name" "${!name}"
done > .env

echo
echo ".env is written. Start the services with:"
echo "  docker compose up -d"
echo "Change the passwords of the initial accounts after the first sign in."
