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
