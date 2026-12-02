// src/components/saved/MoreLikeThis.tsx
// "More like this" for one saved property on the /saved page.
//
// - Similarity comes ONLY from the existing Sprint 5 helper searchPropertiesByText
//   (src/lib/property-search.ts), which embeds the text and calls the existing
//   match_properties RPC on the shared properties catalog.
// - That helper is server-only, so this file wraps it in a thin createServerFn that just
//   forwards to it (the browser never sees embedding keys or Supabase clients).
// - Input is one listing id (propertyId). The server reads that listing's title + description
//   from the shared properties catalog (the same text the listings were embedded from) and
//   searches with it, so the closest matches are listings that read alike. A SavedProperty can
//   be passed too, so its already-loaded text is reused instead of looked up again.
// - It never reads saved_properties to see what other investors saved, adds no SQL, no new
//   match function and no embedding column.
// - The current property is dropped from the results, the list is capped at 3, and an
//   empty-state sentence shows when nothing similar remains.
import { useEffect, useState } from 'react'
import { createServerFn } from '@tanstack/react-start'
import type { SavedProperty } from '../../types/saved-property'
import { searchPropertiesByText } from '../../lib/property-search'
import type { PropertyMatch } from '../../lib/property-search'
import { createSupabaseServerClient } from '../../lib/supabase.server'

const MAX_SIMILAR = 3

type SimilarInput = { propertyId: string; text?: string }

/** Thin server wrapper: forwards to the existing helper only, then drops the current property and caps the list. */
const findSimilarProperties = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input as SimilarInput)
  .handler(async ({ data }): Promise<PropertyMatch[]> => {
    const propertyId = typeof data?.propertyId === 'string' ? data.propertyId.trim() : ''
    if (!propertyId) return []
    let text = typeof data?.text === 'string' ? data.text.trim() : ''
    if (!text) {
      // Read the listing's own text from the shared properties catalog (public read-only RLS).
      // This never touches saved_properties, so no one else's shortlist is read.
      const { data: listing, error } = await createSupabaseServerClient()
        .from('properties')
        .select('title, description')
        .eq('id', propertyId)
        .maybeSingle()
      if (error) {
        console.error('[more-like-this] listing lookup failed:', error.message)
        throw new Error('Similar listings could not be loaded.')
      }
      if (!listing) return []
      text = [listing.title, listing.description].filter(Boolean).join('\n\n')
    }
    if (!text) return []
    // Ask for one extra so we still have up to 3 after removing the property itself.
    const matches = await searchPropertiesByText(text, MAX_SIMILAR + 1)
    return matches.filter((row) => row.id !== propertyId).slice(0, MAX_SIMILAR)
  })

type MoreLikeThisProps = {
  /** The listing to find neighbours for: a saved row's `property_id` (src/types/saved-property.ts). */
  propertyId: string
  /** Optional: the saved row, so its already-loaded listing text is reused. */
  saved?: SavedProperty
}

export function MoreLikeThis({ propertyId, saved }: MoreLikeThisProps) {
  const text = saved ? [saved.listing.title, saved.listing.description ?? ''].filter(Boolean).join('\n\n') : ''
  const [items, setItems] = useState<PropertyMatch[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let ignore = false

    async function loadSimilar() {
      setStatus('loading')
      try {
        const matches = await findSimilarProperties({ data: text ? { propertyId, text } : { propertyId } })
        // Belt and braces: never show the saved property as its own match, never more than 3.
        const others = matches.filter((row) => row.id !== propertyId).slice(0, MAX_SIMILAR)
        if (!ignore) {
          setItems(others)
          setStatus('ready')
        }
      } catch {
        if (!ignore) setStatus('error')
      }
    }

    void loadSimilar()
    return () => {
      ignore = true
    }
  }, [propertyId, text])

  if (status === 'loading') {
    return <p className="text-sm text-[var(--sea-ink-soft)]">Looking for similar listings…</p>
  }

  if (status === 'error') {
    return <p className="text-sm text-[var(--sea-ink-soft)]">Similar listings could not be loaded. Please try again later.</p>
  }

  if (items.length === 0) {
    return <p className="text-sm text-[var(--sea-ink-soft)]">No similar listings yet.</p>
  }

  return (
    <section aria-label="More like this" className="mt-2">
      <h3 className="mb-1 text-sm font-semibold">More like this</h3>
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.id} className="text-sm">
            <span className="font-medium">{item.title}</span>
            {item.city ? <span className="text-[var(--sea-ink-soft)]"> · {item.city}</span> : null}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default MoreLikeThis
