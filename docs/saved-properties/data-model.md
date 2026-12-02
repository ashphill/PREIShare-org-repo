# Saved properties data model

Branch: feature/saved-properties. Source brief: docs/saved-properties/feature-brief.md.

## Migration file

- Path: supabase/migrations/20260415000000_saved_properties.sql
- Creates: public.saved_properties, unique (user_id, property_id), index on user_id, RLS, four policies
- Does not create: properties, property_listings, pgvector, an embedding column, or match_properties

## Columns (later steps must keep these names)

| Column | Type | Rule |
| --- | --- | --- |
| id | uuid | primary key, default gen_random_uuid() |
| user_id | uuid | not null, references auth.users(id) on delete cascade, compared to auth.uid() |
| property_id | uuid | not null, references public.properties(id) on delete cascade |
| created_at | timestamptz | not null, default now() |

- Unique pair: `saved_properties_user_property_unique` on (user_id, property_id), so one investor cannot save the same property twice.
- Index: `saved_properties_user_id_idx` on (user_id), for loading one investor's shortlist.
- Delete rule: deleting the user or the listing removes the matching shortlist rows (ON DELETE CASCADE on both foreign keys).

## Foreign key target

- Listings table used: public.properties
- Why this name: the feature brief's inspection log names `properties` as the searchable listings table, and it is the table that holds the embedding column used by match_properties (created in supabase/migrations/20250315000000_enable_pgvector_properties.sql), so "More like this" works from a saved row.
- This migration does not CREATE that table: yes
- Not used: public.property_listings, which is the separate sponsor-owned table and is left unchanged.

## Policies (plain language)

| Policy | Action | Who | Rule | In plain words |
| --- | --- | --- | --- | --- |
| saved_properties_select_own | SELECT | authenticated | USING user_id = auth.uid() | A signed-in investor can only see shortlist rows that belong to them. |
| saved_properties_insert_own | INSERT | authenticated | WITH CHECK user_id = auth.uid() | An investor can only add a row that carries their own user id, so they cannot save a row as someone else. |
| saved_properties_update_own | UPDATE | authenticated | USING and WITH CHECK user_id = auth.uid() | An investor can only change their own rows, and cannot move a row to another investor's id. |
| saved_properties_delete_own | DELETE | authenticated | USING user_id = auth.uid() | An investor can only remove rows from their own shortlist. |
| (none) | any | anon | no policy; privileges revoked | A visitor who is not signed in cannot read or change any shortlist row. |

Policy style (enable RLS, `to authenticated`, `(select auth.uid())`, drop-then-create) matches supabase/migrations/20250321000000_sponsors_properties_rls.sql.

## Second-pass review

- Reviewed SQL before apply: yes
- Reviewer: Ashton Phillips (`ashphill`), with the line-by-line check run by his coding agent on his instruction
- Date: 2026-11-30
- What was checked: every CREATE, ALTER, POLICY, GRANT and REVOKE. Only public.saved_properties is created; no CREATE or ALTER on properties or property_listings; no DROP TABLE; no CREATE EXTENSION; no embedding or vector column; no match_properties; no USING (true); no anon policy; WITH CHECK on insert and update; USING on update.
- Problems sent back to the agent: none

## Apply status

- Existing Supabase project label only (no URL with a key, no password): PREIshare (the project this app already uses)
- Applied / Not applied yet: Applied on 2026-12-01 by Ashton Phillips in the Supabase SQL Editor of the existing project (reviewed SQL from this migration, run once)
- New Supabase project created: no

## Risks

- A hidden Save button is not isolation. These policies are.
- The service role bypasses RLS. That key is not in this repo and must never be used for the shortlist.
