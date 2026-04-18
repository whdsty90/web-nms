---
description: Use when implementation is complete and all tests pass - guides completion by presenting structured options for merge, PR, or cleanup
---

# Finishing a Development Branch

## Overview

Verify tests → Present options → Execute choice → Clean up.

## The Process

### Step 1: Verify Tests

Run project's test suite. If tests fail → STOP, fix first.

### Step 2: Determine Base Branch

```bash
git merge-base HEAD main 2>/dev/null || git merge-base HEAD master 2>/dev/null
```

### Step 3: Present Options

```
Implementation complete. What would you like to do?

1. Merge back to <base-branch> locally
2. Push and create a Pull Request
3. Keep the branch as-is (I'll handle it later)
4. Discard this work

Which option?
```

### Step 4: Execute Choice

**Option 1: Merge Locally** — checkout base, pull, merge, verify tests, delete branch
**Option 2: Push and Create PR** — push, create PR with summary + test plan
**Option 3: Keep As-Is** — report branch name and location
**Option 4: Discard** — confirm first, then delete branch

### Step 5: Cleanup Worktree

For Options 1, 2, 4: remove worktree if applicable.
For Option 3: keep worktree.

## Red Flags

**Never:**
- Proceed with failing tests
- Merge without verifying tests on result
- Delete work without confirmation
- Force-push without explicit request
