import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../auth/AuthContext'
import { addDays, currentMonthKey, todayISO } from '../lib/dates'
import type {
  Budget,
  CalEvent,
  FinanceCategory,
  Habit,
  HabitLog,
  Note,
  Project,
  Settings,
} from '../types'
import type { StatusKey, TagKey } from '../theme'

const DEFAULT_SETTINGS: Settings = {
  unite_glycemie: 'mmol/L',
  dexcom_connecte: false,
  vue_par_defaut: 'semaine',
}

interface DataValue {
  loading: boolean
  empty: boolean // logged in but no data yet
  seeding: boolean
  seed: () => Promise<void>
  reload: () => Promise<void>

  settings: Settings
  updateSettings: (patch: Partial<Settings>) => Promise<void>

  habits: Habit[]
  logs: HabitLog[]
  toggleHabitToday: (habitId: string) => Promise<void>
  addHabit: (name: string) => Promise<void>
  deleteHabit: (id: string) => Promise<void>

  notes: Note[]
  addNote: (text: string) => Promise<void>
  deleteNote: (id: string) => Promise<void>

  events: CalEvent[]
  addEvent: (e: Omit<CalEvent, 'id' | 'done'> & { done?: boolean }) => Promise<void>
  toggleEventDone: (id: string) => Promise<void>
  deleteEvent: (id: string) => Promise<void>

  projects: Project[]
  addProject: (p: Omit<Project, 'id' | 'sort'>) => Promise<void>
  updateProject: (id: string, patch: Partial<Project>) => Promise<void>
  deleteProject: (id: string) => Promise<void>

  budget: Budget | null
  updateBudgetTotal: (total: number) => Promise<void>
  categories: FinanceCategory[]
  addCategory: (c: Omit<FinanceCategory, 'id' | 'sort'>) => Promise<void>
  updateCategory: (id: string, patch: Partial<FinanceCategory>) => Promise<void>
  deleteCategory: (id: string) => Promise<void>
}

const Ctx = createContext<DataValue | null>(null)

