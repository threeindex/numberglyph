/**
 * Raised surface used for game panels and info tiles.
 * Layer: components/ui.
 */
import { cn } from '@/lib/cn.js'

const BASE_CLASSES = 'relative rounded-3xl border'

export const CARD_SURFACES = Object.freeze({
  stage: 'border-field/10 bg-ink-soft/80 shadow-2xl shadow-black/40 backdrop-blur-md',
  raised: 'border-field/10 bg-ink-raised',
  outline: 'border-field/15 bg-transparent',
})

export const CARD_PADDINGS = Object.freeze({
  none: '',
  md: 'p-5 md:p-6',
  lg: 'p-6 md:p-10',
})

/**
 * @param {Object} props
 * @param {keyof typeof CARD_SURFACES} [props.surface='stage']
 * @param {keyof typeof CARD_PADDINGS} [props.padding='lg']
 * @param {'div' | 'section' | 'article' | 'li'} [props.as='div']
 * @param {string} [props.className]
 * @param {import('react').ReactNode} props.children
 */
export default function Card({
  surface = 'stage',
  padding = 'lg',
  as: Tag = 'div',
  className,
  children,
  ...rest
}) {
  return (
    <Tag
      className={cn(BASE_CLASSES, CARD_SURFACES[surface], CARD_PADDINGS[padding], className)}
      {...rest}
    >
      {children}
    </Tag>
  )
}
