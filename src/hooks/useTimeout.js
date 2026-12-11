/**
 * A single cancellable timeout slot, cleared automatically on unmount.
 * Layer: hooks.
 */
import { useCallback, useEffect, useMemo, useRef } from 'react'

/**
 * Scheduling replaces any pending callback, so rapid re-scheduling (e.g. a player tapping
 * two colours quickly) only ever fires the latest one.
 *
 * @returns {{ schedule: (callback: () => void, delayMs: number) => void, clear: () => void }}
 * @example
 * const { schedule, clear } = useTimeout()
 * schedule(() => dispatch({ type: 'NEXT' }), 450)
 */
export function useTimeout() {
  const timerRef = useRef(null)

  const clear = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const schedule = useCallback(
    (callback, delayMs) => {
      clear()
      timerRef.current = setTimeout(() => {
        timerRef.current = null
        callback()
      }, delayMs)
    },
    [clear],
  )

  // A callback firing after unmount would dispatch into a dead component.
  useEffect(() => clear, [clear])

  return useMemo(() => ({ schedule, clear }), [schedule, clear])
}
