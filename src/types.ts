import type { StatusKey, TagKey } from './theme'

export interface Settings {
  unite_glycemie: 'mmol/L' | 'mg/dL'
  dexcom_connecte: boolean
  vue_par_defaut: 'semaine' | 'mois'
}

export interface Habit {
  id: string
  name: string
  sort: number
}

export interface HabitLog {
  habit_id: string
  day: string // YYYY-MM-DD
  done: boolean
}

export interface Note {
  id: string
  text: string
  created_at: string
}

export interface CalEvent {
  id: string
  day: string // YYYY-MM-DD
  time: string
  title: string
  subtitle: string
  tag: TagKey
  done: boolean
}

export interface Project {
  id: string
  title: string
  client: string
  description: string
  deadline: string
  pct: number
  status: StatusKey
  sort: number
}

export interface Budget {
  id: string
  month: string
  total: number
}

export interface FinanceCategory {
  id: string
  label: string
  spent: number
  cap: number
  color: string
  sort: number
}
