/**
 * The style source for every action button (colour-choice tiles take their fills from the
 * palette instead). Visual options are picked by key from frozen variant maps, so buttons
 * stay on-system and class strings are never improvised.
 * Layer: components/ui.
 */
import { cn } from '@/lib/cn.js'

const BASE_CLASSES =
  'inline-flex cursor-pointer items-center justify-center gap-2 font-semibold tracking-[0.12em] uppercase transition duration-200 select-none active:scale-95 focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-ink focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100'

export const BUTTON_VARIANTS = Object.freeze({
  primary:
    'bg-volt text-ink shadow-[0_10px_40px_-12px] shadow-volt/70 hover:-translate-y-0.5 hover:bg-field',
  ghost: 'border border-field/25 text-field hover:border-volt hover:text-volt',
  quiet: 'text-muted underline-offset-4 hover:text-field hover:underline',
})

export const BUTTON_SIZES = Object.freeze({
  sm: 'min-h-11 px-4 text-xs',
  md: 'min-h-12 px-6 text-sm',
  lg: 'min-h-14 px-8 text-base',
})

/**
 * Renders a <button>, or an <a> when `href` is given, with identical styling.
 *
 * @param {Object} props
 * @param {keyof typeof BUTTON_VARIANTS} [props.variant='primary']
 * @param {keyof typeof BUTTON_SIZES} [props.size='md']
 * @param {string} [props.href] Turns the button into a link.
 * @param {string} [props.className] Extra utilities; conflicts resolve in the caller's favour.
 * @param {import('react').ReactNode} props.children
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  className,
  children,
  ...rest
}) {
  const classes = cn(BASE_CLASSES, BUTTON_VARIANTS[variant], BUTTON_SIZES[size], className)

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}
