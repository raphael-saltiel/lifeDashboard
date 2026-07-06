import { addDays, fromISO, todayISO } from '../lib/dates'
import type { CalEvent, Habit, HabitLog } from '../types'
import type { TagKey } from '../theme'

/** Set of ISO days on which a habit was done. */
function doneDays(logs: HabitLog[], habitId: string): Set<string> {
  const s = new Set<string>()
  for (const l of logs) if (l.habit_id === habitId && l.done) s.add(l.day)
  return s
}

export function habitDoneToday(logs: HabitLog[], habitId: string, today = todayISO()): boolean {
  return logs.some((l) => l.habit_id === habitId && l.day === today && l.done)
}

/**
 * Consecutive-day streak for a habit. Anchored on today if done, else on
 * yesterday (the run still "alive"). Counts backwards while days stay done.
 */
export function habitStreak(logs: HabitLog[], habitId: string, today = todayISO()): number {
  const days = doneDays(logs, habitId)
  let anchor: string | null = null
  if (days.has(today)) anchor = today
  else if (days.has(addDays(today, -1))) anchor = addDays(today, -1)
  if (!anchor) return 0
  let streak = 0
  let cur = anchor
  while (days.has(cur)) {
    streak++
    cur = addDays(cur, -1)
  }
  return streak
}

export interface HeatCell {
  value: 0 | 1 | 2 | 3
  tip: string
}

/**
 * Last `days` completion heatmap. Each day's value is the share of habits
 * completed, bucketed 0–3. Also returns overall regularity %.
 */
export function heatmap(
  logs: HabitLog[],
  habits: Habit[],
  days = 30,
  today = todayISO(),
): { cells: HeatCell[]; regularity: number } {
  const total = Math.max(1, habits.length)
  const perDay = new Map<string, number>()
  for (const l of logs) {
    if (!l.done) continue
    perDay.set(l.day, (perDay.get(l.day) ?? 0) + 1)
  }
  const cells: HeatCell[] = []
  let ratioSum = 0
  for (let i = days - 1; i >= 0; i--) {
    const iso = addDays(today, -i)
    const count = perDay.get(iso) ?? 0
    const ratio = Math.min(1, count / total)
    ratioSum += ratio
    const value = (count === 0 ? 0 : Math.min(3, Math.ceil(ratio * 3))) as 0 | 1 | 2 | 3
    const d = fromISO(iso)
    cells.push({
      value,
      tip: `${d.getDate()}/${d.getMonth() + 1} : ${count} habitude${count > 1 ? 's' : ''} sur ${total}`,
    })
  }
  return { cells, regularity: Math.round((ratioSum / days) * 100) }
}

const DISCIPLINES: TagKey[] = ['nage', 'velo', 'course']

export interface TrainingWeek {
  sessions: CalEvent[]
  todaySession: CalEvent | null
  byDiscipline: { tag: TagKey; count: number; pct: number }[]
  dayBars: { iso: string; label: string; count: number }[]
  totalSessions: number
}

const DAY_LETTERS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

/** This week's training derived from real calendar events. */
export function trainingWeek(events: CalEvent[], weekIsoDates: string[]): TrainingWeek {
  const inWeek = new Set(weekIsoDates)
  const sessions = events
    .filter((e) => DISCIPLINES.includes(e.tag) && inWeek.has(e.day))
    .sort((a, b) => (a.day + a.time).localeCompare(b.day + b.time))

  const today = todayISO()
  const todaySession = sessions.find((s) => s.day === today) ?? null

  const total = sessions.length
  const byDiscipline = DISCIPLINES.map((tag) => {
    const count = sessions.filter((s) => s.tag === tag).length
    return { tag, count, pct: total ? Math.round((count / total) * 100) : 0 }
  })

  const dayBars = weekIsoDates.map((iso, i) => ({
    iso,
    label: DAY_LETTERS[i],
    count: sessions.filter((s) => s.day === iso).length,
  }))

  return { sessions, todaySession, byDiscipline, dayBars, totalSessions: total }
}
