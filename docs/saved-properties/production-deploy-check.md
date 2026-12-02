# Production deploy check — merge reached the existing Hobby project

Date: 2026-12-01 (22:05 MST, America/Denver)
Checked after the merge to main: yes (merge commit 20dfffd, recorded in docs/saved-properties/merge-record.md)

## Files I read

- docs/vercel-hobby-setup.md
- docs/saved-properties/production-readiness.md
- docs/saved-properties/merge-record.md

## Same project

- Host: the existing Vercel Hobby project from docs/vercel-hobby-setup.md (`prei-share-org-repo`, connected to `ashphill/PREIShare-org-repo`)
- Plan: Hobby (free). No new Vercel project. No new GitHub repository.
- Production branch for this project: main
- Created a second hosting project for this check: no

## Stable Production URL

- Production URL: https://prei-share-org-repo-one.vercel.app
- Copied from docs/vercel-hobby-setup.md: yes
- This address has no branch name and no long git hash: yes
- Used localhost as proof: no
- Used a Vercel dashboard URL as the site address: no

## URLs I did not accept

- Preview or git-hash URL I saw: https://prei-share-org-repo-jhr6rrkew-ashton21.vercel.app (the unique per-deployment link GitHub listed for this Production deployment)
- Accepted a Preview URL as proof: no
- Accepted a git-hash deployment URL as proof: no
- Why: only the stable Production URL is the sponsor's site.

## Deployment from the merge

- Merge commit from docs/saved-properties/merge-record.md: 20dfffd1fcc27ceaf3435b47749aebc5a1f2c6ed
- Production deployment id or name: Vercel deployment `9yVQHtgHvbC6FxKieS6DZjD3KQkC` on project `ashton21/prei-share-org-repo` (GitHub deployment 8217146394, environment "Production", created 2026-12-02 05:04:08 UTC)
- Deployment git commit: 20dfffd1fcc27ceaf3435b47749aebc5a1f2c6ed
- Merge commit and deployment commit match: yes
- Deployment target: Production
- Source branch: main
- This deployment is a Preview deployment: no
- Deployment status reported to GitHub: success (Vercel commit status "Vercel": success)

## Live check

- Final HTTP status on the stable Production URL, after following redirects only on this same host: 200 (navigation response status for https://prei-share-org-repo-one.vercel.app/, read in the browser after the merge deployment succeeded)
- Wrote "below 500" or "not a 5xx" as success: no
- What rendered in the browser: page title "PREIshare Investor Dashboard"; the header "TanStack Start · Home · About · Docs"; the "INVESTOR DASHBOARD SHELL" card with "PREIshare", "Starter home route. All data is mock data for now." and the "Open investor dashboard" button; footer "BUILT WITH TANSTACK START".
- Saw the PREIshare app (not a host 404 / NOT_FOUND page): yes
- 404 or NOT_FOUND on the first check: no
- If a 404 happened: not applicable.
- If no 404 happened: First check was HTTP 200 and the app rendered. I did not create a new project and did not set outputDirectory to dist. I did not change the Nitro adapter in vite.config.ts.
- A build log that says Ready does not override a live 404: acknowledged

## Secrets

- This file has no API keys, service-role keys, tokens, cookies, or .env values.

## Not claimed here

- Environment-variable names are not checked in this note.
- Saved Properties behavior on /saved is not checked in this note.
- This note only shows that the merge commit is the Production deployment on the existing Hobby project and that the stable URL returns HTTP 200 and renders the app.
