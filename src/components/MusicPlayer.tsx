'use client'

import { useEffect, useRef, useState } from 'react'

/** Fired by the "Open Invitation" tap: the one moment a browser lets music start. */
export const OPEN_EVENT = 'wedding:open'

interface MusicPlayerProps {
  src: string
  /** Show the play/pause button (hidden on the cover, before the tap). */
  visible: boolean
}

/**
 * Background music with a play/pause button fixed to the corner. It starts when the
 * guest taps "Open Invitation" and loops. The guest keeps control: if they pause it, it
 * stays paused for the rest of the visit.
 */
export default function MusicPlayer({ src, visible }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const pausedByGuest = useRef(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const play = async (): Promise<boolean> => {
    try {
      await audioRef.current?.play()
      setIsPlaying(true)
      return true
    } catch {
      // Blocked, or the file is missing: stay silent. The button still works.
      setIsPlaying(false)
      return false
    }
  }

  useEffect(() => {
    let retry: (() => void) | undefined

    const stopRetrying = () => {
      if (retry) window.removeEventListener('pointerdown', retry)
      retry = undefined
    }

    const onTap = async () => {
      if (pausedByGuest.current) return
      if (await play()) return

      // Some browsers refuse the first attempt. Try once more on the guest's next
      // tap anywhere, unless they pause it or it has started by then.
      retry = () => {
        stopRetrying()
        if (!pausedByGuest.current && audioRef.current?.paused) void play()
      }
      window.addEventListener('pointerdown', retry, { once: true })
    }

    window.addEventListener(OPEN_EVENT, onTap)
    return () => {
      window.removeEventListener(OPEN_EVENT, onTap)
      stopRetrying()
    }
  }, [])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      pausedByGuest.current = false
      void play()
    } else {
      audio.pause()
      pausedByGuest.current = true
      setIsPlaying(false)
    }
  }

  return (
    <>
      {/* Fetched up front, so the tap starts it with no wait. */}
      <audio ref={audioRef} src={src} loop preload="auto" />
      {visible && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          className="fixed bottom-4 right-4 z-30 shadow-md grid size-12 place-items-center rounded-full border border-rule bg-paper-2 text-ink transition-colors duration-150 hover:border-ink"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18V6l10-2v12" />
            <circle cx="6.5" cy="18" r="2.5" />
            <circle cx="16.5" cy="16" r="2.5" />
            {!isPlaying && <path d="M3 3l18 18" />}
          </svg>
        </button>
      )}
    </>
  )
}
