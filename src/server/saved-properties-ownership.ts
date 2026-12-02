// src/server/saved-properties-ownership.ts
// The pure ownership rule for the saved-properties server module (src/server/saved-properties.ts
// re-exports it). It has no imports, so the existing Node test runner can load it directly
// without Supabase, TanStack Start or any secret.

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
