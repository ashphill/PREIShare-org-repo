# Saved Properties delivery plan

Status: topic 2 delivery plan. The shortlist already exists. This note does not build it again and does not merge.

## Where the work already is

- Repository: this existing PREIshare repo (`ashphill/PREIShare-org-repo`). Not a new app.
- Feature branch: `feature/saved-properties`
- What `git branch --show-current` printed: `feature/saved-properties`
- This branch is not what Production serves. Save, /saved, and More Like This are not live until a later merge to `main`.
- The `saved_properties` database change from topic 1 was already applied to the existing Supabase project on 2026-12-01 (recorded in `docs/saved-properties/data-model.md`).

## What I confirmed by reading (do not rebuild these)

| Doc I opened | One sentence I found | What it means for delivery |
| --- | --- | --- |
| `docs/handoff/sprint7-topic1-saved-properties-handoff.md` | Topic 2 must open a pull request, wait for a green pr-ci check, do a human review, merge, then check the same Production URL. | Topic 2 delivers this branch. It does not merge from the handoff itself. |
| `docs/saved-properties/feature-brief.md` | The only actor is the signed-in investor, and hiding a Save button is not enough; the database must refuse other people's rows. | The investor shortlist is already specified. Do not recreate it. |
| `docs/saved-properties/verification-checklist.md` | Run the existing `npm run typecheck` and `npm test`; Row Level Security, not a hidden button, keeps two investors apart. | Repo checks from topic 1 are done. This plan does not list them as missing. |
| `docs/saved-properties/production-readiness.md` | A healthy Production URL today does not mean `/saved` is live. | The shortlist is not on Production until after merge. |
| `docs/vercel-hobby-setup.md` | One Vercel Hobby project, Production URL `https://prei-share-org-repo-one.vercel.app`, deploying from `main` only. | One Hobby project already exists. Production deploys from `main`. |

## Delivery order (this topic, later steps)

1. Sponsor demo of the branch, before anyone claims the public site has the feature.
2. One pull request from `feature/saved-properties` into `main`. A pull request is a proposal, not a merge.
3. Wait until the existing pr-ci check is green. That check is `.github/workflows/pr-ci.yml`. It already runs install, lint, typecheck, test, and build. Do not add a second workflow and do not edit that file.
4. Human review using the checklists already in `docs/ci`: `docs/ci/human-judgment-checklist.md`, `docs/ci/ai-pr-review-prompts.md`, and `docs/ci/branch-protection-checklist.md`. A green check is not a substitute for a person.
5. Merge to `main` only after the green pr-ci check and the human review are both done.
6. Production check on the same Production URL recorded in `docs/vercel-hobby-setup.md`. Not localhost. Not a Preview URL. Not the host dashboard URL.

## Forbidden in this delivery

- Do not scaffold a new app.
- Do not create a new `saved_properties` table. Topic 1 already added it.
- Do not add a second continuous integration workflow.
- Do not create a new Vercel project or a new GitHub repository.
- Do not paste API keys, passwords, tokens, or .env values into this file.
- Do not treat a Preview URL, localhost, or a 404 as a successful ship.

## Same host only

- Host notes: `docs/vercel-hobby-setup.md`
- Plan: Hobby (free). One project for the whole course.
- Production URL: `https://prei-share-org-repo-one.vercel.app` (from `docs/vercel-hobby-setup.md`).
- What I saw on that URL today (2026-12-01): the app rendered, not a 404 (the PREIshare home page with the investor dashboard card). A working homepage does not mean /saved is live.

## How I will know Production is healthy (later, after merge)

- Healthy means the Production URL returns HTTP 200 and the app renders.
- A 404, including a 404 on every route, is a failure. "Status below 500" is not success.
- Deployment logs for the Production deployment of `main` are for the later check. A build log does not override a live 404.

## Risks a sponsor can read

- Until the merge, the public site will not show Saved Properties.
- Two investors must never see each other's saves. The database rule from topic 1 is the protection, not a hidden button.
- The `saved_properties` database change is already applied on the live database. If it were ever missing, Save would fail after the website updates; confirm the table is still there with whoever manages Supabase. Do not put the key in git.
- Saving works from search results. The Save button on the dashboard's own listing cards shows a short "could not update" message, because those cards are sponsor listings, not the searchable property catalog.

## What this plan does not do

This file does not open a pull request, does not merge, and does not create the later demo, review, or production notes. Those are the next steps.
