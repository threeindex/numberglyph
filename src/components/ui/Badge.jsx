/**
 * Small uppercase label used for eyebrows, step
 * counters and hotkey hints.
 * Layer: components/ui.
 */
import { cn } from '@/lib/cn.js'

const BASE_CLASSES =
  'inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] uppercase'

export const BADGE_TONES = Object.freeze({
  muted: 'text-muted',
  volt: 'text-volt',
  coral: 'text-coral',
  ink: 'text-ink/70',
})

export const BADGE_SHAPES = Object.freeze({
  plain: '',
  chip: 'rounded-full border border-current/30 px-2.5 py-1',
})

/**
 * @param {Object} props
 * @param {keyof typeof BADGE_TONES} [props.tone='muted']
 * @param {keyof typeof BADGE_SHAPES} [props.shape='plain']
 * @param {'span' | 'p'} [props.as='span']
 * @param {string} [props.className]
 * @param {import('react').ReactNode} props.children
 */
export default function Badge({
  tone = 'muted',
  shape = 'plain',
  as: Tag = 'span',
  className,
  children,
  ...rest
}) {
  return (
    <Tag className={cn(BASE_CLASSES, BADGE_TONES[tone], BADGE_SHAPES[shape], className)} {...rest}>
      {children}
    </Tag>
  )
}
