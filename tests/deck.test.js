import { describe, expect, it } from 'vitest'
import { RANGE, ROUNDS, STEP, SYMBOL_COUNT } from '../src/constants/game.js'
import { NUMBERS, codesFor, nextStep } from '../src/engine/deck.js'

const SEEDS = Array.from({ length: 40 }, (_, index) => index * 7919 + 1)

/**
 * Plays a whole game for `number`. `misTap` = { round, symbol } replaces one main-round
 * tap; extra rounds are always answered honestly.
 */
function play(seed, number, misTap = null) {
  const answers = []
  for (let turn = 0; turn < 10; turn += 1) {
    const step = nextStep(seed, answers)
    if (step.type === STEP.REVEAL) return { ...step, taps: answers.length }
    const { card } = step
    let symbol = card.symbolOf.get(number)
    if (misTap && card.round === misTap.round) symbol = misTap.symbol
    if (symbol === undefined) symbol = card.symbols[0]
    answers.push(symbol)
  }
  throw new Error('game did not finish')
}

describe('symbol deck', () => {
  it('gives every number its own trio, and each symbol to exactly 20 numbers per round', () => {
    for (const seed of SEEDS.slice(0, 10)) {
      const codes = codesFor(seed)
      expect(new Set([...codes.values()].map((code) => code.join())).size).toBe(NUMBERS.length)
      for (let round = 0; round < ROUNDS; round += 1) {
        const counts = Array(SYMBOL_COUNT).fill(0)
        for (const code of codes.values()) counts[code[round]] += 1
        expect(counts).toEqual(Array(SYMBOL_COUNT).fill(NUMBERS.length / SYMBOL_COUNT))
      }
    }
  })

  it('reads an honest player in exactly three taps, every number, every time', () => {
    for (const seed of SEEDS) {
      for (const number of NUMBERS) {
        const result = play(seed, number)
        expect(result).toEqual({ type: STEP.REVEAL, number, sensedSlip: false, taps: ROUNDS })
      }
    }
  })

  it('recovers from a mis-tap that it senses, in at most two extra looks', () => {
    let sensed = 0
    for (const seed of SEEDS.slice(0, 10)) {
      for (const number of NUMBERS) {
        const code = codesFor(seed).get(number)
        for (let round = 0; round < ROUNDS; round += 1) {
          for (let symbol = 0; symbol < SYMBOL_COUNT; symbol += 1) {
            if (symbol === code[round]) continue
            const result = play(seed, number, { round, symbol })
            if (!result.sensedSlip) continue
            sensed += 1
            expect(result.number).toBe(number)
            expect(result.taps).toBeLessThanOrEqual(ROUNDS + 2)
          }
        }
      }
    }
    // A mis-tap is sensed when it lands on one of the 25 unused trios: about a quarter of them.
    expect(sensed).toBeGreaterThan(0)
  })

  it('reshuffles the symbols every game', () => {
    const first = nextStep(SEEDS[0], []).card.symbolOf
    const second = nextStep(SEEDS[1], []).card.symbolOf
    expect([...first.values()]).not.toEqual([...second.values()])
  })

  it('is deterministic for a seed, so a refresh resumes the same grid', () => {
    expect(nextStep(SEEDS[2], [1, 3])).toEqual(nextStep(SEEDS[2], [1, 3]))
  })

  it('always ends with a number in range, whatever is tapped', () => {
    for (const seed of SEEDS.slice(0, 5)) {
      for (let symbol = 0; symbol < SYMBOL_COUNT; symbol += 1) {
        const answers = []
        let step = nextStep(seed, answers)
        while (step.type === STEP.CARD) {
          answers.push(step.card.symbols.includes(symbol) ? symbol : step.card.symbols[0])
          step = nextStep(seed, answers)
        }
        expect(step.number).toBeGreaterThanOrEqual(RANGE.MIN)
        expect(step.number).toBeLessThanOrEqual(RANGE.MAX)
      }
    }
  })
})
