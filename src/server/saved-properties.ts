// src/server/saved-properties.ts
// Server functions (TanStack Start createServerFn) for the investor's private shortlist:
//   listSavedProperties  — loader: the signed-in investor's saved properties, newest first
//   saveProperty         — action: save one property (idempotent: a second save returns the same row)
//   removeSavedProperty  — action: remove one property from the investor's own shortlist
// Plus one plain helper, savedRowBelongsToUser, that a later test can call with no database.
//
// Rules this file follows (same pattern as src/server/listings.ts):
// - Handlers run ONLY on the server; the browser calls them over RPC.
// - The signed-in user comes from requireSessionUser (src/lib/auth/session.ts), which verifies
//   the access token with Supabase Auth (auth.getUser). No session -> "Sign in required." and no write.
// - Supabase is reached ONLY through the existing createServerSupabaseClient (src/lib/supabase.server.ts),
//   acting AS the investor with their access token, so the saved_properties RLS policies
//   (user_id = auth.uid()) still apply. No service-role key, no browser client, no new client file.
// - The browser may send a property id. It never chooses the user id: user_id always comes
//   from the session, and a user id sent in the input is refused.
// - Table and columns match supabase/migrations/20260415000000_saved_properties.sql.
// - No SQL here: no tables, policies or functions, and match_properties is not touched.

import { createServerFn } from '@tanstack/react-start'
import type { SupabaseClient } from '@supabase/supabase-js'
import { requireSessionUser } from '../lib/auth/session'
import { createServerSupabaseClient } from '../lib/supabase.server'
import type { SavedProperty } from '../types'

/**
 * Pure ownership check (no database, no server wrapper).
 * False when either id is missing, null, undefined or empty; true only when both are the same string.
 */
export function savedRowBelongsToUser(
  rowUserId: string | null | undefined,
  sessionUserId: string | null | undefined,
): boolean {
  if (typeof rowUserId !== 'string' || rowUserId.length === 0) return false
  if (typeof sessionUserId !== 'string' || sessionUserId.length === 0) return false
  return rowUserId === sessionUserId
}

export type ListSavedResult =
  | { ok: true; items: SavedProperty[] }
  | { ok: false; error: string }

export type SavePropertyResult =
  | { ok: true; saved: SavedProperty }
  | { ok: false; error: string }

export type RemoveSavedResult =
  | { ok: true; removed: boolean }
  | { ok: false; error: string }

/** What the browser may send to save or remove: a property id only. */
export type SavedPropertyInput = { propertyId?: string; userId?: string; user_id?: string }

const SIGN_IN_REQUIRED = 'Sign in required.'

/** Shortlist columns plus the listing text the /saved card needs (joined from the existing properties row). */
const SAVED_SELECT = 'id, user_id, property_id, created_at, properties(title, description, city)'

/** Raw row shape returned by SAVED_SELECT. */
type SavedRowWithListing = {
  id: string
  user_id: string
  property_id: string
  created_at: string
  /** Many-to-one join: Supabase returns one object, but untyped clients may type it as a list. */
  properties: ListingText | ListingText[] | null
}

type ListingText = { title: string; description: string | null; city: string | null }

function toSavedProperty(row: SavedRowWithListing): SavedProperty {
  const listing = Array.isArray(row.properties) ? row.properties[0] : row.properties
  return {
    id: row.id,
    user_id: row.user_id,
    property_id: row.property_id,
    created_at: row.created_at,
    listing: {
      title: listing?.title ?? 'Untitled property',
      description: listing?.description ?? null,
      city: listing?.city ?? null,
    },
  }
}

/**
 * Verified session user + the existing RLS-scoped server client.
 * The generated Database type in src/lib/supabase/types.ts does not list saved_properties yet,
 * so the same client is used without that generic here; row shapes are checked by SavedRowWithListing.
 */
async function sessionUser(): Promise<
  { ok: true; userId: string; supabase: SupabaseClient } | { ok: false; error: string }
> {
  const session = await requireSessionUser()
  if (!session?.user.id) return { ok: false, error: SIGN_IN_REQUIRED }
  const supabase = createServerSupabaseClient(session.accessToken) as unknown as SupabaseClient
  return { ok: true, userId: session.user.id, supabase }
}

