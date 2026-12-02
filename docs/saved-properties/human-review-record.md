# Human review record: Saved Properties

This file is the human gate for the open Saved Properties pull request. It does not merge the pull request. It does not replace docs/ci/human-judgment-checklist.md, docs/ci/pr-approval-roles.md, or docs/ci/ai-pr-review-prompts.md. Those files were read and not edited. Sprint 6 sample reviews (docs/ci/sample-pr-review/, docs/ci/samples/) were not edited.

## Pull request

- Title or link: "Add Saved Properties shortlist", https://github.com/ashphill/PREIShare-org-repo/pull/5
- Branch: feature/saved-properties (into main)
- Date: 2026-12-01
- pr-ci result copied from docs/saved-properties/pr-ci-run-log.md: green ("Overall pr-ci result: passed" on commit 8aab93b; the later log-commit run also passed)
- pr-ci run link or run id: https://github.com/ashphill/PREIShare-org-repo/actions/runs/46810023290 (run id 46810023290)
- Green check is permission to merge: no
- Merged in this step: no

## Roles (from docs/ci/pr-approval-roles.md)

- Author: Ashton Phillips (`ashphill`)
- Human reviewer: Ashton Phillips (`ashphill`)
- Maintainer: Ashton Phillips (`ashphill`)
- AI assistant: advisor only. Cannot approve. Cannot merge. Cannot declare PREIshare safe.
- Reviewer and maintainer are the same person: yes. Ashton Phillips is the author, the human reviewer, and the maintainer for this course repository, as docs/ci/pr-approval-roles.md records.
- Privacy is touched, so the author is not the only human on the privacy outcome: yes. Aspen, a second person who is not the author, checked privacy (see Privacy below).

## AI suggested — not a decision

The review below came from a separate assistant chat that was given the system instruction (with the "Revision after the sample privacy review" rules) from docs/ci/ai-pr-review-prompts.md, a one-off task prompt for pull request #5, the changed-file list, and the code, migration and workflow diff only. The chat was started by Ashton's coding agent on his instruction. Its headings are kept as returned.

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

### Findings

- severity: medium
- evidence: `src/components/saved/MoreLikeThis.tsx`: `const findSimilarProperties = createServerFn({ method: 'POST' }) .validator((input: unknown) => input as SimilarInput)`, then `let text = typeof data?.text === 'string' ? data.text.trim() : ''` and `const matches = await searchPropertiesByText(text, MAX_SIMILAR + 1)`
- category: money
- question_for_human: This server function never calls `requireSessionUser()` and puts no length limit on `text`, so anyone who can reach the RPC could send text of any size and trigger paid embedding calls. On top of that, `/saved` makes one call per saved row on every page load. Is that cost and exposure acceptable, or should it require a session and cap the input?

- severity: low
- evidence: `src/components/saved/MoreLikeThis.tsx`: `import { createSupabaseServerClient } from '../../lib/supabase.server'` and `await createSupabaseServerClient()` (no access token). `src/server/saved-properties.ts`: `import { createServerSupabaseClient } from '../lib/supabase.server'` and `createServerSupabaseClient(session.accessToken)`
- category: other
- question_for_human: The two files import different names from the same module (`createSupabaseServerClient` vs `createServerSupabaseClient`). Does `src/lib/supabase.server.ts` export both? If it does, which key and role does the call without a token run as when it reads `properties`?

- severity: low
- evidence: `src/components/listings/ListingCard.tsx` and `src/components/search/SearchResults.tsx`: `<SavePropertyButton propertyId={...} initiallySaved={false} />`
- category: product intent
- question_for_human: On `/search` and on listing cards, a property the investor already saved will still say "Save". Is that acceptable for this sprint, given that `saveProperty` returns the existing row without making a duplicate?

### Not found

- category: sign-in
- result: not-found
- note: I looked at the `/saved` `beforeLoad` check (`getUser()` then `throw redirect({ to: '/login' })`) and at `sessionUser()` calling `requireSessionUser()` in `saveProperty`, `removeSavedProperty` and `listSavedProperties`, and didn't see an issue there.

- category: privacy
- result: not-found
- note: I looked at the `saved_properties` migration (RLS turned on, `revoke all ... from anon`, and select, insert, update and delete policies all using `user_id = (select auth.uid())`) and at the server code, which sets `user_id: session.userId` and refuses `userId` or `user_id` from the browser; I didn't see a way in the change for another investor to read or change this investor's shortlist.

- category: product intent
- result: not-found
- note: On the scope question, the migration only adds `create table if not exists public.saved_properties` with a reference to the existing `public.properties`; the change list has no CI workflow file and no hosting config, and `/search` is refactored into `SearchResults` rather than replaced, so I didn't see an issue there.

