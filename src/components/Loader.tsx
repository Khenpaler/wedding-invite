interface LoaderProps {
  initials: string
  /** Everything is ready: fade out, then stop taking taps. */
  done: boolean
}

/**
 * The first screen: the couple's initials inside a ring that draws itself round,
 * until the cover is ready. It is in the page's HTML, so it shows from the first paint.
 */
export default function Loader({ initials, done }: LoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-paper transition-opacity duration-700 ${done ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <svg viewBox="0 0 100 100" className="size-28" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="none" stroke="var(--color-rule)" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="44" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" pathLength="100" className="loader-ring" />
        <text x="50" y="58" textAnchor="middle" fontFamily="var(--font-great-vibes), cursive" fontSize="26" fill="var(--color-accent)">
          {initials}
        </text>
      </svg>
      <p className="loader-text font-display text-sm uppercase tracking-[0.3em] text-ink-muted">Loading invitation</p>
    </div>
  )
}
