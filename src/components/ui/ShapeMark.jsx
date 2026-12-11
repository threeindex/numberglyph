/**
 * The shape paired with each game colour, drawn in currentColor so it inherits text colour.
 * Shapes make the game playable without relying on colour perception alone.
 * Layer: components/ui.
 */
import { SHAPE } from '@/constants/palette.js'
import { cn } from '@/lib/cn.js'

/** Geometry on a 16x16 viewBox; each shape has roughly equal visual weight. */
const SHAPE_PATHS = Object.freeze({
  [SHAPE.CIRCLE]: <circle cx="8" cy="8" r="6" />,
  [SHAPE.TRIANGLE]: <path d="M8 1.5 15 14.5H1z" />,
  [SHAPE.SQUARE]: <rect x="2.5" y="2.5" width="11" height="11" />,
  [SHAPE.DIAMOND]: <path d="M8 1 15 8 8 15 1 8z" />,
  [SHAPE.HEXAGON]: <path d="M4.5 2h7L15 8l-3.5 6h-7L1 8z" />,
})

/**
 * Decorative by default (aria-hidden); the accessible name comes from surrounding text.
 *
 * @param {Object} props
 * @param {string} props.shape One of SHAPE.
 * @param {string} [props.className] Size and colour utilities, e.g. 'size-4 text-ink'.
 */
export default function ShapeMark({ shape, className }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={cn('size-3 shrink-0', className)}
    >
      {SHAPE_PATHS[shape]}
    </svg>
  )
}
