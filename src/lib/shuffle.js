/**
 * Unbiased array shuffling with an injected random source.
 * Layer: lib.
 */

/**
 * Returns a shuffled copy using Fisher–Yates. Walking from the end and swapping each slot
 * with a random earlier-or-equal slot gives every permutation exactly equal probability;
 * the naive `sort(() => rng() - 0.5)` does not.
 *
 * @template T
 * @param {ReadonlyArray<T>} items Source array; never mutated.
 * @param {() => number} rng Random source in [0, 1).
 * @returns {T[]}
 * @example
 * shuffle([1, 2, 3], mulberry32(1)) // e.g. [3, 1, 2]
 */
export function shuffle(items, rng) {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}
