# CLAUDE.md

## Start from the latest main

Before any work, including reading code to plan or answer a question, run `git fetch origin` and `git status -sb`.

- **On `main` with nothing uncommitted:** `git pull --ff-only`.
- **New work:** branch from `origin/main`, not from a local `main` that may be behind.
- **Continuing a branch:** check `git log --oneline HEAD..origin/main` and bring in what's missing before going on.
- **Uncommitted changes or unpushed commits you didn't make:** leave them. Never stash, reset or discard them to get up
  to date; use `git worktree add` from `origin/main`, or ask.

## Version number

The footer shows `major.minor.N`. `major.minor` comes from `package.json`; `N` is the number of changes on `main`
(`scripts/version.sh`), so every merge, revert or direct push raises it by itself. Never bump `N` by hand. For a bigger
step, change `major.minor` in `package.json`. The deploy passes it to the build as `VITE_APP_VERSION`; local builds show `dev`.
The "Version goes up" check (`.github/workflows/version.yml`) fails a PR or push that would not raise it.
