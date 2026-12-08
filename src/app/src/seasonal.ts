// Automatic header decorations for major Canadian events. The header strand
// recolours itself by date; outside these windows there is no decoration.

export type SeasonalTheme =
  | 'christmas'
  | 'new-year'
  | 'valentines'
  | 'st-patricks'
  | 'easter'
  | 'pride'
  | 'canada-day'
  | 'thanksgiving'
  | 'halloween'
  | 'remembrance'

function easterSunday(year: number): Date {
  // Anonymous Gregorian computus.
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return new Date(year, month - 1, day)
}

function thanksgivingMonday(year: number): Date {
  // Second Monday of October.
  const first = new Date(year, 9, 1)
  const offset = (8 - first.getDay()) % 7
  return new Date(year, 9, 1 + offset + 7)
}

function between(date: Date, start: Date, end: Date): boolean {
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
  return day >= start.getTime() && day <= end.getTime()
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

export function seasonalTheme(now = new Date()): SeasonalTheme | null {
  const year = now.getFullYear()
  const month = now.getMonth() + 1
  const day = now.getDate()

  if (month === 12 && day >= 1 && day <= 26) return 'christmas'
  if ((month === 12 && day >= 27) || (month === 1 && day <= 2)) return 'new-year'
  if (month === 2 && day >= 7 && day <= 14) return 'valentines'
  if (month === 3 && day >= 10 && day <= 17) return 'st-patricks'

  const easter = easterSunday(year)
  if (between(now, addDays(easter, -6), addDays(easter, 1))) return 'easter'

  if (month === 6 && day <= 23) return 'pride'
  if ((month === 6 && day >= 24) || (month === 7 && day === 1)) return 'canada-day'

  const thanksgiving = thanksgivingMonday(year)
  if (between(now, addDays(thanksgiving, -3), thanksgiving)) return 'thanksgiving'

  if (month === 10 && day >= 24) return 'halloween'
  if (month === 11 && day <= 11) return 'remembrance'

  return null
}
