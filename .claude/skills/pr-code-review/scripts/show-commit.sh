#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

commit="$(git rev-parse --verify "$1^{commit}")"

git show --stat --patch "$commit"
