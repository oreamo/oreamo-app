#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

echo "### Repository"
pwd
echo

echo "### Assignee"
email="$(git config user.email || true)"
assignee=""
if [ -n "$email" ]; then
  assignee="$(gh api -X GET search/users -f q="$email in:email" --jq '.items[0].login // empty')"
fi
echo "${assignee:-None}"
echo

echo "### Labels"
gh label list --limit 100 --json name,description --jq '.[] | "- \(.name): \(.description)"'
echo

echo "### Open Issues"
gh issue list --state open --limit 100 \
  --json number,title \
  --jq 'if length == 0 then "None" else .[] | "- #\(.number): \(.title)" end'
