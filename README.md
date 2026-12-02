# PREIshare

An investor and sponsor web app for real-estate listings, built over seven sprints with TanStack Start, React, TypeScript, Supabase (Postgres with Row Level Security and pgvector) and Vercel.

**Live app (Production):** https://prei-share-org-repo-one.vercel.app

## What it does

- **Sign in and sign up** for sponsors and investors (Supabase Auth, session kept in httpOnly cookies on the server).
- **Investor dashboard** at `/dashboard`: home overview, portfolio, deals, profile, and the sponsor's own property listings (create and edit, owner-only).
- **Semantic search** at `/search`: describe a property in plain words ("quiet cabin near water") and get listings ranked by meaning, using Gemini embeddings and a `match_properties` pgvector function.
- **Saved Properties** at `/saved`: a private shortlist. Save or remove a property from search results, and see "More like this" suggestions for each saved property. Each investor sees only their own saves.

## Best path to try it

1. Open the live app and go to `/search`.
2. Search "quiet cabin near water" and look at the ranked results.
3. Sign in, click **Save** on a result, then open **Saved** in the sidebar to see the shortlist and its "More like this" suggestions.

Signed-out visitors who open `/saved` are sent to the sign-in page.

## Decisions worth a look

- **Privacy lives in the database, not the UI.** Every private table (listings, profiles, saved properties) uses Row Level Security with `auth.uid()`, and server functions take the user id from the verified session, never from the browser. See `supabase/migrations/` and `docs/saved-properties/data-model.md`.
- **Secrets stay on the server.** Only public values use the `VITE_` prefix; the service-role key and the embedding API key are server-only. See `docs/env-var-checklist.md`.
- **Changes reach `main` through a pull request.** `.github/workflows/pr-ci.yml` runs install, lint, typecheck, test and build on every pull request; `main` is branch-protected; a human review is recorded before merge. See `docs/ci/` and `docs/saved-properties/merge-record.md`.

## Run it locally

Prerequisites: Node.js 22.6 or newer and npm.

1. Install packages:
   ```
   npm install
   ```
2. Create `.env.local` from `.env.example` and fill in your own Supabase and embedding values (never commit this file). The names are explained in `docs/env-var-checklist.md` and `docs/setup/supabase-env-checklist.md`.
3. Apply the SQL files in `supabase/migrations/` to your Supabase project, in filename order, and optionally load sample listings with `npm run seed:embeddings`.
4. Start the dev server and open the address it prints (usually http://localhost:3000):
   ```
   npm run dev
   ```

Checks (the same ones CI runs):

```
npm run lint
npm run typecheck
npm test
npm run build
```

## Where things live

- `src/routes/`: pages (file-based routing): `/`, `/login`, `/auth/*`, `/dashboard/*`, `/search`, `/saved`, and the `/api/properties/search` server route.
- `src/server/`: typed server functions (listings, saved properties) that run only on the server.
- `src/lib/`: Supabase clients (`supabase.server.ts`, `supabase.client.ts`), auth session helpers, embeddings and semantic search.
- `src/components/`: layout shell, dashboard widgets, listing cards, search results, Save button and More like this.
- `supabase/migrations/`: tables, Row Level Security policies, pgvector and `match_properties`.
- `docs/`: requirements, decisions, CI notes, verification records and sprint handoffs.

## Sprint handoffs

- Sprint 3, dashboard shell: `docs/sprint3-handoff.md`
- Sprint 4, sign-in and listings: `docs/handoff/sprint4-auth-listings-decisions.md`
- Sprint 5, semantic search: `docs/semantic-search-handoff.md`
- Sprint 6, CI and AI-assisted review: `docs/ci/stakeholder-handoff.md`
- Sprint 7, Saved Properties: `docs/handoff/sprint7-topic1-saved-properties-handoff.md` and `docs/handoff/sprint7-topic2-portfolio-handoff.md`

## Known limits

- Dashboard figures (portfolio, deals, activity) are labeled sample data.
- The Save button on the dashboard's own listing cards shows an error instead of saving, because those are sponsor listings rather than the searchable catalog; saving works from search results.
