#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

thread="$1"
commit="$(git rev-parse --verify --short "$2^{commit}")"

gh api graphql -f thread="$thread" -f body="Resolved by commit $commit" -f query='
  mutation($thread: ID!, $body: String!) {
    addPullRequestReviewThreadReply(input: {pullRequestReviewThreadId: $thread, body: $body}) {
      comment { url }
    }
  }'

gh api graphql -f thread="$thread" -f query='
  mutation($thread: ID!) {
    resolveReviewThread(input: {threadId: $thread}) {
      thread { isResolved }
    }
  }'
