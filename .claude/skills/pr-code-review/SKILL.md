---
name: pr-code-review
description: Use when user requests to review a pull request.
allowed-tools: Bash(gh pr view:*), Bash(gh pr diff:*), mcp__github_inline_comment__create_inline_comment
---

### Overview

Reviews a pull request and leaves each finding as a comment on its line.

### Rules

- Language: Write in Korean, following the templates, with a brief title.
- Verified Only: Report only verified problems of this pull request.
- Read Only: Never change the code, approve, or merge.
- Stop On Failure: If a command fails, show its output and stop.

### Pipeline

#### 1. Collect

```bash
gh pr view $ARGUMENTS --json title,body,files
gh pr diff $ARGUMENTS
```

#### 2. Review

- Run the three reviews, reading the related code beyond the diff.
- Domain: Whether the domain is consistent across the whole application, down to details like field order, and properly designed.
- Convention: Based on `CLAUDE.md`, `.claude/rules` and existing code.
    - `Violation`: A convention is not followed.
    - `New`: No convention covers it yet.
    - `Suggestion`: The convention is better to change.
- Defect: Expected errors, and how to test them on the screen.

#### 3. Comment

- Write each finding with `${CLAUDE_SKILL_DIR}/templates/{review}-review-template.md`, and leave it with `mcp__github_inline_comment__create_inline_comment` with `confirmed: true`.
- Leave no other comment. If the tool is not available, answer with the findings instead.
