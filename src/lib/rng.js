/**
 * Seeded pseudo-random numbers. The whole game is rebuilt from one seed, which keeps
 * the reducer pure, lets a refresh resume the exact same cards and makes tests repeatable.
 * Layer: lib.
 */

/** Largest unsigned 32-bit value + 1; mulberry32 works in that space. */
const UINT32_RANGE = 2 ** 32

/**
 * Creates a mulberry32 generator: a tiny, fast PRNG with a full 2^32 period, which is
 * plenty for shuffling a few dozen items. Not cryptographic, and doesn't need to be.
 *
 * @param {number} seed Any integer; only the low 32 bits are used.
 * @returns {() => number} Function returning floats in [0, 1).
 * @example
 * const rng = mulberry32(42)
 * rng() // 0.6011037519201636 (same every run)
 */
export function mulberry32(seed) {
  // `>>> 0` keeps the state an unsigned 32-bit integer between calls.
  let state = seed >>> 0
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0
    // Two rounds of xor-shift-multiply scramble the bits; Math.imul keeps 32-bit overflow semantics.
    let mixed = Math.imul(state ^ (state >>> 15), state | 1)
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61)
    return ((mixed ^ (mixed >>> 14)) >>> 0) / UINT32_RANGE
  }
}

/**
 * Produces a fresh seed for a new game. Uses the platform crypto source when available so
 * consecutive games never share a seed, falling back to Math.random elsewhere.
 *
 * @returns {number} Unsigned 32-bit integer.
 */
export function createSeed() {
  if (globalThis.crypto?.getRandomValues) {
    return globalThis.crypto.getRandomValues(new Uint32Array(1))[0]
  }
  return Math.floor(Math.random() * UINT32_RANGE)
}
