# Saved Properties production verification

Live proof on the existing Production site. Topic 1's local checklist is already completed. This file does not rebuild the feature.

## Result
- Result: PASS
- Checked at: 2026-12-01, 22:32–22:41 MST (America/Denver), which is 2026-12-02 05:32–05:41 UTC
- Checker: Ashton Phillips (`ashphill`). He signed in to each account himself in the Claude desktop app's browser panel; his coding agent, at his direction, clicked through the steps and read what the screen and responses showed. No passwords were typed or recorded by the agent.

## Production URL
- Copied from: docs/saved-properties/production-deploy-check.md
- URL used: https://prei-share-org-repo-one.vercel.app
- Same existing Hobby project as Sprint 1: yes (`ashton21/prei-share-org-repo`, Production deployment of merge commit 20dfffd)
- This address is a Preview URL, localhost, or the host dashboard: no

## HTTP status and screen
- How you checked: browser panel on the Production URL; HTTP status read from the browser's navigation response and from same-origin `fetch` responses
- Home status code: 200
- Home screen: the PREIshare app: page title "PREIshare Investor Dashboard", header "TanStack Start · Home · About · Docs", the "INVESTOR DASHBOARD SHELL" card with "PREIshare" and the "Open investor dashboard" button
- Host 404 or NOT_FOUND seen: no
- Signed-out /saved: a request to `/saved` with no sign-in cookie (2026-12-02 05:32:30 UTC) was redirected to `https://prei-share-org-repo-one.vercel.app/login`, status 200, showing the "Sign in" page ("SPONSORS", "Sign in", Email, Password). No shortlist was shown.
- Signed-in /saved: "YOUR SHORTLIST", "Saved properties", and either the saved list (investor A) or "You have not saved any properties yet." with "Search properties" (investor B)

## Investor A walkthrough
- Account label: investor-a (Ashton's account, email starting `phi…`; no password recorded)
- Saved a property from: a search result. On `/search` I searched "quiet cabin near water"; the page said "Top 5 for “quiet cabin near water”, best match first." Result 1, "Rustic woodland retreat on the river" (Similarity 0.692), changed from "Save" to "Saved — Remove" (05:34:33 UTC), with no error message.
- /saved after save: "YOUR SHORTLIST", "Saved properties", one row "Rustic woodland retreat on the river", "Island Park", its description, and a "Saved — Remove" button (05:34:50 UTC)
- More Like This: heading "More like this" with three listings: "Lakeside A-frame on a private cove · Bear Lake", "Ski-town condo steps from the gondola · Park City", "Suburban starter home with a big yard · Orem". The saved property itself was not listed.
- Removed one saved property: clicked "Saved — Remove"; the button changed back to "Save" with no error, and a reload of `/saved` showed "You have not saved any properties yet." I then clicked "Save" again on the same row (button back to "Saved — Remove", 05:34:54 UTC) so investor A had a saved property for the privacy check.

## Investor B privacy check
- Second account label: investor-b (a different account, email starting `asp…`; no password recorded)
- Could B see A's saved property: no
- B's /saved screen: signed in as investor-b (05:40:18 UTC), `/saved` returned 200 with "Saved properties" and "You have not saved any properties yet."; "Rustic woodland retreat on the river", which investor A had saved, did not appear.

## Deployment logs
- Project: existing Hobby project `ashton21/prei-share-org-repo`, not a new project
- Deployment: Production deployment named in the deploy-check doc (merge commit 20dfffd, Vercel deployment 9yVQHtgHvbC6FxKieS6DZjD3KQkC)
- Log view label: Logs (Runtime Logs), filtered to the Production environment
- Time window: 22:11:00 to 22:40:50 MST (the view's last 30 minutes), covering every click above
- What the logs showed: the view was empty: "No Runtime Logs in the Last 30 Minutes". This app only writes runtime log lines on server errors (`console.error`), so an empty view matches the walkthrough having no server errors. Request Logs and Function Invocations were not opened.
- Secret values pasted: no

## Comparison
- Local checklist docs/saved-properties/verification-checklist.md: already completed; this file does not reopen it as unfinished work
- Mismatches with that checklist: none. Save and remove from search results, the `/saved` sign-in redirect, More like this reusing the existing similarity search, and the two-investor privacy rule all behaved on Production as the checklist describes.
- Mismatches with docs/saved-properties/demo-script.md: none for the steps run here. The dashboard listing-card save (script step 2, which shows "We could not update your shortlist…") was not re-run on Production.
- Env name check docs/saved-properties/env-var-verification.md: already done; no secret values copied here

## Fail rules applied
- Proof address was Preview, localhost, or a dashboard URL: no
- A 404 was treated as success: no (no 404 was seen)
- Overall Result matches the evidence above: yes

## Out of scope
- No new hosting project
- No application code changes in this check
- No second properties table, embedding column, or CI workflow

## Raw notes
- 05:32:30 UTC: signed-out fetch of /saved → final URL /login, status 200, "Sign in" page, no shortlist.
- Production home: navigation status 200, title "PREIshare Investor Dashboard", investor dashboard shell card.
- Ashton signed in (account `phi…`) in the browser panel.
- 05:34:33 UTC: /search "quiet cabin near water" → "Top 5 …"; #1 "Rustic woodland retreat on the river", Similarity 0.692; Save → "Saved — Remove".
- 05:34:50 UTC: /saved shows the Rustic row; More like this: Lakeside A-frame (Bear Lake), Ski-town condo (Park City), Suburban starter home (Orem).
- Remove → "Save"; reload shows "You have not saved any properties yet."; Save again → "Saved — Remove" (05:34:54 UTC).
- 05:40:18 UTC: signed in as a different account (`asp…`); /saved 200, "You have not saved any properties yet.", no Rustic row.
- Vercel Logs, Production, 22:11:00–22:40:50: "No Runtime Logs in the Last 30 Minutes".
