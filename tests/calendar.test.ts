import { test } from 'node:test'
import assert from 'node:assert/strict'
import { monthCells, monthName } from '../src/lib/calendar.ts'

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
