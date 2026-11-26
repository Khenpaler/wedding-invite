import { test } from 'node:test'
import assert from 'node:assert/strict'
import { googleCalendarUrl, monthCells, monthName } from '../src/lib/calendar.ts'

test('February 2027 starts on a Monday and has 28 days', () => {
  const cells = monthCells(2027, 2)
  assert.deepEqual(cells.slice(0, 2), [null, 1])
  assert.equal(cells.at(-1), 28)
})

test('leap February has 29 days', () => {
  assert.equal(monthCells(2028, 2).at(-1), 29)
})

test('month names', () => {
  assert.equal(monthName(11), 'November')
})

test('Google Calendar link has the event in UTC', () => {
  const url = new URL(
    googleCalendarUrl({ title: 'A & B', start: '2026-12-30T14:00:00+08:00', end: '2026-12-30T21:00:00+08:00', details: 'x', location: 'Hall, City' })
  )
  assert.equal(url.searchParams.get('action'), 'TEMPLATE')
  assert.equal(url.searchParams.get('text'), 'A & B')
  assert.equal(url.searchParams.get('dates'), '20261230T060000Z/20261230T130000Z')
  assert.equal(url.searchParams.get('location'), 'Hall, City')
})
