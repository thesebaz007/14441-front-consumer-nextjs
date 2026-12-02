# 14441-front-consumer-nextjs

Next.js (App Router, `output: "standalone"`) consumer of the DevSecOps templates
([`thesebaz007/14441-devsecops-templates`](https://github.com/thesebaz007/14441-devsecops-templates)).
This repo also hosts the org portal (GitHub App), built on top of this base.

## Release
1. `git switch -c release/vX.Y.Z main` and push.
2. Open a PR to `main`: `ci → dev → qa → prod` runs; prod waits for approval.
3. When `deploy / prod / deploy` is green, merge. `vX.Y.Z` is tagged on main.

Build once, promote: the same package runs everywhere; environment values are App Service settings
read at runtime. `version.json` (written by CI) is served at `/api/version`.

## Local
```bash
cd src && npm ci && npm test && npm run build && node .next/standalone/server.js
```
