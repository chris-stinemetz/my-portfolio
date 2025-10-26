# Contributing

Thanks for improving this project. This document describes the workflow, coding style, and commands to get changes in safely.

## Quick start (devcontainer)

- Open in VS Code and rebuild container: Command Palette → "Dev Containers: Rebuild Container".
- Start dev server (inside container, repo root):
  - npm install
  - npm run dev
- Open in host browser:
  - "$BROWSER" http://localhost:5173/portfolio/

Notes: the dev container includes git, node, npm and eslint on PATH and runs on Debian 11 (bullseye).

## Branching & workflow (solo-friendly)

- Keep `main` always production-ready.
- Work on short-lived branches: `feature/xxx`, `fix/xxx`, `chore/xxx`.
- Create a PR to merge into `main` (even for yourself) to run checks and keep history clean.
- Use `template/baseline` to store the reusable project baseline.

Example commands:

- Create feature branch:
  - git checkout -b feature/add-thing
  - git push -u origin feature/add-thing
- Merge (locally or via PR):
  - git checkout main
  - git merge --no-ff feature/add-thing
  - git push
- Tag a release:
  - git tag -a v0.1.0 -m "Release v0.1.0"
  - git push origin v0.1.0

Tip: enable branch protection for `main` when collaborating.

## Commit messages

- Use clear, imperative messages. Optional: follow Conventional Commits:
  - feat: add new feature
  - fix: bug fix
  - chore: maintenance
  - docs: documentation

## Code style & linting

- ESLint and Prettier are recommended. Tools are available in the container.
- Run lint and auto-fix:
  - eslint "src/\*_/_.{js,ts}" --fix
- Run TypeScript checks (if needed):
  - npx tsc --noEmit

## Builds & preview

- Development: npm run dev
- Production build: npm run build
- Preview built site: npm run preview
- Inspect generated output after build in `dist/`.

## What NOT to commit

- Secrets and credentials: `.env`, any real private keys, certificates.
- Local-only editor prefs: `.vscode/settings.json`
- Large or generated folders: `node_modules/`, `dist/`, caches (`.cache`, `.vite`)
- Add these to `.gitignore` (already present).

To stop tracking an already-committed file (example `node_modules`):

- git rm -r --cached node_modules
- git add .gitignore
- git commit -m "chore: remove node_modules from repo and ignore it"

## Security / secrets

- If a secret is accidentally committed, remove it from history (BFG / git-filter-repo) and rotate the secret immediately.

## PR checklist

- [ ] Code builds locally: `npm run build`
- [ ] Lint passes or is auto-fixed
- [ ] No secrets or private keys included
- [ ] README/CHANGELOG updated if needed
- [ ] Tests added for significant behavior (none in this baseline yet)

---
