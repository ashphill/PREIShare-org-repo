// src/components/listings/SavePropertyButton.tsx
// Shared Save / Remove button for one property on the investor's private shortlist.
//
// - It is only a caller: saving and removing happen in the existing server functions in
//   src/server/saved-properties.ts (saveProperty, removeSavedProperty).
// - It sends ONLY this property's id. The server reads the signed-in investor from the
//   session; this button never sends or chooses a user id.
// - The label changes only after the server reports success. On failure the label stays
//   the same and a short plain sentence appears next to the button.
// - Extra clicks are ignored while a request is in progress.
import { useState } from 'react'
import { removeSavedProperty, saveProperty } from '../../server/saved-properties'

type SavePropertyButtonProps = {
  /** The existing properties row this button saves or removes. */
  propertyId: string
  /** Whether this property is already on the investor's shortlist when the card first shows. */
  initiallySaved: boolean
}

const FAILURE_MESSAGE = 'We could not update your shortlist. Nothing was changed. Please try again.'
const SIGN_IN_MESSAGE = 'Please sign in to save properties to your shortlist.'

export function SavePropertyButton({ propertyId, initiallySaved }: SavePropertyButtonProps) {
  const [saved, setSaved] = useState(initiallySaved)
  const [pending, setPending] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function onClick() {
    if (pending || !propertyId) return // ignore double-clicks while a request is running
    setPending(true)
    setErrorMessage('')
    try {
      if (saved) {
        const result = await removeSavedProperty({ data: { propertyId } })
        if (result.ok) {
          setSaved(false) // label flips only after success
        } else {
          setErrorMessage(result.error === 'Sign in required.' ? SIGN_IN_MESSAGE : FAILURE_MESSAGE)
        }
      } else {
        const result = await saveProperty({ data: { propertyId } })
        if (result.ok) {
          setSaved(true) // label flips only after success
        } else {
          setErrorMessage(result.error === 'Sign in required.' ? SIGN_IN_MESSAGE : FAILURE_MESSAGE)
        }
      }
    } catch {
      // Network or server crash: keep the old label and show a plain sentence, never the raw error.
      setErrorMessage(FAILURE_MESSAGE)
    } finally {
      setPending(false)
    }
  }

  let label = saved ? 'Saved — Remove' : 'Save'
  if (pending) {
    label = saved ? 'Removing…' : 'Saving…'
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={onClick}
        disabled={pending}
        aria-pressed={saved}
        aria-busy={pending}
        className="rounded-full border border-[var(--line)] px-3 py-1 text-sm font-semibold disabled:opacity-60"
      >
        {label}
      </button>
      {errorMessage ? (
        <p role="alert" className="text-sm text-red-600">
          {errorMessage}
        </p>
      ) : null}
    </div>
  )
}
