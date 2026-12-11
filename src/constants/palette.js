/**
 * The five theme colours, each paired with a shape so colour-blind players can tell them
 * apart. Tiles take their colours from their realm; these decorate confetti and the info section.
 * Tailwind class strings are written out in full because Tailwind only generates
 * utilities it can find verbatim in source; building them dynamically would drop them.
 * Layer: constants.
 */

export const COLOR_KEY = Object.freeze({
  TEAL: 'TEAL',
  CORAL: 'CORAL',
  VOLT: 'VOLT',
  VIOLET: 'VIOLET',
  SKY: 'SKY',
})

export const SHAPE = Object.freeze({
  CIRCLE: 'CIRCLE',
  TRIANGLE: 'TRIANGLE',
  SQUARE: 'SQUARE',
  DIAMOND: 'DIAMOND',
  HEXAGON: 'HEXAGON',
})

/**
 * Ink text on every fill clears WCAG AA (>= 4.5:1).
 * @type {ReadonlyArray<import('@/types.js').PaletteColor>}
 */
export const PALETTE = Object.freeze([
  Object.freeze({
    key: COLOR_KEY.TEAL,
    label: 'Teal',
    shape: SHAPE.CIRCLE,
    fillClass: 'bg-teal text-ink',
    ringClass: 'ring-teal',
    textClass: 'text-teal',
    borderClass: 'border-teal',
  }),
  Object.freeze({
    key: COLOR_KEY.CORAL,
    label: 'Coral',
    shape: SHAPE.TRIANGLE,
    fillClass: 'bg-coral text-ink',
    ringClass: 'ring-coral',
    textClass: 'text-coral',
    borderClass: 'border-coral',
  }),
  Object.freeze({
    key: COLOR_KEY.VOLT,
    label: 'Volt',
    shape: SHAPE.SQUARE,
    fillClass: 'bg-volt text-ink',
    ringClass: 'ring-volt',
    textClass: 'text-volt',
    borderClass: 'border-volt',
  }),
  Object.freeze({
    key: COLOR_KEY.VIOLET,
    label: 'Violet',
    shape: SHAPE.DIAMOND,
    fillClass: 'bg-violet text-ink',
    ringClass: 'ring-violet',
    textClass: 'text-violet',
    borderClass: 'border-violet',
  }),
  Object.freeze({
    key: COLOR_KEY.SKY,
    label: 'Sky',
    shape: SHAPE.HEXAGON,
    fillClass: 'bg-sky text-ink',
    ringClass: 'ring-sky',
    textClass: 'text-sky',
    borderClass: 'border-sky',
  }),
])

/** O(1) lookup from a colour key to its palette entry. */
export const PALETTE_BY_KEY = Object.freeze(
  Object.fromEntries(PALETTE.map((color) => [color.key, color])),
)
