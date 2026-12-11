/**
 * useReducer that survives a page refresh by mirroring its state into sessionStorage.
 * sessionStorage (not localStorage) is deliberate: a game belongs to one tab and one
 * sitting; a new tab or a new day should start fresh.
 * Layer: hooks.
 */
import { useEffect, useReducer } from 'react'

/**
 * Reads and validates a stored value. Storage can be unavailable (privacy modes),
 * contain invalid JSON, or hold an older shape: all of those fall back to `null`.
 *
 * @template T
 * @param {string} key
 * @param {(value: unknown) => value is T} validate
 * @returns {T | null}
 */
function readStored(key, validate) {
  try {
    const raw = globalThis.sessionStorage?.getItem(key)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return validate(parsed) ? parsed : null
  } catch {
    return null
  }
}

/**
 * @template S, A
 * @param {(state: S, action: A) => S} reducer Pure reducer.
 * @param {string} key sessionStorage key.
 * @param {() => S} createFallback Builds a fresh state when nothing valid is stored.
 * @param {(value: unknown) => value is S} validate Guards against malformed stored state.
 * @returns {[S, (action: A) => void]}
 */
export function usePersistedReducer(reducer, key, createFallback, validate) {
  // Lazy initializer: storage is read once on mount, not on every render.
  const [state, dispatch] = useReducer(reducer, undefined, () => {
    return readStored(key, validate) ?? createFallback()
  })

  useEffect(() => {
    try {
      globalThis.sessionStorage?.setItem(key, JSON.stringify(state))
    } catch {
      // Quota or privacy errors only cost us refresh-resume; the game itself keeps working.
    }
  }, [key, state])

  return [state, dispatch]
}
