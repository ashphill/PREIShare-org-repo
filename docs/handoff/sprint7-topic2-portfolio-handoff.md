# Saved Properties portfolio handoff (Sprint 7, topic 2)

Who this is for: the PREIshare sponsor (plain language) and a future hiring manager (proof).

## What an investor can do on Monday

- A signed-in investor can search for a property by describing it, for example "quiet cabin near water", and click **Save** on a result to add it to their private shortlist.
- They can open **Saved** from the existing sidebar, or go to `/saved`, and see their shortlist with each property's title, town and description.
- Under each saved property, **More like this** suggests up to three similar listings, using the search the app already had.
- They can click **Saved — Remove** to take a property off their own list; the listing itself stays for everyone else.
- Someone who is not signed in and opens `/saved` is sent to the **Sign in** page instead.
- One limit to know: the Save button on the dashboard's own listing cards shows "We could not update your shortlist" instead of saving, because those cards are sponsor listings, not the searchable property catalog. Saving works from search results.
- All of this is live on the stable Production URL, https://prei-share-org-repo-one.vercel.app (recorded in `docs/saved-properties/production-verification.md`), on the same Vercel Hobby project recorded in `docs/vercel-hobby-setup.md`. A Preview URL, localhost, or a 404 page is not this proof.

## Privacy a sponsor can repeat

Each investor can see and change only their own saved properties, because the database itself hands back only the signed-in person's rows. Hiding the Save button is not the protection.

What the checks actually showed: in the local rehearsal (`docs/saved-properties/demo-rehearsal.md`), saving "Rustic woodland retreat on the river" from search changed the button to "Saved — Remove", and the Saved page then listed it with More like this suggestions; a signed-out visit to `/saved` went to the Sign in page after signing out. The rehearsal did not run a second account. On Production (`docs/saved-properties/production-verification.md`), a second, different test account opened `/saved` and saw "You have not saved any properties yet." while the first investor had that property saved.

## What changed since the topic 1 handoff

Earlier note: [docs/handoff/sprint7-topic1-saved-properties-handoff.md](sprint7-topic1-saved-properties-handoff.md).

Topic 1's shortlist is now done and live. The topic 1 handoff said the work was on a branch and not on Production yet. That warning is outdated: this topic merged it into `main` and verified it on the same Production URL.

Feature branch that was merged: `feature/saved-properties`, through pull request #5 (https://github.com/ashphill/PREIShare-org-repo/pull/5), merge commit `20dfffd`.

## Delivery proof

- Demo script: [../saved-properties/demo-script.md](../saved-properties/demo-script.md)
- What the rehearsal showed: [../saved-properties/demo-rehearsal.md](../saved-properties/demo-rehearsal.md)
- Green merge (pr-ci green, then human review, then merge; the existing `.github/workflows/pr-ci.yml` unchanged, no second workflow): [../saved-properties/merge-record.md](../saved-properties/merge-record.md). The existing pr-ci check (install, lint, typecheck, test, build) was green on the merged commit, and the human review in [../saved-properties/human-review-record.md](../saved-properties/human-review-record.md) was complete before merge. The merge used the repository admin's bypass for GitHub's one-approval rule only, because the second human reviewer has no GitHub account; the merge record says so.
- Environment-variable name check (names only; values stay in the Vercel dashboard, not in git): [../saved-properties/env-var-verification.md](../saved-properties/env-var-verification.md)
- Production verification: [../saved-properties/production-verification.md](../saved-properties/production-verification.md) (Result: PASS; HTTP 200 on the stable URL; Production runtime logs showed no errors for the check window)

## What a hiring manager can check

I directed a coding agent to draft each note, then judged it against the feature that already existed and the screens I saw, and sent back or corrected drafts that overclaimed (for example, a rehearsal log that said "reported as working" without screen text). The shortlist reached `main` only through one pull request, after the existing pr-ci check was green and a human review was recorded, and an accepted review finding (unauthenticated paid embedding calls in More like this) was fixed before merge. I did not treat a Preview link or localhost as the live site; the proof is the stable Production URL returning 200 with the feature working for two separate accounts. No secrets are in any of these notes.

## Honest next actions

- Ask the sponsor whether the dashboard's own listing cards should be able to save, or whether Save should only appear on search results; either answer is a small change on this same repo and Hobby project.
- Ask the sponsor whether search results should show "Saved — Remove" for properties already on the investor's list (today they show "Save" until clicked).
- Be ready to explain in an interview why the privacy rule lives in the database (row-level security) and not in the button, and why a green check is not permission to merge.
- Get a second human with a GitHub account for future pull requests, so merges do not need the admin bypass.

## What we did not do

No new app. No recreated properties table. No second `saved_properties` table. No second embedding column. No second CI workflow. No new Vercel project. No secrets in this file.

## Notes this handoff is based on

- docs/handoff/sprint7-topic1-saved-properties-handoff.md
- docs/saved-properties/demo-script.md
- docs/saved-properties/demo-rehearsal.md
- docs/saved-properties/merge-record.md
- docs/saved-properties/env-var-verification.md
- docs/saved-properties/production-verification.md
