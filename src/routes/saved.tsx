// src/routes/saved.tsx — /saved
// The signed-in investor's private shortlist.
//
// AUTH GATE (same pattern as src/routes/dashboard.tsx): beforeLoad calls the existing getUser
// server function (src/lib/auth/session.ts). No signed-in user -> redirect to /login BEFORE the
// loader runs, so an unsigned visitor never triggers a shortlist load.
//
// DATA: the loader calls the existing listSavedProperties server function
// (src/server/saved-properties.ts). The owner comes from the session inside that function;
// this route never reads a user id from the URL, search params or route params, and it has no
// Supabase client, no .from() query and no SQL of its own. Row Level Security still applies.
//
// Each saved row shows the listing, the shared Save/Remove button, and MoreLikeThis
// (src/components/saved/MoreLikeThis.tsx), which reuses the existing similarity helper.
import { Link, createFileRoute, redirect } from '@tanstack/react-router'
import { getUser } from '../lib/auth/session'
import { listSavedProperties } from '../server/saved-properties'
import type { SavedProperty } from '../types/saved-property'
import { MoreLikeThis } from '../components/saved/MoreLikeThis'
import { SavePropertyButton } from '../components/listings/SavePropertyButton'

type SavedPageData = {
  saved: SavedProperty[]
}

export const Route = createFileRoute('/saved')({
  beforeLoad: async () => {
    const user = await getUser()
    if (!user) {
      // Same login path the dashboard already uses.
      throw redirect({ to: '/login' })
    }
  },
  loader: async (): Promise<SavedPageData> => {
    // No owner argument: listSavedProperties reads the signed-in user from the session.
    const result = await listSavedProperties()
    if (!result.ok) {
      // Plain message only; the server already logged the details.
      throw new Error('Could not load your saved properties.')
    }
    return { saved: result.items }
  },
  errorComponent: SavedError,
  component: SavedPage,
})

function SavedPage() {
  const { saved } = Route.useLoaderData()

  return (
    <main className="page-wrap px-4 py-10">
      <section className="mx-auto max-w-2xl">
        <p className="island-kicker mb-2">Your shortlist</p>
        <h1 className="mb-4 text-2xl font-bold">Saved properties</h1>

        {saved.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--line)] p-6 text-center">
            <p className="mb-2 font-semibold">You have not saved any properties yet.</p>
            <Link to="/search" className="text-sm font-semibold underline">
              Search properties
            </Link>
          </div>
        ) : (
          <ul className="flex flex-col gap-4">
            {saved.map((item) => (
              <li key={item.id} className="rounded-xl border border-[var(--line)] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold leading-snug">{item.listing.title}</h2>
                    {item.listing.city ? (
                      <p className="text-sm text-[var(--sea-ink-soft)]">{item.listing.city}</p>
                    ) : null}
                  </div>
                  <SavePropertyButton propertyId={item.property_id} initiallySaved />
                </div>
                {item.listing.description ? <p className="mt-2 text-sm">{item.listing.description}</p> : null}
                <MoreLikeThis propertyId={item.property_id} saved={item} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

function SavedError() {
  return (
    <main className="page-wrap px-4 py-10">
      <section className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-2xl font-bold">Saved properties</h1>
        <p role="alert" className="text-sm">
          We could not load your shortlist. Please try again.
        </p>
      </section>
    </main>
  )
}
