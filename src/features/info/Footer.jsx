/**
 * Page footer bar.
 * Layer: features/info.
 */
import { FOOTER_COPY } from '@/constants/copy.js'

export default function Footer() {
  return (
    <footer className="border-t border-field/10 bg-ink">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-5 text-[11px] font-semibold tracking-[0.22em] text-muted uppercase md:px-10">
        <span>{FOOTER_COPY.LEFT}</span>
        <span>{FOOTER_COPY.RIGHT}</span>
      </div>
    </footer>
  )
}
