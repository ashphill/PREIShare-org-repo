# Saved Properties handoff (Sprint 7, topic 1)

Who this is for: the sponsor (plain language) and topic 2 (the person who will open the pull request).

## Sponsor story

A signed-in investor can keep a private shortlist of properties they chose to save, see it on a "Saved" page, and get a few "More like this" suggestions for each saved property. Other investors must not see or change that list. Hiding a button in the browser is not the protection.

## What is on the branch (not on Production yet)

- Feature branch name: `feature/saved-properties`
- This note does not mean the public site already has Save, /saved, or More Like This. Production still serves `main`, and this work has not been merged.
- More Like This reuses the existing similarity helper (`searchPropertiesByText` in `src/lib/property-search.ts`, which calls the existing `match_properties`). No second embedding column was added.
- The `properties` table, pgvector, and `match_properties` were not recreated.

## Privacy decision

Row Level Security on `saved_properties` limits each investor to their own rows: every policy (select, insert, update, delete) checks `user_id = auth.uid()`, the signed-in user id, and insert and update also use `WITH CHECK` so no one can write a row under another investor's id.

In everyday words: the database itself only ever hands an investor their own saved properties, so even someone who goes around the website cannot see or change anyone else's list. Hiding the Save button in the browser is not what protects it.

## Files this topic added or changed

- `docs/saved-properties/feature-brief.md` (already on `main` from an earlier commit; also on this branch)
- `supabase/migrations/20260415000000_saved_properties.sql`
- `docs/saved-properties/data-model.md`
- `src/types/saved-property.ts`
- `src/types/index.ts`
- `src/server/saved-properties.ts`
- `src/server/saved-properties-ownership.ts` (the pure ownership rule, re-exported by `src/server/saved-properties.ts` so the test runner can load it)
- `src/components/listings/SavePropertyButton.tsx`
- `src/components/listings/ListingCard.tsx`
- `src/components/search/SearchResults.tsx`
- `src/routes/search.tsx` (now renders `SearchResults`; still calls the same `/api/properties/search`)
- `src/components/saved/MoreLikeThis.tsx`
- `src/routes/saved.tsx`
- `src/routeTree.gen.ts` (generated route entry for `/saved`)
- `src/components/layout/navConfig.ts`
- `src/server/saved-properties.test.ts`
- `docs/saved-properties/verification-checklist.md`
- `docs/saved-properties/production-readiness.md`
- `docs/handoff/sprint7-topic1-saved-properties-handoff.md` (this file)

`.github/workflows/pr-ci.yml` already existed and was left unchanged.

## What topic 2 must do (in this order)

1. Open a pull request from `feature/saved-properties` into `main`. Do not merge from this note.
2. Wait until the existing pr-ci check in `.github/workflows/pr-ci.yml` is green (install, lint, typecheck, test, build). Do not add a second workflow.
3. Human review using `docs/ci/human-judgment-checklist.md`, `docs/ci/ai-pr-review-prompts.md`, and `docs/ci/branch-protection-checklist.md`.
4. Merge only after the green check and the human review.
5. On the same Production URL, `https://prei-share-org-repo-one.vercel.app` (the one Vercel Hobby project from Sprint 1; see `docs/vercel-hobby-setup.md` and `docs/saved-properties/production-readiness.md`), check Save, Remove, `/saved`, and More Like This using `docs/saved-properties/verification-checklist.md`. Do not create a new Vercel project or a new hosting project.

## Open risks a sponsor can read

- Until topic 2 merges, the public site will not show this feature. Today the Production site loads normally, but there is no Saved page yet.
- Two investors must never see each other's saves. The database rule is what enforces that, not a hidden button.
- If the new database change were missing from the live database, Save would fail after the website updates. It was applied to the existing Supabase project on 2026-12-01 (recorded in `docs/saved-properties/data-model.md`); topic 2 should still confirm the `saved_properties` table shows with RLS enabled before merging. Keys stay in the host dashboard, not in git.
- The Save button on the dashboard's own listing cards cannot save yet, because those cards show sponsor listings, while the shortlist points at the searchable property catalog. Saving works from search results. A sponsor will see a short "could not update" message on those dashboard cards.
- A visitor who is signed out and clicks Save sees a "please sign in" message instead of being taken to the login page.

## Notes this handoff is based on

- `docs/saved-properties/feature-brief.md`
- `docs/saved-properties/data-model.md`
- `docs/saved-properties/verification-checklist.md`
- `docs/saved-properties/production-readiness.md`

## What we did not do

No new app, no new properties table, no second embedding column, no second CI workflow, no new Vercel project, no secrets in this file, no pull request opened, and no merge.
