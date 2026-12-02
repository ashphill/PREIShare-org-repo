# Saved Properties demo rehearsal

## Where I rehearsed

- Date: 2026-12-01
- Branch: feature/saved-properties
- Script followed: docs/saved-properties/demo-script.md
- Place: local development server only (`npm run dev`)
- Local address I opened: http://localhost:3000 (the default address the dev server prints; the exact address was not written down)
- This was not the Production URL and not a Preview URL.
- Test investor label (no password): investor-a
- How this log was written: Ashton ran the rehearsal and reported the overall result ("it all looks good", "observed and checked"). He did not write down the exact on-screen text for each step, so the "What I saw" lines below give the result he reported, not quoted screen text. Nothing here was observed by the coding agent.

## Steps I followed

### Script step 1: Sign in as Investor A

- What the script told me to do: open `/saved` while signed out, get sent to the existing "Sign in" page, then sign in as Investor A.
- What I did: signed in as investor-a on the local app.
- What I saw: reported as working; exact screen text not recorded.
- Result: worked (reported)

### Script step 2: Save a property from a card

- What the script told me to do: open Listings in the dashboard and point to the "Save" button on a card (the script expects "We could not update your shortlist. Nothing was changed. Please try again." if clicked, because those cards are sponsor listings).
- What I did: the only screenshot taken for this step was of the Production URL (`/dashboard/listings`), not the local app. On Production the "New Build" card has no Save button, which is expected because the feature is not merged.
- What I saw: local card result not recorded.
- Result: not observed

### Script step 3: Show the same control on search results

- What the script told me to do: search on `/search` and click "Save" on one result.
- What I did: saved a property from search results.
- What I saw: reported as working; exact button text not recorded.
- Result: worked (reported)

### Script step 4: Open Saved

- What the script told me to do: click "Saved" in the nav; the address ends in `/saved`.
- What I did: opened the Saved page.
- What I saw: reported as working; exact heading and row text not recorded.
- Result: worked (reported)

### Script step 5: Open More like this

- What the script told me to do: look at the "More like this" block under a saved property.
- What I did: checked the block.
- What I saw: reported as working; whether it showed similar listings or "No similar listings yet." was not recorded.
- Result: worked (reported)

### Script step 6: Remove one

- What the script told me to do: click "Saved — Remove" on the saved property.
- What I did: removed a saved property.
- What I saw: reported as working; exact button text not recorded.
- Result: worked (reported)

### Signed-out visit to /saved

- What I did: reported as checked; whether a private window was used was not recorded.
- Where I landed: not recorded.
- What I saw: not recorded.
- Result: not observed (no landing page written down)

## Mismatches with the script

- Script step 2 (card save) was not observed on the local app. The only evidence for it is a Production screenshot, which shows no Save button on the card. That is expected before the merge and is not a local result.
- The signed-out visit was reported as checked, but where the browser landed was not written down, so it is logged as not observed.
- For the other steps, the result was reported as working, but the exact on-screen text was not recorded. Re-run the script once more before the sponsor demo and note the button and heading text.

## Privacy note

- Second test account available: not stated
- What I tried: Not run. A second test investor account was not used in this rehearsal.
- What I saw: nothing recorded for a second investor.
- Privacy between two investors was not tested. I am not calling it proven.

## What I will tell the sponsor

On the local feature branch, signing in, saving from search, the Saved page, More like this and removing a property all looked right in my rehearsal. I still need to confirm the dashboard card behavior and the signed-out redirect on the local app, and the two-investor privacy check has not been run yet. None of this is on the public site until the pull request is reviewed and merged.

## Honesty check

I wrote the facts from what I reported after the rehearsal. Steps without a recorded observation are marked "not observed" or "not tested", and no exact screen text was invented. No password, API key, or .env value is in this file.
