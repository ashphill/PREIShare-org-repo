// src/types/saved-property.ts
/**
 * One saved property on an investor's private shortlist.
 *
 * Matches:
 * - supabase/migrations/20260415000000_saved_properties.sql
 * - docs/saved-properties/data-model.md
 *
 * DATABASE fields are the columns stored on public.saved_properties
 * (id, user_id, property_id, created_at). The migration has no updated_at.
 *
 * SCREEN fields live under `listing`. They are read from the existing
 * public.properties row (title, description, city) so the later /saved page
 * can show a card. They are not saved_properties columns. This file adds no
 * embedding field: the one embedding already lives on properties.
 *
 * UUIDs and timestamps come back from Supabase as strings.
 */

/** DATABASE. The columns stored on saved_properties. Not the whole listing. */
export type SavedPropertyRow = {
  /** DATABASE. Primary key of this shortlist row. */
  id: string;
  /** DATABASE. The signed-in investor. Row Level Security compares this to auth.uid(). */
  user_id: string;
  /** DATABASE. Points at the existing properties row. Not a copy of the listing. */
  property_id: string;
  /** DATABASE. When the investor saved the property (timestamp as text). */
  created_at: string;
};

/**
 * SCREEN only. Display fields from the existing properties listing,
 * using the same column names as public.properties. Not saved_properties columns.
 */
export type SavedPropertyListing = {
  /** SCREEN. Listing title from properties.title. */
  title: string;
  /** SCREEN. Listing text from properties.description. */
  description: string | null;
  /** SCREEN. Location from properties.city (may be empty). */
  city: string | null;
};

/** What the /saved page needs for one saved property: the stored row plus the listing for the screen. */
export type SavedProperty = SavedPropertyRow & {
  /** SCREEN. Listing details joined from properties for display. */
  listing: SavedPropertyListing;
};
