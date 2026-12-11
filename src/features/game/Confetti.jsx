/**
 * Pure-Tailwind confetti burst for the reveal. Hidden entirely under reduced motion.
 * Layer: features/game.
 */
import { useState } from 'react'
import { PALETTE } from '@/constants/palette.js'
import { CONFETTI } from '@/constants/ui.js'
import { cn } from '@/lib/cn.js'

const PIECE_SHAPES = Object.freeze([
  'h-3 w-1.5 rounded-sm',
  'size-2 rounded-full',
  'size-2.5 rotate-45',
])

/**
 * Randomizes each piece once. Positions and timings are genuinely per-piece data,
 * which is the one case where inline style is the right tool over a utility class.
 *
 * @returns {Array<{ id: number, colorClass: string, shapeClass: string, style: Object }>}
 */
function createPieces() {
  return Array.from({ length: CONFETTI.PIECE_COUNT }, (_, id) => {
    const durationMs =
      CONFETTI.MIN_DURATION_MS +
      Math.random() * (CONFETTI.MAX_DURATION_MS - CONFETTI.MIN_DURATION_MS)
    return {
      id,
      colorClass: PALETTE[id % PALETTE.length].fillClass,
      shapeClass: PIECE_SHAPES[id % PIECE_SHAPES.length],
      style: {
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * CONFETTI.MAX_DELAY_MS}ms`,
        animationDuration: `${durationMs}ms`,
      },
    }
  })
}

export default function Confetti() {
  // Lazy state initializer: pieces are randomized once per mount, not on every render.
  const [pieces] = useState(createPieces)

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
    >
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className={cn(
            'absolute top-0 block animate-confetti-fall',
            piece.colorClass,
            piece.shapeClass,
          )}
          style={piece.style}
        />
      ))}
    </div>
  )
}
