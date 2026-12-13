---
name: git-issue-create
description: Use when user requests to create or register an issue.
allowed-tools: Bash(bash ${CLAUDE_SKILL_DIR}/scripts/*)
---

### Overview

Organizes the request, writes the issue, and creates it.

### Rules

- No Invention: Write the issue only from the request and confirmed facts. Do not add tasks that the user did not ask for.
- Public Repository: Never write secrets, credentials, personal information or internal information in the issue.
- No Authorship: Do not add any Claude authorship line to the issue.
- Create Only: Do not update, close or comment on issues.
- Script Only: Never run `gh issue create` or `gh api` directly. Use only the scripts below.
- Stop On Failure: If a script fails, show its output and stop. Do not retry.

### Pipeline

#### 1. Collect

```bash
bash ${CLAUDE_SKILL_DIR}/scripts/collect-context.sh
```

- If `Assignee` is `None`, stop.
- If `Open Issues` already has the same work, show it and stop.

#### 2. Write

- Select one type.
  - `Feature`: adding or improving features.
  - `Bug`: fixing unintended behavior.
  - `Task`: any other work.
- Fill the template of the type in Korean. Write `확인 필요` for the content that is not known.
  - `Feature`: `${CLAUDE_SKILL_DIR}/templates/feature-template.md`
  - `Bug`: `${CLAUDE_SKILL_DIR}/templates/bug-template.md`
  - `Task`: `${CLAUDE_SKILL_DIR}/templates/task-template.md`
- Select every matching label of `Labels`.

#### 3. Create

- Labels are comma-separated, and the body starts from `# {type}`.
- If the created type is `None`, tell the user that the type was not set.

```bash
bash ${CLAUDE_SKILL_DIR}/scripts/create-issue.sh "{title}" {type} {assignee} "{labels}" <<'EOF'
{body}
EOF
```
