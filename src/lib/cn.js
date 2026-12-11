/**
 * Class-name composer used for every conditional Tailwind class list.
 * Layer: lib (pure helpers, no React).
 */
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Joins class values and resolves Tailwind conflicts, last one wins.
 * `clsx` handles conditionals/arrays; `twMerge` drops earlier utilities that a later one
 * overrides (e.g. a variant's `px-4` against a caller's `px-6`), so callers can safely extend.
 *
 * @param {...import('clsx').ClassValue} inputs
 * @returns {string}
 * @example
 * cn('px-4 text-ink', isActive && 'bg-volt', 'px-6') // 'text-ink bg-volt px-6'
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
