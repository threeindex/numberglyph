/**
 * Below-the-fold content: how Numberglyph reads minds, the lanes people can help in, and
 * repo links. The game stays in character; this section is where the method is open.
 * Layer: features/info.
 */
import { INFO_COPY } from '@/constants/copy.js'
import { PALETTE } from '@/constants/palette.js'
import { INFO_SECTION_ID, LINKS } from '@/constants/ui.js'
import { Badge, Button, Card, Section, ShapeMark } from '@/components/ui/index.js'
import { cn } from '@/lib/cn.js'

function Invitation() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div className="flex flex-col gap-4">
        <Badge tone="volt" shape="chip" className="self-start">
          {INFO_COPY.EYEBROW}
        </Badge>
        <h2 className="font-display text-3xl leading-tight font-extrabold text-balance text-field md:text-5xl">
          {INFO_COPY.TITLE}
        </h2>
        <p className="max-w-md text-lg text-pretty text-muted">{INFO_COPY.BODY}</p>
      </div>
      <ol aria-label={INFO_COPY.METHOD_LABEL} className="flex flex-col gap-3">
        {INFO_COPY.METHOD.map((step, index) => {
          const color = PALETTE[index % PALETTE.length]
          return (
            <li key={step.title}>
              <Card surface="raised" padding="md" className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-10 shrink-0 items-center justify-center rounded-xl',
                    color.fillClass,
                  )}
                >
                  <ShapeMark shape={color.shape} className="size-4 text-ink/70" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="flex items-baseline gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.22em] text-muted tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-lg font-bold text-field">{step.title}</span>
                  </span>
                  <span className="text-pretty text-muted">{step.body}</span>
                </span>
              </Card>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function ContributionLanes() {
  return (
    <div className="flex flex-col gap-5">
      <Badge>{INFO_COPY.LANES_EYEBROW}</Badge>
      <ul className="grid grid-cols-1 border-t border-l border-field/10 sm:grid-cols-2 lg:grid-cols-3">
        {INFO_COPY.LANES.map((lane, index) => {
          const color = PALETTE[index % PALETTE.length]
          return (
            <li
              key={lane}
              className="group flex min-h-20 items-end justify-between gap-4 border-r border-b border-field/10 p-5 transition hover:bg-field/5"
            >
              <span className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold tracking-[0.22em] text-muted tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-medium text-field transition group-hover:text-volt">
                  {lane}
                </span>
              </span>
              <ShapeMark
                shape={color.shape}
                className={cn(
                  'size-4 opacity-40 transition group-hover:opacity-100',
                  color.textClass,
                )}
              />
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function CallToContribute() {
  return (
    <Card surface="raised" className="isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 -z-10 size-80 rounded-full bg-coral/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-40 -z-10 size-96 rounded-full bg-violet/15 blur-3xl"
      />
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="flex max-w-xl flex-col gap-4">
          <Badge tone="coral" shape="chip" className="self-start">
            {INFO_COPY.CONTRIBUTE_EYEBROW}
          </Badge>
          <h3 className="font-display text-2xl leading-tight font-bold text-balance text-field md:text-4xl">
            {INFO_COPY.CONTRIBUTE_TITLE}
          </h3>
          <p className="text-pretty text-muted">{INFO_COPY.CONTRIBUTE_BODY}</p>
          <code className="self-start rounded-lg border border-field/10 bg-ink/60 px-3 py-1.5 font-mono text-sm text-volt">
            {INFO_COPY.CONTRIBUTE_FILE}
          </code>
        </div>
        <div className="flex flex-col gap-6 lg:items-end">
          <div aria-hidden="true" className="flex gap-2">
            {PALETTE.map((color, index) => (
              <span
                key={color.key}
                className={cn(
                  'flex size-11 items-center justify-center rounded-xl shadow-lg shadow-black/30',
                  color.fillClass,
                  index % 2 === 0 ? '-rotate-6' : 'rotate-6',
                )}
              >
                <ShapeMark shape={color.shape} className="size-4 text-ink/70" />
              </span>
            ))}
          </div>
          <div className="grid w-full grid-cols-1 gap-3 sm:w-auto sm:grid-cols-2">
            <Button
              href={LINKS.ISSUES}
              className="w-full whitespace-nowrap"
              target="_blank"
              rel="noreferrer"
            >
              {INFO_COPY.ISSUES} <span aria-hidden="true">↗</span>
            </Button>
            <Button
              href={LINKS.REPOSITORY}
              variant="ghost"
              className="w-full whitespace-nowrap"
              target="_blank"
              rel="noreferrer"
            >
              {INFO_COPY.REPOSITORY} <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default function InfoSection() {
  return (
    <Section id={INFO_SECTION_ID} className="border-t border-field/10 bg-ink-soft">
      <div className="flex flex-col gap-12 md:gap-16">
        <Invitation />
        <ContributionLanes />
        <CallToContribute />
      </div>
    </Section>
  )
}
