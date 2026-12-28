# CLAUDE.md

## Start from the latest main

Before any work, including reading code to plan or answer a question, run `git fetch origin` and `git status -sb`.

- **On `main` with nothing uncommitted:** `git pull --ff-only`.
- **New work:** branch from `origin/main`, not from a local `main` that may be behind.
- **Continuing a branch:** check `git log --oneline HEAD..origin/main` and bring in what's missing before going on.
- **Uncommitted changes or unpushed commits you didn't make:** leave them. Never stash, reset or discard them to get up
  to date; use `git worktree add` from `origin/main`, or ask.
