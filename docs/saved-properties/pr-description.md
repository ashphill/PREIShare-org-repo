# Pull request proposal: Saved Properties shortlist

## Proposal identity

This document is a proposal to merge the branch `feature/saved-properties` into `main` in the existing repository `ashphill/PREIShare-org-repo`.
It is not a second copy of the PREIshare app, not a new repository, and not a new hosting project.
It does not replace `docs/onboarding/pr-description.md`. That Sprint 1 file stays as it is.

Status: not opened yet. Not merged. Not verified on the Production URL.
Opening the pull request is the next step. Merging waits until the existing checks are green and a human has reviewed (order from `docs/saved-properties/delivery-plan.md`).

## User-visible change

A signed-in investor can:

- Keep a private shortlist of properties they chose to save (`docs/saved-properties/delivery-plan.md`, `docs/saved-properties/feature-brief.md`).
- Save and remove a property with one shared button, "Save" / "Saved — Remove", shown on search results and on listing cards (`src/components/listings/SavePropertyButton.tsx`, `src/components/search/SearchResults.tsx`, `src/components/listings/ListingCard.tsx`).
- Open a signed-in `/saved` page ("Your shortlist", "Saved properties") from the "Saved" link in the existing sidebar (`src/routes/saved.tsx`, `src/components/layout/navConfig.ts`).
- See "More like this" under each saved property: up to three similar listings from the existing search helper (`src/components/saved/MoreLikeThis.tsx`, reusing `src/lib/property-search.ts`).

Known limit: the Save button on the dashboard's own listing cards shows "We could not update your shortlist. Nothing was changed. Please try again." because those cards are sponsor listings, not the searchable `properties` catalog the shortlist points to. Saving works from search results (`docs/saved-properties/demo-script.md`, `docs/saved-properties/demo-rehearsal.md`).

This proposal does not add a new app, a new `properties` table, a second embedding column, a second CI workflow, or a new Vercel project. It adds one new table, `saved_properties`, that points at existing `properties` rows (`supabase/migrations/20260415000000_saved_properties.sql`).

## Privacy risk

One investor must never read or change another investor's saved rows. The protection is in the database: Row Level Security on `saved_properties` only allows rows where `user_id` equals the signed-in user (`auth.uid()`), and insert and update also use `WITH CHECK` so no one can write a row under another investor's id (`supabase/migrations/20260415000000_saved_properties.sql`). The server functions take the user id from the verified session only and check ownership with `savedRowBelongsToUser` before a delete (`src/server/saved-properties.ts`, `src/server/saved-properties-ownership.ts`, tested in `src/server/saved-properties.test.ts`). Hiding the Save button is not the protection.

This note does not claim the change is safe to merge. That is the human reviewer's decision.

Rehearsal evidence: `docs/saved-properties/demo-rehearsal.md` records that a signed-out visit to `localhost:3001/saved` landed on `localhost:3001/login` after signing out (the first Incognito try was still signed in). It also says: "Privacy between two investors was not tested. I am not calling it proven."

## How to demo

Follow `docs/saved-properties/demo-script.md`. Run the branch locally with `npm run dev`; it is not on the Production URL yet.

1. Open `/saved` while signed out; the app sends you to the existing "Sign in" page. Sign in as Investor A.
2. In Dashboard → Listings, point to "Save" on a card (it shows the "could not update" message, as the script warns).
3. On `/search`, search "quiet cabin near water" and click "Save" on a result; it changes to "Saved — Remove".
4. Click "Saved" in the sidebar; the page shows "Your shortlist" and "Saved properties" with that property.
5. Look at "More like this" under the saved property.
6. Click "Saved — Remove"; the button goes back to "Save".
7. Sign out, sign in as Investor B, and open "Saved"; Investor A's property must not appear.

Rehearsal result (from `docs/saved-properties/demo-rehearsal.md` only), on `http://localhost:3001`:

- Sign in, search save, Saved page, More like this, and Remove: worked. Search result 1 "Rustic woodland retreat on the river" changed to "Saved — Remove"; More like this listed "Lakeside A-frame on a private cove", "Ski-town condo steps from the gondola", and "Suburban starter home with a big yard".
- Card save: showed "We could not update your shortlist. Nothing was changed. Please try again.", as the script predicted.
- Signed-out `/saved`: redirected to `/login` on the signed-out retry.
- Step 7 (Investor B): not run. Two-investor privacy is not proven by the rehearsal.

## Checks that must be green before merge

Source: `.github/workflows/pr-ci.yml`. Do not edit that file. Do not add a workflow.

Job: `quality` (the course name for this check). In `.github/workflows/pr-ci.yml` it is the one existing job, and GitHub shows its status check as "Install, lint, typecheck, test, build" (that is the check branch protection requires).

These existing checks must pass:

- install (`npm ci`)
- typecheck (`npm run typecheck`)
- build (`npm run build`)
- lint (`npm run lint`)
- test (`npm run test`)

A green check means those automated steps passed. It is not human approval. It is not Production proof.

## Limits

- An AI review may advise only. It must not approve, merge, or declare PREIshare safe. See `docs/ci/ai-pr-review-prompts.md`.
- The example findings in that file are a shape sample, not findings about this branch, and are not copied here.
- No passwords, service-role keys, or connection strings belong in this note.

## Claim check

| Claim | Evidence file already on this branch | Matches? |
| --- | --- | --- |
| Investor can open a signed-in /saved page | `src/routes/saved.tsx` (beforeLoad redirect to `/login`), `docs/saved-properties/demo-rehearsal.md` | yes |
| "Saved" link in the existing navigation | `src/components/layout/navConfig.ts` | yes |
| Save and remove appear on cards and search results | `src/components/listings/SavePropertyButton.tsx`, `src/components/listings/ListingCard.tsx`, `src/components/search/SearchResults.tsx` | yes (card save shows an error by design; see Known limit) |
| More like this reuses the existing similarity helper | `src/components/saved/MoreLikeThis.tsx`, `src/lib/property-search.ts` | yes |
| Shortlist is private to the signed-in investor | `supabase/migrations/20260415000000_saved_properties.sql`, `src/server/saved-properties.ts`, `src/server/saved-properties.test.ts` | yes in code and tests; not proven by a two-investor rehearsal |
| Rehearsal result above | `docs/saved-properties/demo-rehearsal.md` | yes |
| Required checks are install, typecheck, build, lint, test | `.github/workflows/pr-ci.yml` | yes |
| No new workflow, app, properties table, or Vercel project | `docs/saved-properties/delivery-plan.md`, `docs/handoff/sprint7-topic1-saved-properties-handoff.md` | yes |

## Out of scope

This file does not open the pull request, merge it, or prove the Production URL.
