import { photoZoom } from './classes'

interface PhotoSlotProps {
  /** The picture, when the couple has added one. */
  src?: string
  /** What the picture is: its alt text, and the label on a blank frame. */
  label: string
  /** A Tailwind aspect class that keeps the frame the same shape either way. */
  aspect?: string
  /** Where the subject sits, for the crop: a CSS object-position. */
  position?: string
  /** Inside a link: zoom a little on hover. */
  zoom?: boolean
  /** Makes the photo a button, e.g. to show it full size. */
  onOpen?: () => void
  className?: string
}

/**
 * A picture, or the blank frame where one will go. The frame is the same size
 * as the picture would be, so the page does not jump when a photo is added.
 */
export default function PhotoSlot({ src, label, aspect = 'aspect-[4/5]', position, zoom = false, onOpen, className = '' }: PhotoSlotProps) {
  if (src) {
    const Frame = onOpen ? 'button' : 'figure'
    return (
      <Frame
        {...(onOpen && { type: 'button' as const, onClick: onOpen, 'aria-label': `${label}: view full size` })}
        className={`block overflow-hidden rounded-md bg-paper-2 ${onOpen ? 'group w-full cursor-zoom-in' : ''} ${aspect} ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={label}
          loading="lazy"
          decoding="async"
          className={`size-full object-cover ${zoom || onOpen ? photoZoom : ''}`}
          style={position ? { objectPosition: position } : undefined}
        />
      </Frame>
    )
  }

  return (
    <div
      role="img"
      aria-label={`${label}: photo not added yet`}
      className={`flex flex-col items-center justify-center gap-3 rounded-md border border-dashed border-rule bg-paper-2 px-4 text-center text-ink-muted ${aspect} ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="1.5" />
        <circle cx="9" cy="10.5" r="1.75" />
        <path d="m21 16-5-5-8 8" />
      </svg>
      <span className="text-sm">{label}</span>
    </div>
  )
}
