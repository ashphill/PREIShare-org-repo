-- supabase/migrations/20260415000000_saved_properties.sql
-- Saved Properties (Sprint 7): a private per-investor shortlist.
-- Implements docs/saved-properties/feature-brief.md and docs/saved-properties/data-model.md.
--
-- Adds ONLY public.saved_properties, its indexes, Row Level Security and four owner-only policies.
-- property_id points at the EXISTING public.properties table (created by
-- 20250315000000_enable_pgvector_properties.sql). This file does not create, alter or drop
-- properties or property_listings, does not touch pgvector or embeddings, and does not
-- touch match_properties. No secrets in this file.
-- Policy style copied from 20250321000000_sponsors_properties_rls.sql.

-- ---------------------------------------------------------------------------
-- Table
-- ---------------------------------------------------------------------------
create table if not exists public.saved_properties (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users (id) on delete cascade,
  property_id  uuid not null references public.properties (id) on delete cascade,
  created_at   timestamptz not null default now(),
  constraint saved_properties_user_property_unique unique (user_id, property_id)
);

comment on table public.saved_properties is
  'Private per-investor shortlist. Each signed-in user can read and change only their own rows.';
comment on column public.saved_properties.user_id is
  'Supabase Auth user id of the investor who saved the property. Set from the session, never from the form.';
comment on column public.saved_properties.property_id is
  'Pointer to an existing public.properties row. Listings are never copied into this table.';

-- Fast lookup of one investor's shortlist (the /saved page).
create index if not exists saved_properties_user_id_idx
  on public.saved_properties (user_id);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.saved_properties enable row level security;

-- Anonymous visitors: no privileges, no policies.
revoke all on table public.saved_properties from anon;
grant select, insert, update, delete on table public.saved_properties to authenticated;

-- SELECT: an investor can read only their own saved rows.
drop policy if exists saved_properties_select_own on public.saved_properties;
create policy saved_properties_select_own
  on public.saved_properties
  for select
  to authenticated
  using (user_id = (select auth.uid()));

-- INSERT: a new row must carry the signed-in investor's own id.
drop policy if exists saved_properties_insert_own on public.saved_properties;
create policy saved_properties_insert_own
  on public.saved_properties
  for insert
  to authenticated
  with check (user_id = (select auth.uid()));

-- UPDATE: only own rows, and a row cannot be handed to another investor.
drop policy if exists saved_properties_update_own on public.saved_properties;
create policy saved_properties_update_own
  on public.saved_properties
  for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- DELETE: an investor can remove only their own saved rows.
drop policy if exists saved_properties_delete_own on public.saved_properties;
create policy saved_properties_delete_own
  on public.saved_properties
  for delete
  to authenticated
  using (user_id = (select auth.uid()));
