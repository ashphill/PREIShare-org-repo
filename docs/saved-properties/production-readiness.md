# Saved Properties production-readiness notes

Status: notes only. The Saved Properties shortlist is not live on Production until topic 2 merges it to `main`.

## Same Hobby project

- Host: the existing Vercel Hobby project recorded in `docs/vercel-hobby-setup.md`, connected to `ashphill/PREIShare-org-repo`.
- Do not create a new Vercel project, a new GitHub repo, or a second CI workflow. `.github/workflows/pr-ci.yml` stays the only pull-request check.
- Production deploys from `main` on that one project. This course stays on the free Hobby plan: no cron jobs, no Fluid Compute, no long maxDuration, no paid add-ons.

## Stable Production URL

- Production URL: `https://prei-share-org-repo-one.vercel.app` (copied from `docs/vercel-hobby-setup.md`).
- Use this stable Production URL for later checks. Do not use localhost, a Vercel dashboard URL, or a Preview URL (an address that includes a branch name or a long git hash).
- What I saw when I opened that URL (2026-12-01, in a browser): the app rendered, not a 404. The PREIshare home page loaded with the header (Home, About, Docs), the "Investor dashboard shell" card and the "Open investor dashboard" button. No Saved page was expected, because that code is still on the feature branch.

## What "healthy Production" means

- Healthy means the Production URL returns HTTP 200 and the existing app renders (header, home page, `/search`).
- A 404 (NOT_FOUND), including a 404 on every route, is a failure. "Status below 500" is not success.
- The Deployment logs for the Production deployment of `main` are where a later check confirms the publish. Logs that say the build succeeded do not override a live 404.

## Server adapter reminder

TanStack Start on Vercel needs the Nitro server adapter. In `vite.config.ts`, expect `import { nitro } from 'nitro/vite'` and `nitro()` in the plugins array immediately after `tanstackStart()`. The package is installed with `npm install nitro`.

Current repo state (read, not changed): `vite.config.ts` already has `import { nitro } from 'nitro/vite'` and `plugins: [devtools(), tailwindcss(), tanstackStart(), nitro(), viteReact()]`.

If that adapter is missing, the build can still succeed and every route can 404. Do not "fix" this by setting `outputDirectory` to `dist` (that treats the app as a static export and can hide the real problem).

## Feature branch is not the live shortlist

- Feature name: Saved Properties shortlist (see `docs/saved-properties/feature-brief.md`).
- Repo checks already recorded: `docs/saved-properties/verification-checklist.md` and `docs/saved-properties/data-model.md`.
- Current branch: `feature/saved-properties` (from `git branch --show-current`).
- This feature branch is not what Production serves. Topic 2 must open a pull request, wait for a green `pr-ci` check, and get a human review before anyone merges to `main`.
- A healthy Production URL today does **not** mean `/saved` is live. Until the merge, `/saved` on Production is expected to show the app's not-found page.
- The `saved_properties` migration (`supabase/migrations/20260415000000_saved_properties.sql`) must also be applied to the existing Supabase project before the shortlist can work on Production; `docs/saved-properties/data-model.md` records its apply status.

## Secrets stay out of git

- Supabase and embedding environment variables stay in the Vercel project dashboard and in CI secrets, the same places Sprint 1, Sprint 4 and Sprint 5 already used.
- This file must not contain API keys, service-role keys, tokens, or `.env` values.
- Do not add a new env var to git to "make Saved Properties work." The feature needs no new environment variables.

## Out of scope for this note

- Do not recreate `properties`, pgvector, or `match_properties`.
- Do not edit `.github/workflows/pr-ci.yml` or `vite.config.ts`.
- Do not deploy, open the pull request, or merge this branch from this document. That is topic 2.
