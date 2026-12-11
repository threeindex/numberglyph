/**
 * The game state machine as a pure reducer. The state is the phase, the seed and the
 * symbol tapped in each round; which round comes next, and the reveal, are derived by
 * the engine, so undo is "drop the last tap".
 *
 * No timers, storage or randomness live here (new seeds arrive in payloads), so every
 * transition is unit-testable.
 * Layer: hooks (pure part; imported by useGame and by tests).
 */
import { DIRECTION, MAX_EXTRA_ROUNDS, PHASE, ROUNDS, SYMBOL_COUNT } from '@/constants/game.js'

export const ACTION = Object.freeze({
  START: 'START',
  ANSWER: 'ANSWER',
  BACK: 'BACK',
  RESET: 'RESET',
})

const MAX_ANSWERS = ROUNDS + MAX_EXTRA_ROUNDS

function isSymbol(value) {
  return Number.isInteger(value) && value >= 0 && value < SYMBOL_COUNT
}

/**
 * @param {number} seed
 * @returns {object} A fresh game on the intro screen.
 */
export function createInitialState(seed) {
  return Object.freeze({
    phase: PHASE.INTRO,
    seed,
    answers: Object.freeze([]),
    direction: DIRECTION.FORWARD,
  })
}

/**
 * Validates a state restored from storage. Anything malformed (old version, manual edits)
 * is rejected so the app starts a new game instead of crashing mid-render.
 */
export function isGameState(value) {
  if (!value || typeof value !== 'object') return false
  const { phase, seed, answers, direction } = value
  return (
    Object.values(PHASE).includes(phase) &&
    Number.isInteger(seed) &&
    seed >= 0 &&
    Array.isArray(answers) &&
    answers.length <= MAX_ANSWERS &&
    answers.every(isSymbol) &&
    Object.values(DIRECTION).includes(direction)
  )
}

/**
 * @param {object} state
 * @param {{ type: string, payload?: any }} action
 * @returns {object}
 */
export function gameReducer(state, action) {
  const payload = action.payload ?? {}
  switch (action.type) {
    case ACTION.START:
      if (state.phase !== PHASE.INTRO) return state
      return { ...state, phase: PHASE.PLAYING, answers: [], direction: DIRECTION.FORWARD }

    case ACTION.ANSWER:
      if (
        state.phase !== PHASE.PLAYING ||
        !isSymbol(payload.symbol) ||
        state.answers.length >= MAX_ANSWERS
      ) {
        return state
      }
      return { ...state, answers: [...state.answers, payload.symbol], direction: DIRECTION.FORWARD }

    case ACTION.BACK:
      if (state.phase !== PHASE.PLAYING) return state
      return state.answers.length
        ? { ...state, answers: state.answers.slice(0, -1), direction: DIRECTION.BACKWARD }
        : { ...state, phase: PHASE.INTRO, direction: DIRECTION.BACKWARD }

    case ACTION.RESET: {
      const seed = payload.seed
      if (!Number.isInteger(seed) || seed < 0) return state
      return createInitialState(seed)
    }

    default:
      return state
  }
}
