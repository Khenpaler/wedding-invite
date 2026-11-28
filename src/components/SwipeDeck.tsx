'use client'

import { useEffect, useState } from 'react'

interface SwipeDeckProps {
  photos: string[]
  label: string
  /** Tap on the top card: show that photo full size. */
  onOpen: (index: number) => void
}

/**
 * A pile of photo cards. The top card flies to the back every 3s on its own;
 * tap a photo to see it full size. No dragging, so page scroll never fights the deck.
 */
export default function SwipeDeck({ photos, label, onOpen }: SwipeDeckProps) {
  const count = photos.length
  const [top, setTop] = useState(0)
  const [leaving, setLeaving] = useState(0) // -1 or 1 while the top card flies off

  const throwCard = (dir: number) => {
    if (leaving) return
    setLeaving(dir)
    setTimeout(() => {
      setTop((t) => (t + 1) % count)
      setLeaving(0)
    }, 280)
  }

  // Auto-advance; skipped for reduced-motion users (they still tap to view full size).
  useEffect(() => {
    if (count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => throwCard(1), 3000)
    return () => clearInterval(id)
  })

  const visible = Math.min(3, count)
  // The cards underneath fan out to either side so the pile reads as a pile.
  const fan = ['', 'translateX(9%) translateY(2%) rotate(7deg) scale(0.96)', 'translateX(-9%) translateY(3%) rotate(-7deg) scale(0.92)']

  return (
    <div>
      <div className="relative mx-auto aspect-[4/5] w-[84%]">
        {Array.from({ length: visible }, (_, k) => visible - 1 - k).map((depth) => {
          const i = (top + depth) % count
          const isTop = depth === 0
          const transform = isTop
            ? leaving
              ? `translateX(${leaving * 130}%) rotate(${leaving * 18}deg)`
              : 'none'
            : fan[depth]
          return (
            <button
              key={i}
              type="button"
              tabIndex={isTop ? 0 : -1}
              aria-hidden={!isTop}
              aria-label={`${label} ${i + 1} of ${count}: view full size`}
              onClick={() => isTop && onOpen(i)}
              style={{ transform, zIndex: visible - depth, transition: 'transform 280ms var(--ease-out)' }}
              className={`absolute inset-0 rounded-md bg-white p-2 pb-8 shadow-xl select-none ${isTop ? 'cursor-pointer' : 'pointer-events-none'}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photos[i]} alt="" draggable={false} loading="lazy" decoding="async" className="size-full rounded-sm object-cover" />
            </button>
          )
        })}
      </div>
      <p className="mt-12 text-xs text-ink-muted">
        Tap a photo to see it full size · <span aria-live="polite">{top + 1} / {count}</span>
      </p>
    </div>
  )
}
