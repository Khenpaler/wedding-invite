'use client'

import { useState, type ReactNode } from 'react'
import { invitation } from '@/invitation'
import { googleCalendarUrl, monthCells, monthName } from '@/lib/calendar'
import { useCountdown } from '../hooks/useCountdown'
import { buttonFilled, buttonOutline, textLink } from '../classes'
import Lightbox from '../Lightbox'
import PhotoSlot from '../PhotoSlot'
import Reveal from '../Reveal'
import SwipeDeck from '../SwipeDeck'

const { hero, names, welcome, calendar, polaroids, loveStory, schedule, dressCode, venue, saveTheDate, rsvp, entourage, details, contacts, faq, closing, countdown } =
  invitation

function Section({ title, children, className = '' }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <Reveal as="section" className={`px-6 py-14 text-center ${className}`}>
      {title && <h2 className="mb-8 font-display text-4xl font-light leading-tight text-ink">{title}</h2>}
      {children}
    </Reveal>
  )
}

/** A full-screen photo with the title over it. */
function Cover({ photo, label, position, children }: { photo: string; label: string; position?: string; children: ReactNode }) {
  return (
    <section className="relative flex min-h-[var(--screen-h)] flex-col items-center justify-end overflow-hidden pb-20 text-center">
      <PhotoSlot src={photo} label={label} position={position} aspect="" className="!absolute inset-0 !rounded-none !border-0" />
      <div className="absolute inset-0 bg-linear-to-t from-ink/75 via-ink/20 to-transparent" />
      <div className="relative px-6 text-paper">{children}</div>
    </section>
  )
}

export function Hero() {
  return (
    <Cover photo={hero.photo} label="Main photo">
      <p className="font-display text-[2.6rem] font-light whitespace-nowrap">{hero.titleTop}</p>
      <p className="font-script text-7xl leading-tight">{hero.titleBottom}</p>
      <p className="mt-4 text-base tracking-[0.3em]">{hero.date}</p>
    </Cover>
  )
}

/** "A & B" as two highlighted names with a small "&" between thin lines. */
function CoupleNames({ text, nameClass, andClass, ruleClass }: { text: string; nameClass: string; andClass: string; ruleClass: string }) {
  const [first, second] = text.split('&').map((name) => name.trim())
  const rule = <span aria-hidden="true" className={`h-px w-12 ${ruleClass}`} />
  return (
    <span className="flex flex-col items-center">
      <span className={`font-script leading-tight ${nameClass}`}>{first}</span>
      <span className={`my-1 flex items-center gap-3 font-display text-2xl italic ${andClass}`}>
        {rule}&amp;{rule}
      </span>
      <span className={`font-script leading-tight ${nameClass}`}>{second}</span>
    </span>
  )
}

export function Names() {
  return (
    <Section>
      <h1 className="text-accent">
        <CoupleNames text={names.text} nameClass="text-7xl" andClass="text-ink-muted" ruleClass="bg-rule" />
      </h1>
      <p className="mt-2 font-display text-xl uppercase tracking-[0.25em] text-ink-muted">{names.subtitle}</p>
    </Section>
  )
}

export function Welcome() {
  return (
    <Section title={welcome.title}>
      <p className="mx-auto max-w-prose leading-relaxed text-ink-muted">{welcome.body}</p>
    </Section>
  )
}

const [ceremony] = venue.venues
const addToCalendarUrl = googleCalendarUrl({
  title: `${names.text} Wedding`,
  start: countdown.target,
  end: calendar.endsAt,
  details: schedule.items.map((item) => `${item.time}  ${item.label}`).join('\n'),
  location: `${ceremony.name}, ${ceremony.address}`,
})

export function Calendar() {
  const cells = monthCells(calendar.year, calendar.month)
  return (
    <Section title={`${monthName(calendar.month)} ${calendar.year}`}>
      <div className="mx-auto grid max-w-xs grid-cols-7 gap-y-2 text-sm">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
          <span key={i} className="pb-2 text-xs tracking-widest text-ink-muted">
            {day}
          </span>
        ))}
        {cells.map((day, i) => (
          <span key={i} className="relative grid aspect-square place-items-center">
            {day === calendar.day && (
              <svg viewBox="0 0 24 24" className="absolute size-10 text-accent" fill="currentColor" aria-hidden="true">
                <path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.4 4.5 7 4.5c2.2 0 3.9 1.3 5 3 1.1-1.7 2.8-3 5-3 3.6 0 6 3.8 4.5 7.3C19.5 16.4 12 21 12 21z" />
              </svg>
            )}
            <span className={`relative ${day === calendar.day ? 'font-medium text-paper' : ''}`}>{day}</span>
          </span>
        ))}
      </div>
      {/* The form is near the end; this lets a guest who already knows go straight there. */}
      <a href="#tour-rsvp" className={`${buttonFilled} mt-8 min-w-64 !py-3.5 !text-base tracking-wide`}>
        RSVP by {rsvp.deadline}
      </a>
      {/* Optional for the guest, so a quiet link rather than a second button. */}
      <p className="mt-5 text-sm">
        <a href={addToCalendarUrl} target="_blank" rel="noopener noreferrer" className={`${textLink} inline-flex items-center gap-1.5`}>
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5" />
          </svg>
          Add to Google Calendar
        </a>
      </p>
    </Section>
  )
}

