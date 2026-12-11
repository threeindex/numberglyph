/**
 * Page-width content band with a consistent gutter and vertical rhythm, used by the
 * below-the-fold info content.
 * Layer: components/ui.
 */
import { cn } from '@/lib/cn.js'

export const SECTION_SPACING = Object.freeze({
  md: 'py-12 md:py-16',
  lg: 'py-16 md:py-24',
})

/**
 * @param {Object} props
 * @param {string} [props.id] Anchor target.
 * @param {keyof typeof SECTION_SPACING} [props.spacing='lg']
 * @param {string} [props.className] Applied to the outer band (e.g. a border or background).
 * @param {import('react').ReactNode} props.children
 */
export default function Section({ id, spacing = 'lg', className, children, ...rest }) {
  return (
    <section
      id={id}
      className={cn('w-full scroll-mt-4', SECTION_SPACING[spacing], className)}
      {...rest}
    >
      <div className="mx-auto w-full max-w-6xl px-5 md:px-10">{children}</div>
    </section>
  )
}
