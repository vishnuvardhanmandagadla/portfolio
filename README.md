# Portfolio — Vishnu Vardhan

Two long-lived branches in this repo, each is its own version of the portfolio.

## Branches

| Branch | Version | Stack | Status |
|---|---|---|---|
| `main` | v1 — original UI/UX-focused portfolio | React 18 + Vite | live at vishnuvardhan-portfolio.web.app |
| `v2` (this branch) | v2 — AI-engineer portfolio | Next.js 16 + React 19 + Tailwind v4 | in development |

The two branches **never merge**. Each evolves independently; each has its own `package.json`, deploy config, and Firebase project.

## Run v2 (this branch)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
```

## Work on both versions in parallel (recommended)

Use a git worktree so v1 (main) stays checked out in a sibling folder while you keep editing v2 here:

```bash
# from the repo root, run once:
git worktree add ../portfolio-v1 main

# now you have two checkouts side by side:
#   portfolio/         → v2 branch (this folder)
#   portfolio-v1/      → main branch (v1)

# remove the worktree later with:
git worktree remove ../portfolio-v1
```

Each folder has its own `node_modules`, dev server, and Firebase deploy. They share the same `.git` directory under the hood.
