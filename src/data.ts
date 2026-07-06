// Navigation config. All real content now lives in Supabase (see src/data/store).

export const icons = {
  agenda:
    'M8 3v3M16 3v3M4 8.5h16M6 4.5h12a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2z',
  sport: 'M22 12h-4l-3 8L9 4l-3 8H2',
  hab: 'M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM8.5 12.5l2.5 2.5 5-6',
  sante:
    'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z',
  fin: 'M17 7H5a2 2 0 0 1 0-4h11v4M4 7v12a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2M16 14h.01',
  pro: 'M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  notes: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z',
  plus: 'M5 12h.01M12 12h.01M19 12h.01',
} as const

export type Tab =
  | 'agenda'
  | 'sport'
  | 'habitudes'
  | 'sante'
  | 'finances'
  | 'projets'
  | 'notes'
  | 'plus'
  | 'reglages'

export const sideNav: { id: Tab; label: string; d: string }[] = [
  { id: 'agenda', label: 'Agenda', d: icons.agenda },
  { id: 'sport', label: 'Entraînement', d: icons.sport },
  { id: 'habitudes', label: 'Habitudes', d: icons.hab },
  { id: 'sante', label: 'Santé', d: icons.sante },
  { id: 'finances', label: 'Finances', d: icons.fin },
  { id: 'projets', label: 'Projets pro', d: icons.pro },
  { id: 'notes', label: 'Brain dump', d: icons.notes },
]

export const bottomNav: { id: Tab; label: string; d: string }[] = [
  { id: 'agenda', label: 'Agenda', d: icons.agenda },
  { id: 'sport', label: 'Sport', d: icons.sport },
  { id: 'habitudes', label: 'Habitudes', d: icons.hab },
  { id: 'sante', label: 'Santé', d: icons.sante },
  { id: 'plus', label: 'Plus', d: icons.plus },
]
