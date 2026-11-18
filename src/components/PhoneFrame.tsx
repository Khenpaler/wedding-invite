import type { ReactNode } from 'react'

interface PhoneFrameProps {
  caption: string
  children: ReactNode
}

/**
 * On a phone the invitation fills the screen and the page scrolls. On a screen at least 768px wide and 640px tall it
 * sits in a drawn phone, and scrolls inside it.
 *
 * The screen's `transform` matters: it makes the screen the containing block for
 * `position: fixed`, so the cover and the music button stay inside the phone on a
 * desktop instead of covering the browser window.
 */
export default function PhoneFrame({ caption, children }: PhoneFrameProps) {
  return (
    <main className="frame:flex frame:min-h-dvh frame:flex-col frame:items-center frame:justify-center frame:gap-6 frame:py-8">
      <div className="frame:relative frame:rounded-[3.25rem] frame:bg-bezel frame:p-3 frame:shadow-[0_30px_80px_-20px_rgb(54_34_23/0.45)]">
        <div className="relative frame:h-[var(--screen-h)] frame:w-[calc(var(--screen-h)*393/852)] frame:transform-[translateZ(0)] frame:overflow-hidden frame:rounded-[2.5rem] frame:bg-paper">
          <div aria-hidden="true" className="absolute left-1/2 top-3 z-[60] hidden h-7 w-26 -translate-x-1/2 rounded-full bg-bezel frame:block" />
          <div className="frame:h-full frame:overflow-y-auto frame:overscroll-contain frame:[scrollbar-width:none]">{children}</div>
        </div>
      </div>
      <p className="hidden text-xs uppercase tracking-[0.2em] text-ink-muted frame:block">{caption}</p>
    </main>
  )
}