/** Accept a property id from the browser; refuse a user id and refuse an empty property id. */
function propertyIdFromBrowser(
  input: SavedPropertyInput | undefined,
): { ok: true; propertyId: string } | { ok: false; error: string } {
  if (input?.userId || input?.user_id) {
    return { ok: false, error: 'Do not send a user id from the browser.' }
  }
  const propertyId = typeof input?.propertyId === 'string' ? input.propertyId.trim() : ''
  if (!propertyId) return { ok: false, error: 'A property id is required.' }
  return { ok: true, propertyId }
}

/** Read this session user's row for one property, if it exists. */
async function findOwnSavedRow(
  supabase: SupabaseClient,
  userId: string,
  propertyId: string,
): Promise<{ row: SavedRowWithListing | null; error: boolean }> {
  const { data, error } = await supabase
    .from('saved_properties')
    .select(SAVED_SELECT)
    .eq('user_id', userId)
    .eq('property_id', propertyId)
    .maybeSingle()
  if (error) {
    console.error('[saved-properties] read failed:', error.message)
    return { row: null, error: true }
  }
  return { row: (data as unknown as SavedRowWithListing | null) ?? null, error: false }
}

/** Loader: the signed-in investor's shortlist only (session check + RLS + user filter). */
export const listSavedProperties = createServerFn({ method: 'GET' }).handler(
  async (): Promise<ListSavedResult> => {
    const session = await sessionUser()
    if (!session.ok) return session

    const { data, error } = await session.supabase
      .from('saved_properties')
      .select(SAVED_SELECT)
      .eq('user_id', session.userId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('[saved-properties] list failed:', error.message)
      return { ok: false, error: 'Could not load your saved properties.' }
    }

    const rows = (data ?? []) as unknown as SavedRowWithListing[]
    const items = rows
      .filter((row) => savedRowBelongsToUser(row.user_id, session.userId))
      .map(toSavedProperty)

    // An empty array is a normal, successful result for a new investor.
    return { ok: true, items }
  },
)

/** Action: save one property for the session user. Saving it again returns the existing row. */
export const saveProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input as SavedPropertyInput | undefined)
  .handler(async ({ data }): Promise<SavePropertyResult> => {
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await sessionUser()
    if (!session.ok) return session

    // Idempotent: already saved by this user -> success with the same row, no second insert.
    const existing = await findOwnSavedRow(session.supabase, session.userId, property.propertyId)
    if (existing.error) return { ok: false, error: 'Could not check your shortlist.' }
    if (existing.row && savedRowBelongsToUser(existing.row.user_id, session.userId)) {
      return { ok: true, saved: toSavedProperty(existing.row) }
    }

    const { data: inserted, error: insertError } = await session.supabase
      .from('saved_properties')
      .insert({ user_id: session.userId, property_id: property.propertyId }) // owner from the session only
      .select(SAVED_SELECT)
      .single()

    if (insertError) {
      // A double-click can hit the unique (user_id, property_id) rule: read the row back and treat it as success.
      const again = await findOwnSavedRow(session.supabase, session.userId, property.propertyId)
      if (again.row && savedRowBelongsToUser(again.row.user_id, session.userId)) {
        return { ok: true, saved: toSavedProperty(again.row) }
      }
      console.error('[saved-properties] save failed:', insertError.message)
      return { ok: false, error: 'Could not save this property.' }
    }

    const row = inserted as unknown as SavedRowWithListing | null
    if (!row || !savedRowBelongsToUser(row.user_id, session.userId)) {
      return { ok: false, error: 'Could not save this property.' }
    }
    return { ok: true, saved: toSavedProperty(row) }
  })

/** Action: remove one property from the session user's own shortlist. */
export const removeSavedProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input as SavedPropertyInput | undefined)
  .handler(async ({ data }): Promise<RemoveSavedResult> => {
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await sessionUser()
    if (!session.ok) return session

    const existing = await findOwnSavedRow(session.supabase, session.userId, property.propertyId)
    if (existing.error) return { ok: false, error: 'Could not check your shortlist.' }
    if (!existing.row) return { ok: true, removed: false }

    // Ownership check before any delete: a property id alone is not proof of ownership.
    if (!savedRowBelongsToUser(existing.row.user_id, session.userId)) {
      return { ok: false, error: 'You can only remove your own saved property.' }
    }

    const { error: deleteError } = await session.supabase
      .from('saved_properties')
      .delete()
      .eq('id', existing.row.id)
      .eq('user_id', session.userId)

    if (deleteError) {
      console.error('[saved-properties] remove failed:', deleteError.message)
      return { ok: false, error: 'Could not remove this property.' }
    }
    return { ok: true, removed: true }
  })
