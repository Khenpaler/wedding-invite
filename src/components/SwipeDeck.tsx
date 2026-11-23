'use client'

import { useRef, useState } from 'react'

interface SwipeDeckProps {
  photos: string[]
  label: string
  /** Tap on the top card: show that photo full size. */
  onOpen: (index: number) => void
}

const FLICK = 80 // px of drag that throws the card to the back

/**
 * A pile of photo cards. Drag the top one sideways to send it to the back of the pile;
 * tap it to see it full size. The buttons do the same for keyboard and mouse users.
 */
export default function SwipeDeck({ photos, label, onOpen }: SwipeDeckProps) {
  const count = photos.length
  const [top, setTop] = useState(0)
  const [dx, setDx] = useState(0)
  const [leaving, setLeaving] = useState(0) // -1 or 1 while the top card flies off
  const [dragging, setDragging] = useState(false)
  const startX = useRef<number | null>(null)
  const moved = useRef(false)

  const throwCard = (dir: number) => {
    if (leaving) return
    setLeaving(dir)
    setTimeout(() => {
      setTop((t) => (t + 1) % count)
      setLeaving(0)
      setDx(0)
    }, 280)
  }

  const visible = Math.min(3, count)
  // The cards underneath fan out to either side so the pile reads as a pile.
  const fan = ['', 'translateX(9%) translateY(2%) rotate(7deg) scale(0.96)', 'translateX(-9%) translateY(3%) rotate(-7deg) scale(0.92)']

  return (
    <div>
      <div className="relative mx-auto aspect-[4/5] w-[70%]">
        {Array.from({ length: visible }, (_, k) => visible - 1 - k).map((depth) => {
          const i = (top + depth) % count
          const isTop = depth === 0
          const following = isTop && dragging
          const transform = isTop
            ? leaving
              ? `translateX(${leaving * 130}%) rotate(${leaving * 18}deg)`
              : `translateX(${dx}px) rotate(${dx / 14}deg)`
            : fan[depth]
          return (
            <button
              key={i}
              type="button"
              tabIndex={isTop ? 0 : -1}
              aria-hidden={!isTop}
              aria-label={`${label} ${i + 1} of ${count}: view full size`}
              onPointerDown={(e) => {
                if (!isTop) return
                startX.current = e.clientX
                moved.current = false
                setDragging(true)
                e.currentTarget.setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => {
                if (startX.current === null) return
                const d = e.clientX - startX.current
                if (Math.abs(d) > 6) moved.current = true
                setDx(d)
              }}
              onPointerUp={() => {
                if (startX.current === null) return
                startX.current = null
                setDragging(false)
                if (Math.abs(dx) > FLICK) throwCard(Math.sign(dx))
                else setDx(0)
              }}
              onPointerCancel={() => {
                startX.current = null
                setDragging(false)
                setDx(0)
              }}
              onClick={() => isTop && !moved.current && onOpen(i)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') throwCard(e.key === 'ArrowRight' ? 1 : -1)
              }}
              style={{ transform, zIndex: visible - depth, transition: following ? 'none' : 'transform 280ms var(--ease-out)' }}
              className={`absolute inset-0 touch-pan-y rounded-md bg-white p-2 pb-8 shadow-xl select-none ${isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photos[i]} alt="" draggable={false} loading="lazy" decoding="async" className="size-full rounded-sm object-cover" />
            </button>
          )
        })}
      </div>
      <p className="mt-12 flex items-center justify-center gap-2 text-sm text-accent">
        Swipe right to reveal the next photo
        <span className="swipe-hint" aria-hidden="true">
          →
        </span>
      </p>
      <p className="mt-1 text-xs text-ink-muted">
        Tap a photo to see it full size · <span aria-live="polite">{top + 1} / {count}</span>
      </p>
    </div>
  )
}
