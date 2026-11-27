'use client'

import { useEffect, useRef, useState } from 'react'

/** Fired by the "Open Invitation" tap: the one moment a browser lets music start. */
export const OPEN_EVENT = 'wedding:open'
/** Fired when the opening (video or envelope) is over and the invitation shows. */
export const INTRO_DONE_EVENT = 'wedding:intro-done'

/** Volume while the guest reads the invitation, after the opening plays at full volume. */
const READING_VOLUME = 0.35
const LOWER_OVER_S = 1.5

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
  // Volume goes through Web Audio: iPhones ignore an <audio> element's own volume.
  const gainRef = useRef<GainNode | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const play = async (): Promise<boolean> => {
    try {
      // Both at once: waiting for resume() before play() made the music start late.
      const resumed = (gainRef.current?.context as AudioContext | undefined)?.resume()
      await audioRef.current?.play()
      await resumed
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
      // Set up inside the tap, the one moment a browser lets audio start. Once only: an
      // element can be routed into Web Audio a single time.
      const audio = audioRef.current
      if (audio && !gainRef.current && 'AudioContext' in window) {
        try {
          const ctx = new AudioContext()
          const gain = ctx.createGain()
          ctx.createMediaElementSource(audio).connect(gain).connect(ctx.destination)
          gainRef.current = gain
        } catch {
          // No Web Audio: play as is; lowering falls back to audio.volume.
        }
      }
      if (await play()) return

      // Some browsers refuse the first attempt. Try once more on the guest's next
      // tap anywhere, unless they pause it or it has started by then.
      retry = () => {
        stopRetrying()
        if (!pausedByGuest.current && audioRef.current?.paused) void play()
      }
      window.addEventListener('pointerdown', retry, { once: true })
    }

    const lower = () => {
      const gain = gainRef.current
      if (!gain) {
        if (audioRef.current) audioRef.current.volume = READING_VOLUME
        return
      }
      const now = gain.context.currentTime
      gain.gain.cancelScheduledValues(now)
      gain.gain.setValueAtTime(gain.gain.value, now)
      gain.gain.linearRampToValueAtTime(READING_VOLUME, now + LOWER_OVER_S)
    }

    window.addEventListener(OPEN_EVENT, onTap)
    window.addEventListener(INTRO_DONE_EVENT, lower)
    return () => {
      window.removeEventListener(OPEN_EVENT, onTap)
      window.removeEventListener(INTRO_DONE_EVENT, lower)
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
          className="fixed bottom-20 right-4 z-30 shadow-md grid size-12 place-items-center rounded-full border border-rule bg-paper-2 text-ink transition-colors duration-150 hover:border-ink"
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
