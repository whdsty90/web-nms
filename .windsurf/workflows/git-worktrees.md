---
description: Use when starting feature work that needs isolation from current workspace or before executing implementation plans
---

# Using Git Worktrees

## Overview

Git worktrees create isolated workspaces sharing the same repository.

## Directory Selection Process

### 1. Check Existing Directories
```bash
ls -d .worktrees 2>/dev/null     # Preferred (hidden)
ls -d worktrees 2>/dev/null      # Alternative
```
If found: use that directory. If both exist, `.worktrees` wins.

### 2. Ask User
If no directory exists:
```
No worktree directory found. Where should I create worktrees?
1. .worktrees/ (project-local, hidden)
2. Custom location

Which would you prefer?
```

## Safety Verification

For project-local directories: MUST verify directory is gitignored before creating worktree.

```bash
git check-ignore -q .worktrees 2>/dev/null
```

If NOT ignored: add to .gitignore, commit, then proceed.

## Creation Steps

1. **Detect project name:** `project=$(basename "$(git rev-parse --show-toplevel)")`
2. **Create worktree:** `git worktree add "$path" -b "$BRANCH_NAME"`
3. **Run project setup:** Auto-detect (package.json → npm install, etc.)
4. **Verify clean baseline:** Run tests
5. **Report:** Location, test results, ready status

## Red Flags

**Never:**
- Create worktree without verifying it's ignored (project-local)
- Skip baseline test verification
- Proceed with failing tests without asking
- Assume directory location when ambiguous
