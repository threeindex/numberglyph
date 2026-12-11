/**
 * Tracks the OS "reduce motion" setting for effects that run in JavaScript
 * (digit scrambling). CSS animations use Tailwind's motion-safe/motion-reduce instead.
 * Layer: hooks.
 */
import { useSyncExternalStore } from 'react'
import { REDUCED_MOTION_QUERY } from '@/constants/ui.js'

function subscribe(onChange) {
  const query = globalThis.matchMedia?.(REDUCED_MOTION_QUERY)
  query?.addEventListener('change', onChange)
  return () => query?.removeEventListener('change', onChange)
}

function getSnapshot() {
  return globalThis.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false
}

/**
 * useSyncExternalStore keeps the value live if the user flips the setting mid-game.
 *
 * @returns {boolean} True when the player prefers reduced motion.
 */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