export function Polaroids() {
  const tilt = ['-rotate-6', 'rotate-3', '-rotate-2']
  const [shown, setShown] = useState<number | null>(null)
  return (
    <Section>
      <div className="mx-auto flex justify-center">
        {polaroids.map((photo, i) => (
          <div
            key={i}
            className={`-mx-[2%] w-[52%] bg-white p-2 pb-10 shadow-lg transition-transform duration-300 ease-out first:mt-4 last:mt-12 hover:z-10 hover:scale-105 hover:rotate-0 ${tilt[i % tilt.length]}`}
          >
            <PhotoSlot src={photo} label={`Photo ${i + 1}`} aspect="aspect-[4/5]" onOpen={() => setShown(i)} />
          </div>
        ))}
      </div>
      <Lightbox photos={polaroids} index={shown} onChange={setShown} label="Photo" />
    </Section>
  )
}

export function LoveStory() {
  const [shown, setShown] = useState<number | null>(null)
  const photos = loveStory.chapters.map((chapter) => chapter.photo)
  return (
    <Section title={loveStory.title}>
      <ol className="space-y-12 text-left">
        {loveStory.chapters.map((chapter, i) => (
          <li key={chapter.title}>
            <PhotoSlot src={chapter.photo} label={chapter.title} aspect="aspect-[5/4]" position="center 30%" onOpen={() => setShown(i)} className="shadow-lg" />
            <div className="mt-5">
              <h3 className="font-display text-2xl leading-tight text-accent">{chapter.title}</h3>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-muted">{chapter.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <Lightbox photos={photos} index={shown} onChange={setShown} label={loveStory.title} />
    </Section>
  )
}

export function Schedule() {
  return (
    <Section title={schedule.title} className="bg-paper-2">
      <ol className="relative mx-auto max-w-sm space-y-8 border-l border-accent/40 pl-6 text-left">
        {schedule.items.map((item) => (
          <li key={item.label} className="relative">
            <span className="absolute -left-[1.85rem] top-1.5 size-3 rounded-full bg-accent" aria-hidden="true" />
            <p className="text-sm tracking-widest text-accent">{item.time}</p>
            <h3 className="font-display text-2xl">{item.label}</h3>
            <p className="text-sm leading-relaxed text-ink-muted">{item.desc}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function DressCode() {
  const [shown, setShown] = useState<number | null>(null)
  return (
    <Section title={dressCode.title}>
      <p className="mx-auto max-w-prose leading-relaxed text-ink-muted">{dressCode.body}</p>
      <PhotoSlot src={dressCode.photo} label="Attire and colour motif" aspect="aspect-[3/2]" onOpen={() => setShown(0)} className="mt-8 shadow-lg" />
      <Lightbox photos={[dressCode.photo]} index={shown} onChange={setShown} label="Attire and colour motif" />
      <div className="mt-10 space-y-12">
        {dressCode.blocks.map((block) => (
          <div key={block.audience}>
            <h3 className="font-display text-2xl text-accent">{block.audience}</h3>
            <ul className="mt-4 flex justify-center gap-2" aria-label={`${block.audience} colours`}>
              {block.colors.map((color) => (
                <li key={color} className="size-9 rounded-full border border-rule" style={{ background: color }} />
              ))}
            </ul>
            <dl className="mt-5 space-y-2 text-sm leading-relaxed">
              <div>
                <dt className="inline font-medium">Women: </dt>
                <dd className="inline text-ink-muted">{block.women}</dd>
              </div>
              <div>
                <dt className="inline font-medium">Men: </dt>
                <dd className="inline text-ink-muted">{block.men}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Venues() {
  const [shown, setShown] = useState<number | null>(null)
  return (
    <Section title={venue.title} className="bg-paper-2">
      <div className="space-y-12">
        {venue.venues.map((place, i) => (
          <div key={place.label}>
            <p className="text-sm uppercase tracking-[0.25em] text-accent">{place.label}</p>
            <h3 className="mt-1 font-display text-2xl">{place.name}</h3>
            <p className="text-sm text-ink-muted">{place.time}</p>
            <PhotoSlot src={place.photo} label={place.name} aspect="aspect-[4/3]" onOpen={() => setShown(i)} className="mt-4 shadow-lg" />
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">{place.address}</p>
            <a href={place.mapUrl} target="_blank" rel="noopener noreferrer" className={`mt-4 ${buttonOutline}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/google-maps.svg" alt="" width="12" height="17" />
              Open in Google Maps
            </a>
          </div>
        ))}
      </div>
      <Lightbox photos={venue.venues.map((place) => place.photo)} index={shown} onChange={setShown} label="Venue" />
    </Section>
  )
}

export function SaveTheDate() {
  const [shown, setShown] = useState<number | null>(null)
  return (
    <Section title={saveTheDate.title}>
      <p className="-mt-4 mb-8 text-ink-muted">{saveTheDate.subtitle}</p>
      <SwipeDeck photos={saveTheDate.photos} label="Photo" onOpen={setShown} />
      <Lightbox photos={saveTheDate.photos} index={shown} onChange={setShown} label="Save the date photo" />
    </Section>
  )
}

export function Rsvp() {
  return (
    <Section title={rsvp.heading} className="bg-paper-2">
      <p className="mx-auto max-w-prose text-[0.95rem] leading-relaxed text-ink-muted">{rsvp.description}</p>
      <div className="mx-auto mt-6 rounded-lg border border-rule bg-paper px-4 py-3">
        <p className="text-[0.65rem] uppercase tracking-[0.2em] text-ink-muted">Please reply by</p>
        <p className="mt-1 font-display text-2xl text-accent">{rsvp.deadline}</p>
      </div>
      {rsvp.formUrl ? (
        <a href={rsvp.formUrl} target="_blank" rel="noopener noreferrer" className={`${buttonFilled} mt-8 w-full py-3`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/google-forms.svg" alt="" width="11" height="15" />
          Reply on Google Forms
        </a>
      ) : (
        <span aria-disabled="true" className={`${buttonFilled} pointer-events-none mt-8 w-full py-3 opacity-50`}>
          RSVP form coming soon
        </span>
      )}
    </Section>
  )
}

// Groups of 1-2 names sit two to a row; a group left alone on the last row is centred.
let startsRow = true
const entourageLayout = entourage.groups.map((group, i) => {
  const wide = group.members.length > 2
  const alone = !wide && startsRow && i === entourage.groups.length - 1
  startsRow = wide || !startsRow
  return { group, wide: wide || alone }
})

export function Entourage() {
  return (
    <Section title={entourage.title}>
      <div className="grid grid-cols-2 gap-x-3 gap-y-5">
        {entourageLayout.map(({ group, wide }) => (
          <div key={group.title} className={wide ? 'col-span-2' : ''}>
            <h3 className="text-[0.65rem] uppercase tracking-[0.18em] text-accent">{group.title}</h3>
            {/* Long lists split in two columns; short ones (couples' names) stay on one line each. */}
            <ul className={`mt-1 font-display text-[0.95rem] leading-snug text-ink ${group.members.length > 4 ? 'grid grid-cols-2 gap-x-3 gap-y-0.5' : 'space-y-0.5'}`}>
              {group.members.map((member) => (
                <li key={member}>{member}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Details() {
  return (
    <Section title={details.title} className="bg-paper-2">
      <div className="space-y-8">
        {details.items.map((item) => (
          <div key={item.title}>
            <h3 className="text-sm uppercase tracking-[0.25em] text-accent">{item.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-muted">{item.body}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Contacts() {
  return (
    <Section title={contacts.title}>
      <p className="text-ink-muted">{contacts.body}</p>
      <ul className="mt-6 space-y-4">
        {contacts.phones.map((person) => (
          <li key={person.name}>
            <p className="font-display text-2xl">{person.name}</p>
            <a href={`tel:${person.number.replace(/\s/g, '')}`} className={textLink}>
              {person.number}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Faq() {
  return (
    <Section title={faq.title} className="bg-paper-2">
      <div className="divide-y divide-rule text-left">
        {faq.items.map((item) => (
          <details key={item.question} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl leading-tight">
              {item.question}
              <span className="text-accent transition-transform group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}

export function Closing() {
  const left = useCountdown(countdown.target)
  const units = left
    ? [
        ['Days', left.days],
        ['Hours', left.hours],
        ['Minutes', left.minutes],
        ['Seconds', left.seconds],
      ]
    : []
  // The last screen. Words at the top, countdown at the bottom: the faces in the middle stay clear.
  return (
    <section className="relative flex min-h-[var(--screen-h)] flex-col items-center justify-between overflow-hidden pb-24 pt-14 text-center text-paper">
      <PhotoSlot src={closing.photo} label="Closing photo" position="45% 50%" aspect="" className="!absolute inset-0 !rounded-none !border-0" />
      <div className="absolute inset-x-0 top-0 h-2/5 bg-linear-to-b from-ink/75 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-ink/80 to-transparent" />
      <Reveal className="relative px-6">
        <p className="font-display text-xl font-light leading-snug">{closing.title}</p>
        <p className="mt-2">
          <CoupleNames text={closing.names} nameClass="text-4xl" andClass="!my-0 !text-base text-paper/85" ruleClass="bg-paper/50" />
        </p>
      </Reveal>
      <Reveal className="relative px-6">
        <p className="text-sm tracking-[0.3em]">{closing.date}</p>
        {units.length > 0 && (
          <>
            <div className="mt-4 flex justify-center gap-4" aria-live="off">
              {units.map(([label, value]) => (
                <div key={label} className="min-w-14">
                  <p className="font-display text-3xl tabular-nums">{String(value).padStart(2, '0')}</p>
                  <p className="text-[0.6rem] uppercase tracking-widest text-paper/80">{label}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 font-script text-2xl">{countdown.label}</p>
          </>
        )}
      </Reveal>
    </section>
  )
}
