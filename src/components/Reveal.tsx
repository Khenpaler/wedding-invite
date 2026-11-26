'use client'

import { createElement, useEffect, useState, type ReactNode } from 'react'

interface RevealProps {
  as?: 'div' | 'section' | 'footer'
  className?: string
  /** Wait this long after entering the screen before fading in. */
  delayMs?: number
  'aria-labelledby'?: string
  children: ReactNode
}

/**
 * Fades its content in, item by item, each time it scrolls into view. Only opacity and a
 * short rise move. It starts to show when its top edge is a little way up the screen (not when
 * a fraction of it is visible), so a section taller than the screen still appears.
 * With reduced motion it is simply there; see .reveal in globals.css.
 */
export default function Reveal({ as = 'div', className = '', delayMs = 0, children, ...rest }: RevealProps) {
  // A callback ref kept in state, so the observer starts once the element exists.
  const [element, setElement] = useState<HTMLElement | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (!element) return

    // No observer (very old browser): show it rather than leave it hidden.
    if (!('IntersectionObserver' in window)) {
      const now = setTimeout(() => setShown(true), 0)
      return () => clearTimeout(now)
    }

    // Hides again once off screen, so the fade replays each visit (and on every tour stop).
    const observer = new IntersectionObserver(
      (entries) => {
        setShown(entries.some((entry) => entry.isIntersecting))
      },
      { threshold: 0, rootMargin: '0px 0px -64px 0px' }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [element])

  return createElement(
    as,
    {
      ref: setElement,
      className: `reveal ${shown ? 'is-shown' : ''} ${className}`,
      style: delayMs ? { transitionDelay: `${delayMs}ms` } : undefined,
      ...rest,
    },
    children
  )
}