Decision: left to the human reviewer. Advisory only.

## Human disposition of AI notes

The human, not the assistant, writes this section.

- Finding 1 (money, MoreLikeThis server function): accepted — human reason: I opened `src/components/saved/MoreLikeThis.tsx`. `findSimilarProperties` had no `requireSessionUser()` call and no length cap on `text`, and each call runs a paid embedding request through `searchPropertiesByText`. Fixed in commit ec66e44 ("Require sign-in and cap text for More like this embedding calls"): the server function now returns nothing unless `requireSessionUser()` finds a signed-in user, ignores any text sent by the browser, and embeds only the listing's own title and description, capped at 500 characters (the same limit as `/api/properties/search`). PR CI passed on that commit: https://github.com/ashphill/PREIShare-org-repo/actions/runs/46812579248.
- Finding 2 (other, two client names): rejected — human reason: I opened `src/lib/supabase.server.ts`. It has `export const createSupabaseServerClient = createServerSupabaseClient`, so both names are the same function. Called with no token, it uses the public anon key, and `properties` already has a public read-only policy from Sprint 5, so the listing lookup does not use a service-role key and does not touch `saved_properties`.
- Finding 3 (product intent, "Save" label on already-saved items): accepted as a known limit — human reason: true on `/search` and listing cards; saving again returns the existing row and creates no duplicate, and `/saved` shows the correct "Saved — Remove" label. Acceptable for this sprint, recorded as a follow-up.
- Not-found notes: I still walked the checklist myself (below); the assistant's not-found notes are not used as evidence.

EXAMPLE_ONLY lines from the prompt pack were not used as findings about this pull request.

## Human outcomes

Marked by: Ashton Phillips (`ashphill`), human reviewer. Exactly one outcome per section.

### Sign-in

- Outcome: pass
- What I opened: `src/routes/saved.tsx` (beforeLoad calls `getUser()` and redirects to `/login`), `src/server/saved-properties.ts` (every list, save and remove calls `requireSessionUser()` through `sessionUser()`), and the signed-out check in `docs/saved-properties/demo-rehearsal.md` (signed-out `/saved` landed on `/login`).
- Whose data a signed-in investor should see: only their own shortlist

### Money

- Outcome: pass
- What I opened: `src/components/saved/MoreLikeThis.tsx` (after fix commit ec66e44), `src/lib/property-search.ts`
- Money words found: no prices are stored or changed; the listing price is only displayed as before. The cost risk from AI finding 1 (paid embedding calls without sign-in or a length cap) is fixed in ec66e44: sign-in required, no browser-sent text, 500-character cap. PR CI is green on that commit (run 46812579248).

### Privacy

- Outcome: pass
- Human statement: another investor must not see this shortlist
- What I opened: `supabase/migrations/20260415000000_saved_properties.sql` (RLS on, anon revoked, all four policies use `user_id = (select auth.uid())`, insert and update use `WITH CHECK`), `src/server/saved-properties.ts` (user id from the session only; a browser-sent user id is refused), and the `/saved` screen during the rehearsal.
- Who may see a row: the signed-in investor who owns it, not a different investor
- Second human who checked this, if outcome is pass: Aspen (not the author). As reported to the reviewer by Ashton on 2026-12-01: Aspen signed in with a different account, opened `/saved`, and did not see Ashton's saved property ("Rustic woodland retreat on the river").
- AI "looks fine" used as evidence: no

### Product intent

- Outcome: pass
- This change is still the private Saved Properties shortlist, not a new product: yes. Compared against `docs/saved-properties/feature-brief.md`: "The only actor is the signed-in investor: the person who is logged in and chooses to save a property." The pull request adds save and remove, a signed-in `/saved` page, and More like this on the existing app, and nothing outside that.

## Scope (human)

- Recreated the properties table: no (the migration only creates `public.saved_properties`, referencing the existing `public.properties`)
- Added a second CI workflow: no (`.github/workflows/pr-ci.yml` is unchanged and is the only workflow)
- Created a new hosting project: no (same Vercel Hobby project from `docs/vercel-hobby-setup.md`)
- Replaced an existing route or wrote a second pr-ci workflow: no. `src/routes/search.tsx` still calls the same `/api/properties/search` and now renders `SearchResults`; no second workflow.

## Gate result

- Any section fail or needs-info: no
- Ready for the later merge step: yes. pr-ci is green, sign-in, money, privacy and product intent all pass, and a second human (Aspen) checked privacy.
- Merge clicked in this step: no
