// src/components/search/SearchResults.tsx
// Displays semantic search hits for /search (src/routes/search.tsx).
// Display only: it never re-sorts, re-scores, filters or invents results; order and similarity
// come from the server (match_properties via /api/properties/search).
// Each hit gets the shared SavePropertyButton with that hit's properties-table id.
// No save/remove database calls, no SQL, no new search API here, and no user id is sent:
// the server reads the signed-in investor from the session.
import { SavePropertyButton } from '../listings/SavePropertyButton'

/** Shape of each result in the API response (matches PropertyMatch on the server). */
export type SearchResult = {
  id: string
  title: string
  description: string
  city: string | null
  property_type: string | null
  price: number | null
  similarity: number
}

const SNIPPET_LENGTH = 160

function snippet(text: string): string {
  return text.length > SNIPPET_LENGTH ? `${text.slice(0, SNIPPET_LENGTH).trimEnd()}…` : text
}

function formatPrice(price: number | null): string | null {
  if (price === null) return null
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price)
}

export function SearchResults({ results }: { results: SearchResult[] }) {
  return (
    <ol className="divide-y divide-[var(--line)] rounded-xl border border-[var(--line)]" aria-label="Search results">
      {results.map((result, index) => {
        const details = [result.city, result.property_type, formatPrice(result.price)].filter(Boolean)
        return (
          <li key={result.id} className="flex gap-3 px-4 py-3">
            <span className="mt-0.5 w-6 shrink-0 text-sm font-semibold text-[var(--sea-ink-soft)]">
              {index + 1}.
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">{result.title}</p>
                <span className="shrink-0 rounded-full border border-[var(--line)] px-2 py-0.5 text-xs font-semibold">
                  Similarity {typeof result.similarity === 'number' ? result.similarity.toFixed(3) : '—'}
                </span>
              </div>
              {details.length > 0 ? (
                <p className="text-xs text-[var(--sea-ink-soft)]">{details.join(' · ')}</p>
              ) : null}
              <p className="mt-1 text-sm">{snippet(result.description)}</p>
              <div className="mt-2">
                <SavePropertyButton propertyId={result.id} initiallySaved={false} />
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
