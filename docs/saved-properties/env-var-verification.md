# Environment variable name check — Saved Properties

This file records **names only**. It does not contain secret values, pasted keys, or connection strings.

Compared:

- `.env.example` (names only; placeholders were not copied)
- `docs/setup/supabase-env-checklist.md`
- `docs/env-var-checklist.md`
- Existing Vercel Hobby project named in `docs/saved-properties/production-deploy-check.md` (`ashton21/prei-share-org-repo`), Settings → Environment Variables, checked 2026-12-01 in Ashton's signed-in browser by his coding agent, reading names and environment labels only
- Production URL named in that same deploy check: https://prei-share-org-repo-one.vercel.app (not a Preview URL, not localhost)

No new Vercel project was created. No new Supabase project was created.

## Name presence on the existing Production environment

| Name | In .env.example | In docs/setup/supabase-env-checklist.md | In docs/env-var-checklist.md | On existing Vercel Production | Ship count |
| --- | --- | --- | --- | --- | --- |
| VITE_SUPABASE_URL | yes | yes | yes | present | present (listed under Production) |
| VITE_SUPABASE_ANON_KEY | yes | yes | yes | present | present (listed under Production) |
| SUPABASE_URL | yes | yes | yes | present | present (listed under Production) |
| SUPABASE_SERVICE_ROLE_KEY | yes | yes | yes | present | present (listed under Production, server-only name) |

Extra names (names only): `.env.example` also lists `EMBEDDING_API_KEY`, `EMBEDDING_API_URL` and `EMBEDDING_MODEL` (Sprint 5 semantic search and More like this); all three are present on Production. The two checklists add no other required names. `docs/env-var-checklist.md` mentions `VITE_SUPABASE_SERVICE_ROLE_KEY` only as a name that must never be used; it is not on the Vercel project.

No name was found only under Preview; every name above is listed for Production.

Values copied into this file: none.

## What a missing name would break

- If `VITE_SUPABASE_URL` is missing on Production: the browser cannot find the existing Supabase project, so sign-in fails and `/saved` cannot load that investor's shortlist.
- If `VITE_SUPABASE_ANON_KEY` is missing on Production: the browser sign-in client and the server's RLS-scoped client (which uses this public key with the investor's token) cannot talk to Supabase, so sign-in and saved-property reads and writes fail.
- If `SUPABASE_URL` is missing on Production: server code prefers this unprefixed name and falls back to `VITE_SUPABASE_URL`, so with both missing, the server functions that check the session and list, save or remove saved rows fail.
- If `SUPABASE_SERVICE_ROLE_KEY` is missing on Production: only server-only admin paths that read this name break; Saved Properties does not use it. This name must not gain a `VITE_` prefix, because that prefix would send a key that bypasses Row Level Security to every browser.
- If the `EMBEDDING_*` names are missing on Production: search and More like this cannot embed text, so they show an error instead of matches; saving and removing still work.

## Agent correction log

- Agent invented a secret value or example key: no
- Agent suggested a new Vercel or Supabase project: no
- Preview-only names treated as missing for Production: not needed; no name was Preview-only
- Service role key kept without a VITE_ prefix: yes
