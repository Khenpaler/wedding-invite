'use client'

import { useEffect, useState } from 'react'

export interface Countdown {
  days: number
  hours: number
  minutes: number
  seconds: number
}

/**
 * Time left until `targetIso`, ticking each second. Null on the server and on the
 * first client render, so the page does not hydrate with a clock that differs.
 */
export const useCountdown = (targetIso: string): Countdown | null => {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => setNow(Date.now())
    const first = setTimeout(tick, 0)
    const id = setInterval(tick, 1000)
    return () => {
      clearTimeout(first)
      clearInterval(id)
    }
  }, [])

  if (now === null) return null

  const left = Math.max(0, Math.floor((new Date(targetIso).getTime() - now) / 1000))
  return {
    days: Math.floor(left / 86400),
    hours: Math.floor((left % 86400) / 3600),
    minutes: Math.floor((left % 3600) / 60),
    seconds: left % 60,
  }
}
