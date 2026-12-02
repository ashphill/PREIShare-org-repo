# Saved Properties demo rehearsal

## Where I rehearsed

- Date: 2026-12-01
- Branch: feature/saved-properties
- Script followed: docs/saved-properties/demo-script.md
- Place: local development server only (`npm run dev`; port 3000 was already in use, so Vite printed `http://localhost:3001/`)
- Local address I opened: http://localhost:3001
- This was not the Production URL and not a Preview URL. (An earlier screenshot of the Production URL `/dashboard/listings` is not part of this rehearsal; it showed no Save button, which is expected before the merge.)
- Test investor label (no password): investor-a (a signed-in investor test account)
- Evidence: every "What I saw" line below comes from a screenshot I took during the rehearsal.

## Steps I followed

### Script step 1: Sign in as Investor A

- What the script told me to do: sign in with the existing "Sign in" page, then use the app as Investor A.
- What I did: signed in as investor-a on the local app and opened Dashboard → Listings.
- What I saw: "Signed in as" with the investor-a email and a "Sign out" button; the left sidebar listed Home, Portfolio, Listings, Deals, Profile and **Saved**.
- Result: worked

### Script step 2: Save a property from a card

- What the script told me to do: on a dashboard listing card, point to the "Save" button (the script warns that clicking it shows "We could not update your shortlist. Nothing was changed. Please try again." because these cards are sponsor listings).
- What I did: clicked "Save" on my own listing card "quiet cabin near water" (Vineyard, utah · Office, $120,000, Draft).
- What I saw: the button stayed "Save" and red text appeared under it: "We could not update your shortlist. Nothing was changed. Please try again."
- Result: worked as the script predicted (the card save itself does not save; the label did not change)

### Script step 3: Show the same control on search results

- What the script told me to do: search on `/search` and click "Save" on one result.
- What I did: on `localhost:3001/search` I searched "quiet cabin near water" and clicked "Save" on the first result.
- What I saw: "Top 5 for “quiet cabin near water”, best match first." Result 1, "Rustic woodland retreat on the river" (Island Park · cabin · $342,000, Similarity 0.692), changed to **Saved — Remove**. The other results (for example "Lakeside A-frame on a private cove", Similarity 0.661) still showed "Save".
- Result: worked

### Script step 4: Open Saved

- What the script told me to do: click "Saved" in the nav; the address ends in `/saved`.
- What I did: opened `localhost:3001/saved`.
- What I saw: "YOUR SHORTLIST", the heading "Saved properties", and one row: "Rustic woodland retreat on the river", Island Park, its description, and a "Saved — Remove" button. No box asked for a user id.
- Result: worked

### Script step 5: Open More like this

- What the script told me to do: look at the "More like this" block under the saved property.
- What I did: waited for the block under "Rustic woodland retreat on the river" to load.
- What I saw: the heading "More like this" and three listings: "Lakeside A-frame on a private cove · Bear Lake", "Ski-town condo steps from the gondola · Park City", "Suburban starter home with a big yard · Orem". The saved property itself was not in the list.
- Result: worked

### Script step 6: Remove one

- What the script told me to do: click "Saved — Remove" on the saved property.
- What I did: clicked "Saved — Remove" on "Rustic woodland retreat on the river".
- What I saw: the button changed back to "Save". The row stayed on the page until the next reload.
- Result: worked

### Signed-out visit to /saved

- What I did: opened a Chrome Incognito window and went to `localhost:3001/saved`.
- Where I landed (first try): the Saved page still showed the shortlist, because that Incognito session was already signed in. Going to `/dashboard` in it and clicking "Sign out" confirmed the sign-in.
- Where I landed (after "Sign out", same Incognito window, `localhost:3001/saved` again): `localhost:3001/login`.
- What I saw: "SPONSORS", "Sign in", the "Email" and "Password" fields, a "Sign in" button, and "New sponsor? Create an account". No shortlist was shown.
- Result: worked (on the signed-out retry)

## Mismatches with the script

- Signed-out check: my first Incognito try was not actually signed out (that Incognito session had been signed in earlier), so it showed the shortlist. After "Sign out" the same address redirected to `/login`. This was a test-setup mistake, not an app failure, but the first try does not count as a signed-out check.
- Step 6: after "Saved — Remove", the row stays visible on `/saved` with a "Save" button until the page reloads. The script says the property leaves the list "after a refresh", which matches.
- Step 2: the card save shows an error instead of saving, as the script already warns. Saving works from search results.
- I did not skip any other script step.

## Privacy note

- Second test account available: not used in this rehearsal
- What I tried: Not run. I did not sign in as a second test investor account.
- What I saw: nothing recorded for a second investor.
- Privacy between two investors was not tested. I am not calling it proven.

## What I will tell the sponsor

On my local copy of the feature branch, saving from search, the Saved page, More like this and removing a property all worked, and a signed-out visitor to `/saved` is sent to the Sign in page. The Save button on the dashboard's own listing cards shows "We could not update your shortlist" instead of saving, and I have not yet run the two-investor privacy check. None of this is on the public site until the pull request is reviewed and merged.

## Honesty check

I wrote these facts from the screen first: each "What I saw" line matches a screenshot I took on `localhost:3001`. I removed the earlier agent-written lines that only said a step was "reported as working" without screen text, and I added nothing I did not observe. No password, API key, or .env value is in this file.
