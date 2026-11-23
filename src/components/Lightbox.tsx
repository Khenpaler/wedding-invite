'use client'

import { useEffect, useRef } from 'react'

interface LightboxProps {
  photos: string[]
  /** The photo shown, or null when closed. */
  index: number | null
  onChange: (index: number | null) => void
  /** What the photos are, for alt text. */
  label: string
}

/**
 * A photo at full size over everything. Swipe, the arrows or the arrow keys move
 * between photos; Esc, the X or a tap outside the photo closes it.
 */
export default function Lightbox({ photos, index, onChange, label }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const startX = useRef<number | null>(null)
  const count = photos.length

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (index !== null && !dialog.open) dialog.showModal()
    if (index === null && dialog.open) dialog.close()
  }, [index])

  const go = (step: number) => index !== null && onChange((index + step + count) % count)
  const arrow = 'absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-paper/15 text-2xl backdrop-blur-sm transition-colors hover:bg-paper/30'

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-ink/95 p-0 text-paper backdrop:bg-transparent"
    >
      {index !== null && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={photos[index]}
            src={photos[index]}
            alt={`${label}, ${index + 1} of ${count}`}
            draggable={false}
            onPointerDown={(e) => (startX.current = e.clientX)}
            onPointerUp={(e) => {
              const dx = startX.current === null ? 0 : e.clientX - startX.current
              startX.current = null
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
            }}
            className="absolute inset-0 m-auto max-h-[85dvh] max-w-[94vw] touch-none rounded-sm object-contain shadow-2xl select-none"
          />
          <button type="button" onClick={() => onChange(null)} aria-label="Close" className={`${arrow} right-4 top-4 translate-y-0 text-xl`}>
            ✕
          </button>
          {count > 1 && (
            <>
              <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`${arrow} left-3`}>
                ‹
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`${arrow} right-3`}>
                ›
              </button>
              <p className="absolute inset-x-0 bottom-5 text-center text-xs tracking-[0.3em]">
                {index + 1} / {count}
              </p>
            </>
          )}
        </>
      )}
    </dialog>
  )
}
