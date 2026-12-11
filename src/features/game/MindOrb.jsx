/**
 * The mind orb: spinning rings around a core that fills and brightens as Numberglyph grows
 * surer. It shows how sure, never of whom.
 * Layer: features/game.
 */
import { ORB_COPY, ORB_MOODS } from '@/constants/copy.js'
import { cn } from '@/lib/cn.js'

const ORBIT_RINGS = Object.freeze([
  'inset-0 border-t-teal motion-safe:animate-orbit',
  'inset-3 border-r-coral motion-safe:animate-orbit-reverse',
  'inset-6 border-b-violet motion-safe:animate-orbit',
  'inset-9 border-l-sky motion-safe:animate-orbit-reverse',
])

const SIZE_CLASSES = Object.freeze({
  md: 'size-32 md:size-40',
  lg: 'size-44 md:size-56',
})

function orbMood(confidence) {
  return ORB_MOODS.reduce((mood, candidate) => (confidence >= candidate.from ? candidate : mood))
    .text
}

/**
 * @param {Object} props
 * @param {number} props.confidence 0–1.
 * @param {keyof typeof SIZE_CLASSES} [props.size='md']
 * @param {boolean} [props.showMood=true]
 * @param {string} [props.className]
 */
export default function MindOrb({ confidence, size = 'md', showMood = true, className }) {
  const percent = Math.round(confidence * 100)
  // The core scale and the conic fill are continuous values, so they are inline styles.
  const coreStyle = {
    transform: `scale(${0.45 + confidence * 0.55})`,
    opacity: 0.35 + confidence * 0.65,
  }
  const fillStyle = {
    background: `conic-gradient(var(--color-volt) ${percent * 3.6}deg, transparent 0deg)`,
  }

  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <div
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={ORB_COPY.ariaLabel(percent)}
        className={cn('relative', SIZE_CLASSES[size])}
      >
        <span
          aria-hidden="true"
          className="absolute -inset-1.5 rounded-full opacity-60 transition-[background] duration-700 [mask:radial-gradient(circle,transparent_64%,black_65%)]"
          style={fillStyle}
        />
        {ORBIT_RINGS.map((ringClasses) => (
          <span
            key={ringClasses}
            aria-hidden="true"
            className={cn('absolute rounded-full border-2 border-transparent', ringClasses)}
          />
        ))}
        <span
          aria-hidden="true"
          className="absolute inset-12 rounded-full bg-[radial-gradient(circle,var(--color-volt),var(--color-violet)_55%,transparent_75%)] blur-[2px] transition duration-700 motion-safe:animate-breathe md:inset-14"
          style={coreStyle}
        />
      </div>
      {showMood && (
        <p aria-hidden="true" className="text-sm font-medium text-muted italic">
          {orbMood(confidence)}
        </p>
      )}
    </div>
  )
}
