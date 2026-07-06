// Real-date helpers. The app now works off the actual calendar, Monday-first,
// French locale — no more hardcoded July 2026.

const DAY_NAMES = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
const MONTHS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
]
export const WEEKDAY_LABELS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']

export function toISO(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function fromISO(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function todayISO(): string {
  return toISO(new Date())
}

export function addDays(iso: string, n: number): string {
  const d = fromISO(iso)
  d.setDate(d.getDate() + n)
  return toISO(d)
}

/** Monday of the week containing `iso`. */
export function startOfWeek(iso: string): string {
  const d = fromISO(iso)
  const dow = (d.getDay() + 6) % 7 // 0 = Monday
  d.setDate(d.getDate() - dow)
  return toISO(d)
}

/** The 7 ISO dates Mon→Sun of the week containing `iso`. */
export function weekDates(iso: string): string[] {
  const start = startOfWeek(iso)
  return Array.from({ length: 7 }, (_, i) => addDays(start, i))
}

/** ISO week number (1..53). */
export function isoWeekNumber(iso: string): number {
  const d = fromISO(iso)
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const dayNr = (target.getDay() + 6) % 7
  target.setDate(target.getDate() - dayNr + 3)
  const firstThursday = new Date(target.getFullYear(), 0, 4)
  const firstDayNr = (firstThursday.getDay() + 6) % 7
  firstThursday.setDate(firstThursday.getDate() - firstDayNr + 3)
  return 1 + Math.round((target.getTime() - firstThursday.getTime()) / (7 * 864e5))
}

/**
 * Month grid cells (Monday-first). Leading blanks are `null`; days are ISO strings.
 */
export function monthGrid(iso: string): (string | null)[] {
  const d = fromISO(iso)
  const year = d.getFullYear()
  const month = d.getMonth()
  const first = new Date(year, month, 1)
  const lead = (first.getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells: (string | null)[] = []
  for (let i = 0; i < lead; i++) cells.push(null)
  for (let day = 1; day <= daysInMonth; day++) cells.push(toISO(new Date(year, month, day)))
  return cells
}

export function capitalize(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s
}

/** e.g. "Lundi 6 juillet 2026" */
export function longDate(iso: string): string {
  const d = fromISO(iso)
  return `${capitalize(DAY_NAMES[d.getDay()])} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

/** e.g. "Lundi 6 juillet" (no year) */
export function longDayMonth(iso: string): string {
  const d = fromISO(iso)
  return `${capitalize(DAY_NAMES[d.getDay()])} ${d.getDate()} ${MONTHS[d.getMonth()]}`
}

/** e.g. "Juillet 2026" */
export function monthTitle(iso: string): string {
  const d = fromISO(iso)
  return `${capitalize(MONTHS[d.getMonth()])} ${d.getFullYear()}`
}

/** Short "Lun 6" for a session row. */
export function shortDayNum(iso: string): string {
  const d = fromISO(iso)
  return `${WEEKDAY_LABELS[(d.getDay() + 6) % 7]} ${d.getDate()}`
}

/** Relative wording for a note timestamp. */
export function relativeWhen(isoTs: string): string {
  const then = new Date(isoTs)
  const now = new Date()
  const diffMin = Math.round((now.getTime() - then.getTime()) / 60000)
  const hh = String(then.getHours()).padStart(2, '0')
  const mm = String(then.getMinutes()).padStart(2, '0')
  if (diffMin < 1) return 'À l’instant'
  if (diffMin < 60) return `Il y a ${diffMin} min`
  const sameDay = toISO(then) === toISO(now)
  if (sameDay) return `Aujourd’hui, ${hh}:${mm}`
  const yest = new Date(now)
  yest.setDate(yest.getDate() - 1)
  if (toISO(then) === toISO(yest)) return `Hier, ${hh}:${mm}`
  return `${longDayMonth(toISO(then))}, ${hh}:${mm}`
}

export const currentMonthKey = () => todayISO().slice(0, 7)
