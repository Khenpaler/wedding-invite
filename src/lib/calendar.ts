/**
 * The cells of a month calendar, Sunday first: null for the blanks before day 1.
 * `month` is 1–12.
 */
export const monthCells = (year: number, month: number): (number | null)[] => {
  const blanks = new Date(year, month - 1, 1).getDay()
  const days = new Date(year, month, 0).getDate()
  return [...Array<null>(blanks).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
}

export const monthName = (month: number): string =>
  new Date(2000, month - 1, 1).toLocaleString('en-US', { month: 'long' })

/** 2026-12-30T14:00:00+08:00 → 20261230T060000Z, the form Google Calendar links take. */
const calendarStamp = (iso: string): string => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '')

/**
 * A link that opens Google Calendar with the event filled in; the guest taps Save.
 * Needs no API key: it is Google's public "event template" link.
 */
export const googleCalendarUrl = (event: { title: string; start: string; end: string; details: string; location: string }): string =>
  'https://calendar.google.com/calendar/render?' +
  new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${calendarStamp(event.start)}/${calendarStamp(event.end)}`,
    details: event.details,
    location: event.location,
  }).toString()
