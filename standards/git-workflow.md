# Git Workflow

## Branches

- `main`: stable branch.
- `feature/<short-description>`: new functionality.
- `fix/<short-description>`: bug fixes.
- `refactor/<short-description>`: internal restructuring.
- `docs/<short-description>`: documentation.
- `hotfix/<short-description>`: urgent production fixes.

## Commit messages

Use Conventional Commits:

- `feat: add student card screen`
- `fix: handle printer reconnect failure`
- `refactor: extract transaction use case`
- `docs: update simulator REST contract`
- `test: add card session tests`
- `chore: update dependencies`

## Pull requests

For non-trivial changes:
1. Explain the problem and intended change.
2. Link the relevant issue when available.
3. Include test steps and results.
4. Include screenshots for UI changes when useful.

For solo work, direct commits to `main` can be acceptable for small experiments, but use branches for larger changes or risky work.
