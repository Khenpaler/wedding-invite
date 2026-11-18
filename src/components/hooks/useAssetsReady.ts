'use client'

import { useEffect, useState } from 'react'

// Never keep a guest on the loading screen longer than this, even on a slow line.
const MAX_WAIT_MS = 6000

/**
 * True once the fonts, the cover picture and the opening video are ready, so the
 * cover appears whole instead of popping in piece by piece.
 */
export const useAssetsReady = (image: string, video: string): boolean => {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let done = false
    const finish = () => {
      if (!done) setReady(true)
      done = true
    }

    const waits: Promise<unknown>[] = [document.fonts.ready]
    if (image) {
      const img = new Image()
      img.src = image
      waits.push(img.decode().catch(() => undefined))
    }
    if (video) {
      waits.push(
        new Promise((resolve) => {
          const v = document.createElement('video')
          v.preload = 'auto'
          v.muted = true
          v.oncanplaythrough = v.onerror = resolve
          v.src = video
        })
      )
    }

    void Promise.all(waits).then(finish)
    const timer = window.setTimeout(finish, MAX_WAIT_MS)
    return () => {
      done = true
      window.clearTimeout(timer)
    }
  }, [image, video])

  return ready
}