export function DataProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const uid = user?.id ?? null

  const [loading, setLoading] = useState(true)
  const [seeding, setSeeding] = useState(false)
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)
  const [habits, setHabits] = useState<Habit[]>([])
  const [logs, setLogs] = useState<HabitLog[]>([])
  const [notes, setNotes] = useState<Note[]>([])
  const [events, setEvents] = useState<CalEvent[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [budget, setBudget] = useState<Budget | null>(null)
  const [categories, setCategories] = useState<FinanceCategory[]>([])

  const load = useCallback(async () => {
    if (!uid) return
    setLoading(true)
    const since = addDays(todayISO(), -45)
    const [
      settingsRes,
      habitsRes,
      logsRes,
      notesRes,
      eventsRes,
      projectsRes,
      budgetRes,
      catsRes,
    ] = await Promise.all([
      supabase.from('settings').select('*').eq('user_id', uid).maybeSingle(),
      supabase.from('habits').select('*').order('sort'),
      supabase.from('habit_logs').select('habit_id, day, done').gte('day', since),
      supabase.from('notes').select('*').order('created_at', { ascending: false }),
      supabase.from('events').select('*').order('day').order('time'),
      supabase.from('projects').select('*').order('sort'),
      supabase.from('budgets').select('*').eq('month', currentMonthKey()).maybeSingle(),
      supabase.from('finance_categories').select('*').order('sort'),
    ])

    setSettings(settingsRes.data ? { ...DEFAULT_SETTINGS, ...settingsRes.data } : DEFAULT_SETTINGS)
    setHabits((habitsRes.data as Habit[]) ?? [])
    setLogs((logsRes.data as HabitLog[]) ?? [])
    setNotes((notesRes.data as Note[]) ?? [])
    setEvents((eventsRes.data as CalEvent[]) ?? [])
    setProjects((projectsRes.data as Project[]) ?? [])
    setBudget((budgetRes.data as Budget) ?? null)
    setCategories((catsRes.data as FinanceCategory[]) ?? [])
    setLoading(false)
  }, [uid])

  useEffect(() => {
    if (uid) load()
    else setLoading(false)
  }, [uid, load])

  const seed = useCallback(async () => {
    setSeeding(true)
    await supabase.rpc('seed_demo_data')
    await load()
    setSeeding(false)
  }, [load])

  // ---------- Settings ----------
  const updateSettings = useCallback(
    async (patch: Partial<Settings>) => {
      if (!uid) return
      setSettings((s) => ({ ...s, ...patch }))
      await supabase.from('settings').upsert({ user_id: uid, ...patch, updated_at: new Date().toISOString() })
    },
    [uid],
  )

  // ---------- Habits ----------
  const toggleHabitToday = useCallback(
    async (habitId: string) => {
      if (!uid) return
      const day = todayISO()
      const done = logs.some((l) => l.habit_id === habitId && l.day === day && l.done)
      if (done) {
        setLogs((ls) => ls.filter((l) => !(l.habit_id === habitId && l.day === day)))
        await supabase.from('habit_logs').delete().eq('habit_id', habitId).eq('day', day)
      } else {
        setLogs((ls) => [...ls, { habit_id: habitId, day, done: true }])
        await supabase
          .from('habit_logs')
          .upsert({ user_id: uid, habit_id: habitId, day, done: true }, { onConflict: 'habit_id,day' })
      }
    },
    [uid, logs],
  )

  const addHabit = useCallback(
    async (name: string) => {
      if (!uid || !name.trim()) return
      const sort = habits.length
      const { data } = await supabase
        .from('habits')
        .insert({ user_id: uid, name: name.trim(), sort })
        .select()
        .single()
      if (data) setHabits((h) => [...h, data as Habit])
    },
    [uid, habits.length],
  )

  const deleteHabit = useCallback(async (id: string) => {
    setHabits((h) => h.filter((x) => x.id !== id))
    setLogs((ls) => ls.filter((l) => l.habit_id !== id))
    await supabase.from('habits').delete().eq('id', id)
  }, [])

  // ---------- Notes ----------
  const addNote = useCallback(
    async (text: string) => {
      if (!uid || !text.trim()) return
      const { data } = await supabase
        .from('notes')
        .insert({ user_id: uid, text: text.trim() })
        .select()
        .single()
      if (data) setNotes((n) => [data as Note, ...n])
    },
    [uid],
  )

  const deleteNote = useCallback(async (id: string) => {
    setNotes((n) => n.filter((x) => x.id !== id))
    await supabase.from('notes').delete().eq('id', id)
  }, [])

  // ---------- Events ----------
  const addEvent = useCallback<DataValue['addEvent']>(
    async (e) => {
      if (!uid) return
      const { data } = await supabase
        .from('events')
        .insert({ user_id: uid, done: false, ...e })
        .select()
        .single()
      if (data) setEvents((evs) => [...evs, data as CalEvent].sort((a, b) => (a.day + a.time).localeCompare(b.day + b.time)))
    },
    [uid],
  )

  const toggleEventDone = useCallback(
    async (id: string) => {
      const ev = events.find((e) => e.id === id)
      if (!ev) return
      const done = !ev.done
      setEvents((evs) => evs.map((e) => (e.id === id ? { ...e, done } : e)))
      await supabase.from('events').update({ done }).eq('id', id)
    },
    [events],
  )

  const deleteEvent = useCallback(async (id: string) => {
    setEvents((evs) => evs.filter((e) => e.id !== id))
    await supabase.from('events').delete().eq('id', id)
  }, [])

  // ---------- Projects ----------
  const addProject = useCallback<DataValue['addProject']>(
    async (p) => {
      if (!uid) return
      const sort = projects.length
      const { data } = await supabase
        .from('projects')
        .insert({ user_id: uid, sort, ...p })
        .select()
        .single()
      if (data) setProjects((ps) => [...ps, data as Project])
    },
    [uid, projects.length],
  )

  const updateProject = useCallback(async (id: string, patch: Partial<Project>) => {
    setProjects((ps) => ps.map((p) => (p.id === id ? { ...p, ...patch } : p)))
    await supabase.from('projects').update(patch).eq('id', id)
  }, [])

  const deleteProject = useCallback(async (id: string) => {
    setProjects((ps) => ps.filter((p) => p.id !== id))
    await supabase.from('projects').delete().eq('id', id)
  }, [])

  // ---------- Finances ----------
  const updateBudgetTotal = useCallback(
    async (total: number) => {
      if (!uid) return
      const month = currentMonthKey()
      setBudget((b) => (b ? { ...b, total } : { id: 'tmp', month, total }))
      const { data } = await supabase
        .from('budgets')
        .upsert({ user_id: uid, month, total }, { onConflict: 'user_id,month' })
        .select()
        .single()
      if (data) setBudget(data as Budget)
    },
    [uid],
  )

  const addCategory = useCallback<DataValue['addCategory']>(
    async (c) => {
      if (!uid) return
      const sort = categories.length
      const { data } = await supabase
        .from('finance_categories')
        .insert({ user_id: uid, sort, ...c })
        .select()
        .single()
      if (data) setCategories((cs) => [...cs, data as FinanceCategory])
    },
    [uid, categories.length],
  )

  const updateCategory = useCallback(async (id: string, patch: Partial<FinanceCategory>) => {
    setCategories((cs) => cs.map((c) => (c.id === id ? { ...c, ...patch } : c)))
    await supabase.from('finance_categories').update(patch).eq('id', id)
  }, [])

  const deleteCategory = useCallback(async (id: string) => {
    setCategories((cs) => cs.filter((c) => c.id !== id))
    await supabase.from('finance_categories').delete().eq('id', id)
  }, [])

  const empty =
    !loading &&
    habits.length === 0 &&
    notes.length === 0 &&
    events.length === 0 &&
    projects.length === 0 &&
    categories.length === 0

  const value = useMemo<DataValue>(
    () => ({
      loading,
      empty,
      seeding,
      seed,
      reload: load,
      settings,
      updateSettings,
      habits,
      logs,
      toggleHabitToday,
      addHabit,
      deleteHabit,
      notes,
      addNote,
      deleteNote,
      events,
      addEvent,
      toggleEventDone,
      deleteEvent,
      projects,
      addProject,
      updateProject,
      deleteProject,
      budget,
      updateBudgetTotal,
      categories,
      addCategory,
      updateCategory,
      deleteCategory,
    }),
    [
      loading, empty, seeding, seed, load, settings, updateSettings, habits, logs,
      toggleHabitToday, addHabit, deleteHabit, notes, addNote, deleteNote, events,
      addEvent, toggleEventDone, deleteEvent, projects, addProject, updateProject,
      deleteProject, budget, updateBudgetTotal, categories, addCategory, updateCategory,
      deleteCategory,
    ],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useData() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useData must be used within DataProvider')
  return v
}

// Re-export key unions for convenience.
export type { TagKey, StatusKey }
