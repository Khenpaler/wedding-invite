'use client'

import { useSplash } from './hooks/useSplash'

interface SplashProps {
  image: string
  video: string
  buttonLabel: string
  sound: string
  initials: string
  names: string
  date: string
  onOpen: () => void
}

/** The cover: a full-screen picture with "Open Invitation". It fills the phone frame on a desktop. */
// Seal breaks, flap lifts, letter rises: see the .env-* rules in globals.css.
const ENVELOPE_OPENING_MS = 2400

export default function Splash({ image, video, buttonLabel, sound, initials, names, date, onOpen }: SplashProps) {
  // A cover picture without a video just fades; only the drawn envelope can open.
  const { stage, videoRef, open, fade, onVideoError, fadeMs } = useSplash(Boolean(video), image ? 0 : ENVELOPE_OPENING_MS, sound, onOpen)

  if (stage === 'gone') return null

  return (
    <div
      className="fixed inset-0 z-40 overflow-hidden bg-paper-2 transition-opacity"
      style={{ opacity: stage === 'fading' ? 0 : 1, transitionDuration: `${fadeMs}ms` }}
    >
      {video && (
        <video
          ref={videoRef}
          src={video}
          poster={image || undefined}
          muted
          playsInline
          preload="auto"
          onEnded={fade}
          onError={onVideoError}
          // Always shown, under the cover: it is already playing while the cover fades away.
          className="absolute inset-0 size-full object-cover"
        />
      )}

      {/* Above the video: on the tap it fades out while the video starts underneath. */}
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          className="absolute inset-0 size-full object-cover transition-opacity duration-1000 ease-out"
          style={{ opacity: video && stage !== 'closed' ? 0 : 1 }}
        />
      ) : (
        <DrawnEnvelope initials={initials} names={names} date={date} opening={stage !== 'closed'} />
      )}

      {stage === 'closed' && (
        <button
          type="button"
          onClick={open}
          className="absolute bottom-[18%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-paper px-6 py-3 text-base text-ink shadow-lg transition-[translate,scale,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:scale-[0.98]"
        >
          {buttonLabel}
        </button>
      )}
    </div>
  )
}

/**
 * Shown until a cover picture is added: a kraft envelope with a wax seal. On the tap
 * it opens. Layers, back to front: table, envelope back, open flap, letter, pocket,
 * closed flap, seal. Two flaps, because the closed one sits in front of the letter and
 * the open one behind it.
 */
function DrawnEnvelope({ initials, names, date, opening }: { initials: string; names: string; date: string; opening: boolean }) {
  return (
    <svg
      viewBox="0 0 390 844"
      preserveAspectRatio="xMidYMid slice"
      className={`absolute inset-0 size-full ${opening ? 'is-opening' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="table" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3ebe0" />
          <stop offset="1" stopColor="#e2d2bd" />
        </linearGradient>
        <linearGradient id="pocket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dcc7ae" />
          <stop offset="1" stopColor="#c6a98a" />
        </linearGradient>
        <radialGradient id="wax" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#c47a4c" />
          <stop offset="1" stopColor="#8a4826" />
        </radialGradient>
      </defs>

      <rect width="390" height="844" fill="url(#table)" />
      <rect y="280" width="390" height="564" fill="#b99b7c" />

      <path className="env-flap-open" d="M0 280 L195 520 L390 280 Z" fill="#ecdfcc" stroke="#b8987a" strokeWidth="1.5" />

      <g className="env-letter">
        <rect x="45" y="300" width="300" height="420" rx="4" fill="#fdf9f5" stroke="#d9c4ab" />
        <rect x="60" y="315" width="270" height="390" fill="none" stroke="#a6633c" strokeOpacity="0.4" />
        <text x="195" y="372" textAnchor="middle" fontFamily="var(--font-cormorant), serif" fontSize="15" letterSpacing="4" fill="#6e5646">
          {"YOU'RE INVITED"}
        </text>
        <text x="195" y="430" textAnchor="middle" fontFamily="var(--font-great-vibes), cursive" fontSize="40" fill="#a6633c">
          {names}
        </text>
        <text x="195" y="468" textAnchor="middle" fontFamily="var(--font-cormorant), serif" fontSize="15" letterSpacing="5" fill="#6e5646">
          {date}
        </text>
      </g>

      <path d="M0 280 L195 520 L390 280 V844 H0 Z" fill="url(#pocket)" />
      <path d="M0 844 L195 520 L390 844" fill="none" stroke="#b8987a" strokeWidth="1.5" />

      <path className="env-flap-closed" d="M0 280 L195 520 L390 280 Z" fill="#e3d1bb" stroke="#b8987a" strokeWidth="1.5" />

      <g className="env-seal">
        <g stroke="#7a6a3e" strokeWidth="2" fill="#8c7a48" opacity="0.9">
          {[-60, -30, 30, 60, 160, 200].map((angle) => (
            <g key={angle} transform={`translate(195 515) rotate(${angle})`}>
              <line x1="0" y1="0" x2="0" y2="-95" />
              <ellipse cx="-8" cy="-45" rx="7" ry="3.5" transform="rotate(-30 -8 -45)" />
              <ellipse cx="8" cy="-65" rx="7" ry="3.5" transform="rotate(30 8 -65)" />
              <ellipse cx="0" cy="-95" rx="4" ry="7" />
            </g>
          ))}
        </g>
        <circle cx="140" cy="470" r="26" fill="#b5663c" />
        <circle cx="252" cy="468" r="22" fill="#efe4d3" />
        <g className="seal-glow">
          <circle cx="195" cy="515" r="52" fill="url(#wax)" />
          <circle cx="195" cy="515" r="40" fill="none" stroke="#6e3519" strokeWidth="2" opacity="0.6" />
          <text x="195" y="524" textAnchor="middle" fontFamily="var(--font-great-vibes), cursive" fontSize="28" fill="#f3dcc6">
            {initials}
          </text>
        </g>
      </g>
    </svg>
  )
}
