# Saved Properties sponsor demo script

Audience: a sponsor who does not write code.
Branch: `feature/saved-properties`
This file is the talk track only. It is not the rehearsal notes and not a pull request. Every word in quotes below was copied from the screen files listed in the click map.

## Who this is for

We will click through the private Saved list inside the PREIshare app you already have. We will not tour code. The point to take away: each signed-in investor gets their own shortlist, and nobody else can see or change it.

## What not to claim

Say these limits out loud if the sponsor asks "is this a new site?"

- This is not a new website and not a new hosting project. It is the same PREIshare app.
- We did not add a second embedding column, and we did not add a new similarity function. More like this reuses the search this app already had (the same one behind "Find a property by describing it").
- This script is not proof the change is merged, and it is not proof it is already on the public Production URL. The demo runs the `feature/saved-properties` branch; the public site gets it only after the pull request is reviewed and merged.
- We will not show passwords, keys, or .env values.
- Hiding the Save button is not what keeps the list private. A database rule tied to the signed-in account is.

## People in the demo

- Investor A: the test account that saves a property. Do not write the password here.
- Investor B: a different test account you already have. Used only to show B cannot see A's shortlist. Do not create a new database.

## Click map

| Beat | What you click | Words on screen | File this click maps to | Why this shows the list is private |
| --- | --- | --- | --- | --- |
| 1. Sign in as Investor A | Open `/saved` while signed out, then the existing "Sign in" button on the login page | "Sign in" page (labels "Email", "Password", button "Sign in") | `src/routes/saved.tsx` sends a visitor who is not signed in to the existing login page | The shortlist is not a public page |
| 2. Save from a property card | Point to the "Save" button on a listing card in the dashboard's Listings page | "Save" (on these sponsor-listing cards, clicking shows "We could not update your shortlist. Nothing was changed. Please try again.") | `src/components/listings/ListingCard.tsx` and `src/components/listings/SavePropertyButton.tsx` | The same shared button is on every card; it only ever saves for the signed-in account |
| 3. Same control on search | "Save" on one search result | "Save", then "Saving…", then "Saved — Remove" | `src/components/search/SearchResults.tsx` and `src/components/listings/SavePropertyButton.tsx` | Search listings are shared. Only the shortlist row is private to Investor A |
| 4. Open Saved | Nav label "Saved" | Address ends in `/saved`; page shows "Your shortlist" and "Saved properties" | `src/components/layout/navConfig.ts` and `src/routes/saved.tsx` | The page loads this account's rows. There is no box for a user id, and you never type one in the address |
| 5. More like this | Point at the block under the saved property | "More like this" (while waiting: "Looking for similar listings…"; if none: "No similar listings yet.") | `src/components/saved/MoreLikeThis.tsx` | Suggestions are similar listings from the shared catalog, not another investor's saves. No new embedding column |
| 6. Remove one | "Saved — Remove" on the saved property | "Removing…", then "Save" | `src/components/listings/SavePropertyButton.tsx` | This account removes its own row. The listing stays for everyone else |
| 7. Investor B | "Sign out" in the dashboard, sign in as B, open "Saved" at `/saved` | B does not see A's property (if B saved nothing: "You have not saved any properties yet." and "Search properties") | `src/routes/saved.tsx` | Same app, different account. The database keeps each shortlist private |

## Talk track

Order keeps More like this on screen: sign in, save, open Saved, More like this, remove one, then Investor B.

### 1. Sign in as Investor A

Say: "Your shortlist is private, so the app makes you sign in first. Watch what happens if I go to the Saved page while signed out."
Click: go to `/saved` while signed out. The app sends you to the existing "Sign in" page. Enter Investor A's email and password (typed live, never written down) and click "Sign in".
You should see: the investor dashboard for Investor A.
Privacy, in sponsor words: a person who is not signed in does not get any shortlist at all.

### 2. Save a property from a card

Say: "Every property card carries the same Save button, so investors see one consistent control wherever a listing appears."
Click: open "Listings" in the dashboard sidebar and point to the "Save" button on a card. Today these dashboard cards show the sponsor's own listings, which are not part of the searchable catalog, so if you click it you will see "We could not update your shortlist. Nothing was changed. Please try again." Say that honestly: saving works from the search results, which is the next beat.
You should see: the "Save" button on the card.
Privacy, in sponsor words: whatever this button saves goes to Investor A's own list, never to a shared company list.

### 3. Show the same control on search results

Say: "Search shows the shared catalog that every investor sees. Saving does not change the listing; it adds it to my own shortlist."
Click: open search ("Find a property by describing it"), type a description such as "quiet cabin near water", click "Search", then click "Save" on one result.
You should see: "Saving…" and then "Saved — Remove". The label only changes after the save actually worked.
Privacy, in sponsor words: we did not make the listing private. We added it to this investor's shortlist.

### 4. Open Saved

Say: "Here is my shortlist. Notice the address and that nothing asks who I am; the app already knows from my sign-in."
Click: the nav label "Saved". The address ends in `/saved`.
You should see: "Your shortlist", the heading "Saved properties", and the property you just saved with its city and description. There is no box that asks for a user id.
Privacy, in sponsor words: this page is this account's list and nobody else's.

### 5. Open More like this

Say: "Under each saved property, the app suggests similar listings using the same search we already had. We did not build a new search for this."
Click or point: the "More like this" block under the saved property.
You should see: the heading "More like this" and up to three similar listings. If it is still loading, say "Looking for similar listings…". If there are none, it says "No similar listings yet." Do not invent results.
Privacy, in sponsor words: these suggestions come from the shared catalog, not from another investor's saved list, and we did not add a second embedding column.

### 6. Remove one

Say: "Now I will take this one off my list. That does not delete the listing for anyone else."
Click: "Saved — Remove" on that property.
You should see: "Removing…", then the button goes back to "Save". After a refresh the property is gone from Investor A's shortlist.
Privacy, in sponsor words: only this account's row changes.

### 7. Second investor cannot see the first shortlist

Before this beat, save one property again as Investor A so there is something to hide.
Say: "Same app, different person. Let's sign in as a second investor and look at the same page."
Click: open the dashboard and click "Sign out" (the control this app already has; no new logout page). Sign in as Investor B. Open "Saved" again at `/saved`.
You should see: Investor A's property is absent. If B has saved nothing, the page says "You have not saved any properties yet." with a "Search properties" link. B may have their own saves; those are not A's.
Privacy, in sponsor words: this is the proof. Hiding a button would not be enough. Each shortlist belongs to the signed-in account, and the database itself refuses to hand one investor another investor's rows.

## Read-aloud check

- I can say this without opening a code file.
- Every beat maps to a path in the click map.
- No password, key, or .env value is in this file.
- I did not claim a new website, a new hosting project, a second embedding column, or a finished Production deploy.
