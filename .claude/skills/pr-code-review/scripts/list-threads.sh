#!/usr/bin/env bash
set -euo pipefail

number="$1"
if ! [[ "$number" =~ ^[0-9]+$ ]]; then
  echo "Pull request number must be digits." >&2
  exit 1
fi

gh api graphql --paginate -F owner='{owner}' -F repo='{repo}' -F number="$number" -f query='
  query($owner: String!, $repo: String!, $number: Int!, $endCursor: String) {
    repository(owner: $owner, name: $repo) {
      pullRequest(number: $number) {
        reviewThreads(first: 100, after: $endCursor) {
          pageInfo { hasNextPage endCursor }
          nodes {
            id
            isResolved
            path
            line
            originalLine
            comments(first: 50) {
              nodes {
                author { login }
                body
                createdAt
                originalCommit { abbreviatedOid }
              }
            }
          }
        }
      }
    }
  }' --jq '.data.repository.pullRequest.reviewThreads.nodes[] | select(.isResolved | not)'
