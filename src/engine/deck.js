/**
 * The secret behind the trick, as pure functions of a seed and the player's taps.
 *
 * Each number secretly wears one of five symbols in each of three rounds, so it owns a
 * triple (a, b, c). Only triples with (a + b + c) % 5 !== 0 are used: exactly 100 of the
 * 125, and every symbol is worn by exactly 20 numbers in every round, so each round looks
 * evenly mixed. The seed shuffles which number gets which triple and relabels the
 * symbols per round, so nothing carries over between games.
 *
 * Three honest taps name exactly one number. A mis-tap that lands on one of the 25 unused
 * triples is noticed; the twelve numbers one tap away are then told apart in extra rounds.
 * Layer: engine.
 */
import { MAX_EXTRA_ROUNDS, RANGE, ROUNDS, STEP, SYMBOL_COUNT } from '../constants/game.js'
import { mulberry32 } from '../lib/rng.js'
import { shuffle } from '../lib/shuffle.js'

export const NUMBERS = Object.freeze(
  Array.from({ length: RANGE.MAX - RANGE.MIN + 1 }, (_, index) => RANGE.MIN + index),
)

const SYMBOLS = Object.freeze(Array.from({ length: SYMBOL_COUNT }, (_, index) => index))

function allTriples() {
  const triples = []
  for (let a = 0; a < SYMBOL_COUNT; a += 1) {
    for (let b = 0; b < SYMBOL_COUNT; b += 1) {
      for (let c = 0; c < SYMBOL_COUNT; c += 1) {
        if ((a + b + c) % SYMBOL_COUNT !== 0) triples.push([a, b, c])
      }
    }
  }
  return triples
}

const TRIPLES = Object.freeze(allTriples())

if (TRIPLES.length < NUMBERS.length) {
  throw new Error('Not enough symbol triples for the number range.')
}

/** Derives an independent seed for one purpose, so rounds never share a shuffle. */
function subSeed(seed, salt) {
  return (Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) + Math.imul(salt + 1, 0xc2b2ae35)) >>> 0
}

/**
 * @param {number} seed
 * @returns {Map<number, ReadonlyArray<number>>} Number → the symbol it wears in each round.
 */
export function codesFor(seed) {
  const triples = shuffle(TRIPLES, mulberry32(seed))
  const relabels = Array.from({ length: ROUNDS }, (_, round) =>
    shuffle(SYMBOLS, mulberry32(subSeed(seed, round))),
  )
  return new Map(
    NUMBERS.map((number, index) => [
      number,
      triples[index].map((symbol, round) => relabels[round][symbol]),
    ]),
  )
}

function mismatches(code, answers) {
  let count = 0
  for (let round = 0; round < ROUNDS; round += 1) if (code[round] !== answers[round]) count += 1
  return count
}

function confidenceFor(remaining) {
  return 1 - Math.log(Math.max(remaining, 1)) / Math.log(NUMBERS.length)
}

/** Numbers whose code is closest to the three taps: one when honest, twelve after a sensed slip. */
export function closestNumbers(codes, answers) {
  let best = Infinity
  let closest = []
  for (const [number, code] of codes) {
    const gap = mismatches(code, answers)
    if (gap < best) {
      best = gap
      closest = [number]
    } else if (gap === best) {
      closest.push(number)
    }
  }
  return closest
}

/** Extra round: candidates take the symbols in turn, so each symbol holds as few as possible. */
function extraSymbols(candidates, seed, extraRound) {
  const rng = mulberry32(subSeed(seed, ROUNDS + extraRound))
  const symbols = shuffle(SYMBOLS, rng)
  return new Map(
    shuffle(candidates, rng).map((number, index) => [number, symbols[index % SYMBOL_COUNT]]),
  )
}

/**
 * @typedef {Object} Card
 * @property {number} round 0-based across the whole game.
 * @property {boolean} isExtra A follow-up look after a sensed mis-tap.
 * @property {Map<number, number>} symbolOf Number → symbol; in an extra round only candidates wear one.
 * @property {ReadonlyArray<number>} symbols Symbols worn this round, the only valid taps.
 */

/**
 * @typedef {{ type: 'card', card: Card, confidence: number }
 *   | { type: 'reveal', number: number, sensedSlip: boolean }} Step
 */

/**
 * What to show next, rebuilt from the seed and taps alone.
 * @param {number} seed
 * @param {ReadonlyArray<number>} answers The symbol tapped in each round so far.
 * @returns {Step}
 */
export function nextStep(seed, answers) {
  const codes = codesFor(seed)

  if (answers.length < ROUNDS) {
    const round = answers.length
    let remaining = 0
    for (const code of codes.values()) {
      if (answers.every((symbol, earlier) => code[earlier] === symbol)) remaining += 1
    }
    return {
      type: STEP.CARD,
      card: {
        round,
        isExtra: false,
        symbolOf: new Map([...codes].map(([number, code]) => [number, code[round]])),
        symbols: SYMBOLS,
      },
      confidence: confidenceFor(remaining),
    }
  }

  let candidates = closestNumbers(codes, answers)
  const sensedSlip = candidates.length > 1
  for (let extra = 0; candidates.length > 1 && extra < MAX_EXTRA_ROUNDS; extra += 1) {
    const symbolOf = extraSymbols(candidates, seed, extra)
    const tapped = answers[ROUNDS + extra]
    if (tapped === undefined) {
      return {
        type: STEP.CARD,
        card: {
          round: ROUNDS + extra,
          isExtra: true,
          symbolOf,
          symbols: SYMBOLS.filter((symbol) => [...symbolOf.values()].includes(symbol)),
        },
        confidence: confidenceFor(candidates.length),
      }
    }
    const kept = candidates.filter((number) => symbolOf.get(number) === tapped)
    if (kept.length) candidates = kept
  }

  return { type: STEP.REVEAL, number: candidates[0], sensedSlip }
}
