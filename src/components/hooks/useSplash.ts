'use client'

import { useEffect, useRef, useState } from 'react'
import { INTRO_DONE_EVENT, OPEN_EVENT } from '../MusicPlayer'
import { playPaperSound } from '../paper-sound'

type Stage = 'closed' | 'opening' | 'playing' | 'fading' | 'gone'

// The cover dissolves slowly into the invitation after the opening.
const FADE_MS = 2500
// If the opening video stalls, do not keep the guest waiting longer than this.
const VIDEO_MAX_MS = 15000
const VIDEO_START_MS = 4000

/**
 * The cover's steps: closed, then the opening video plays or the drawn envelope opens
 * (`openingMs`, 0 for none), then it fades out and is gone.
 * `onOpen` runs on the tap, so the invitation is ready underneath before the cover leaves.
 */
export const useSplash = (hasVideo: boolean, openingMs: number, sound: string, onOpen: () => void) => {
  const [stage, setStage] = useState<Stage>('closed')
  const videoRef = useRef<HTMLVideoElement>(null)
  const timers = useRef<number[]>([])
  // The video failed to load before the tap: open without it. (An error before hydration
  // is missed by onError, hence also video.error below.)
  const videoBroken = useRef(false)
  const announcedDone = useRef(false)

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const fade = () => {
    // The music player lowers the volume now. Once: the video's end and the safety timer can both call fade().
    if (!announcedDone.current) {
      announcedDone.current = true
      window.dispatchEvent(new Event(INTRO_DONE_EVENT))
    }
    setStage((now) => (now === 'fading' || now === 'gone' ? now : 'fading'))
    timers.current.push(window.setTimeout(() => setStage('gone'), FADE_MS))
  }

  const open = () => {
    if (stage !== 'closed') return
    // The tap is the one moment a browser lets music start; the player listens for this.
    window.dispatchEvent(new Event(OPEN_EVENT))
    onOpen()

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const video = videoRef.current
    if (reduce) {
      fade()
      return
    }

    if (!hasVideo || !video || video.error || videoBroken.current) {
      if (!openingMs) {
        fade()
        return
      }
      setStage('opening')
      if (sound === 'none') {
        // No opening sound.
      } else if (sound) new Audio(sound).play().catch(playPaperSound)
      else playPaperSound()
      timers.current.push(window.setTimeout(fade, openingMs))
      return
    }

    setStage('playing')
    video.play().catch(fade)
    // Never started (missing or stalled file): go on without it.
    timers.current.push(window.setTimeout(() => video.currentTime === 0 && fade(), VIDEO_START_MS))
    timers.current.push(window.setTimeout(fade, VIDEO_MAX_MS))
  }

  const onVideoError = () => {
    if (stage === 'closed') videoBroken.current = true
    else fade()
  }

  return { stage, videoRef, open, fade, onVideoError, fadeMs: FADE_MS }
}
