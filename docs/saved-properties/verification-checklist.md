# Saved Properties verification checklist

Branch: feature/saved-properties. Brief: docs/saved-properties/feature-brief.md. Data model: docs/saved-properties/data-model.md.

## How to run the checks that already exist

- From the project folder (the one with package.json), run the typecheck script: `npm run typecheck`.
- Then run the test script: `npm test` (it runs `node --test --experimental-strip-types "src/**/*.test.ts"`).
- Those are the same scripts `.github/workflows/pr-ci.yml` already runs on pull requests (with `npm run lint` and `npm run build`).
- Do not add a second GitHub Actions workflow. Do not add or edit any file under `.github/workflows`.
- The automated ownership cases live in `src/server/saved-properties.test.ts`. They call `savedRowBelongsToUser` (defined in `src/server/saved-properties-ownership.ts` and re-exported by `src/server/saved-properties.ts`) and check: same investor -> true; different investor -> false; missing signed-in id -> false; missing row id -> false.

## Two-investor thought experiment (Row Level Security)

- Investor A signs in and saves a property. The new `saved_properties` row has `user_id` = A's id, the same id `auth.uid()` returns for A. The server sets it from A's session, never from the browser.
- Investor B signs in. B's `/saved` list must not include A's row: the `saved_properties_select_own` policy only returns rows where `user_id = auth.uid()`.
- If B tries to remove A's saved property, nothing of A's is deleted: `removeSavedProperty` only looks up B's own row, refuses when `savedRowBelongsToUser` is false, and the `saved_properties_delete_own` policy blocks the delete in the database anyway.
- If B tries to insert or update a row with A's `user_id`, the `WITH CHECK (user_id = auth.uid())` rules reject it.
- Hiding Save or Remove in the browser is not the protection. Row Level Security is the lock. The helper agrees with that rule; it does not replace it.

## /saved sign-in gate

- While signed out, open `/saved` (`src/routes/saved.tsx`).
- Expect the app's existing signed-out behavior: the route's `beforeLoad` calls `getUser` and redirects to `/login`, the same as `/dashboard`.
- The shortlist loader (`listSavedProperties`) must not run for a signed-out visitor, and no one else's shortlist is shown.
- No new auth system is part of this check.

## Save and remove

- The shared control is `src/components/listings/SavePropertyButton.tsx`. There is no second button.
- Listing cards (`src/components/listings/ListingCard.tsx`): the card shows Save. Note: these dashboard cards show sponsor `property_listings` rows, while `saved_properties` points at `properties`, so a save from this card shows the plain "could not update" message instead of saving.
- Search results (`src/components/search/SearchResults.tsx` on `/search`): signed in, click Save on a hit. The label changes to "Saved — Remove" only after success, and the property appears on `/saved`. Click again: it is removed from that investor's shortlist only.
- Clicking twice fast does not create two rows (the button ignores clicks while working, and `saveProperty` returns the existing row).
- Signed out, Save shows "Please sign in to save properties to your shortlist." and writes nothing.

## More Like This

- On `/saved`, each saved row shows More Like This (`src/components/saved/MoreLikeThis.tsx`).
- It reuses the existing similarity helper `searchPropertiesByText` (`src/lib/property-search.ts`), which calls the existing `match_properties` function.
- The saved property itself is not listed, at most three neighbours show, and an empty-state sentence appears when there are none.
- It does not read other investors' `saved_properties` rows, and it adds no second embedding column, no new pgvector migration, no new match function and no recreated `properties` table.

## Secrets

- No service role key, anon key, password or live project connection string belongs in the test or in this checklist.
