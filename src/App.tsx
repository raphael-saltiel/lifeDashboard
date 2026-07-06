import { useEffect, useMemo, useState } from 'react'
import { colors } from './theme'
import { serif, Icon } from './ui'
import {
  bottomNav,
  defaultSettings,
  habitDefs,
  initialNotes,
  sideNav,
  type HabitKey,
  type Note,
  type Tab,
} from './data'
import { Agenda } from './sections/Agenda'
import { Sport } from './sections/Sport'
import { Habitudes } from './sections/Habitudes'
import { Sante } from './sections/Sante'
import { Finances } from './sections/Finances'
import { Projets } from './sections/Projets'
import { Notes } from './sections/Notes'
import { Plus } from './sections/Plus'

const settings = defaultSettings

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 900,
  )
  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 900)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return isDesktop
}

export default function App() {
  const isDesktop = useIsDesktop()
  const isMobile = !isDesktop

  const [tab, setTab] = useState<Tab>('agenda')
  const [calMode, setCalMode] = useState<'semaine' | 'mois'>(settings.vueParDefaut)
  const [selDay, setSelDay] = useState(6)
  const [noteOpen, setNoteOpen] = useState(false)
  const [noteDraft, setNoteDraft] = useState('')
  const [dexcom, setDexcom] = useState(settings.dexcomConnecte)
  const [habits, setHabits] = useState<Record<HabitKey, boolean>>({
    med: true,
    etir: true,
    lecture: false,
    coucher: false,
    journal: false,
  })
  const [notes, setNotes] = useState<Note[]>(initialNotes)

  // Redirect a mobile-only tab back to Agenda when we grow to desktop.
  useEffect(() => {
    if (isDesktop && tab === 'plus') setTab('agenda')
  }, [isDesktop, tab])

  const go = (t: Tab) => setTab(t)
  const toggleHabit = (k: HabitKey) => setHabits((h) => ({ ...h, [k]: !h[k] }))

  const doneCount = habitDefs.filter((h) => habits[h.k]).length
  const habitsDoneLab = `${doneCount} sur 5`
  const habitsPct = Math.round((doneCount / 5) * 100) + '%'

  const glucose = useMemo(() => {
    const mmol = settings.uniteGlycemie === 'mmol/L'
    return {
      now: mmol ? '5,6' : '101',
      avg: mmol ? '6,1' : '110',
      unit: mmol ? 'mmol/L' : 'mg/dL',
    }
  }, [])

  const addNote = () => {
    const txt = noteDraft.trim()
    if (!txt) return
    setNotes((prev) => [{ text: txt, when: 'À l’instant' }, ...prev])
    setNoteDraft('')
  }
  const addNoteAndClose = () => {
    addNote()
    setNoteOpen(false)
    setTab('notes')
  }

  const plusActive = ['plus', 'finances', 'projets', 'notes'].includes(tab)

  return (
    <div
      style={{
        minHeight: '100vh',
        background: colors.bg,
        color: colors.ink,
        fontFamily: "'Figtree', sans-serif",
        display: 'flex',
      }}
    >
      {isDesktop && (
        <aside
          style={{
            width: 236,
            flexShrink: 0,
            position: 'sticky',
            top: 0,
            height: '100vh',
            boxSizing: 'border-box',
            padding: '30px 16px 24px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          <div style={{ padding: '0 12px' }}>
            <div style={{ fontFamily: serif, fontSize: 30, lineHeight: 1 }}>Cadence</div>
            <div style={{ fontSize: 12.5, color: colors.dim, marginTop: 6 }}>
              Juillet 2026 · semaine 28
            </div>
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {sideNav.map((n) => {
              const active = tab === n.id
              return (
                <button
                  key={n.id}
                  className={`nav-side-btn${active ? ' is-active' : ''}`}
                  onClick={() => go(n.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '11px 14px',
                    borderRadius: 14,
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    background: active ? colors.ink : 'transparent',
                    color: active ? colors.onDark : colors.dim,
                    fontSize: 14.5,
                    fontWeight: 600,
                  }}
                >
                  <Icon d={n.d} size={20} />
                  <span>{n.label}</span>
                </button>
              )
            })}
          </nav>
          <div
            style={{
              marginTop: 'auto',
              padding: 16,
              borderRadius: 18,
              background: colors.cream,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 600 }}>Une idée en tête ?</div>
            <div style={{ fontSize: 12.5, color: colors.dim, margin: '4px 0 10px', lineHeight: 1.45 }}>
              Capture-la avant qu’elle file.
            </div>
            <button
              className="dark-btn"
              onClick={() => setNoteOpen(true)}
              style={{
                border: 'none',
                cursor: 'pointer',
                background: colors.ink,
                color: colors.onDark,
                borderRadius: 980,
                padding: '8px 16px',
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              Note rapide
            </button>
          </div>
        </aside>
      )}

      <main style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            maxWidth: 1040,
            margin: '0 auto',
            padding: '26px 20px 140px',
            boxSizing: 'border-box',
          }}
        >
          {tab === 'agenda' && (
            <Agenda
              calMode={calMode}
              setCalMode={setCalMode}
              selDay={selDay}
              setSelDay={setSelDay}
              habitsDoneLab={habitsDoneLab}
              habitsPct={habitsPct}
              go={go}
            />
          )}
          {tab === 'sport' && <Sport />}
          {tab === 'habitudes' && (
            <Habitudes habits={habits} toggle={toggleHabit} doneLab={habitsDoneLab} />
          )}
          {tab === 'sante' && (
            <Sante
              dexcomOn={dexcom}
              connect={() => setDexcom(true)}
              glucoseNow={glucose.now}
              glucoseAvg={glucose.avg}
              glucoseUnit={glucose.unit}
            />
          )}
          {tab === 'finances' && <Finances />}
          {tab === 'projets' && <Projets />}
          {tab === 'notes' && (
            <Notes notes={notes} draft={noteDraft} setDraft={setNoteDraft} addNote={addNote} />
          )}
          {tab === 'plus' && <Plus notesCount={notes.length} go={go} />}
        </div>
      </main>

      {/* Floating quick-note button — reachable everywhere. */}
      <button
        className="fab"
        title="Note rapide"
        onClick={() => setNoteOpen(true)}
        style={{
          position: 'fixed',
          right: 20,
          bottom: isDesktop ? 28 : 96,
          width: 56,
          height: 56,
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          background: colors.ink,
          color: colors.onDark,
          boxShadow: '0 6px 20px rgba(62,51,42,0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 40,
        }}
      >
        <Icon d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" size={22} width={2} />
      </button>

      {/* Bottom nav (mobile) */}
      {isMobile && (
        <nav
          style={{
            position: 'fixed',
            left: 12,
            right: 12,
            bottom: 12,
            zIndex: 30,
            background: 'rgba(255,252,246,0.92)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            borderRadius: 24,
            boxShadow: '0 8px 28px rgba(62,51,42,0.16)',
            display: 'flex',
            padding: '8px 6px',
          }}
        >
          {bottomNav.map((n) => {
            const active = n.id === 'plus' ? plusActive : tab === n.id
            return (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 3,
                  padding: '7px 2px',
                  border: 'none',
                  cursor: 'pointer',
                  background: 'transparent',
                  color: active ? colors.ink : '#B9A88E',
                  borderRadius: 14,
                  transition: 'color 0.25s ease',
                }}
              >
                <Icon d={n.d} size={22} />
                <span style={{ fontSize: 10.5, fontWeight: active ? 700 : 600 }}>{n.label}</span>
              </button>
            )
          })}
        </nav>
      )}

      {/* Quick-note overlay */}
      {noteOpen && (
        <div
          onClick={() => setNoteOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            background: 'rgba(62,51,42,0.38)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            animation: 'fadeUp 0.25s ease both',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 460,
              background: colors.card,
              borderRadius: 24,
              boxShadow: '0 20px 60px rgba(62,51,42,0.3)',
              padding: 22,
            }}
          >
            <div style={{ fontFamily: serif, fontSize: 22 }}>Note rapide</div>
            <div style={{ fontSize: 13, color: colors.dim, margin: '4px 0 14px' }}>
              Elle rejoindra ton brain dump.
            </div>
            <textarea
              rows={4}
              autoFocus
              placeholder="Écris ce qui te passe par la tête…"
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                border: 'none',
                outline: 'none',
                resize: 'none',
                background: colors.cardSoft,
                borderRadius: 16,
                padding: 14,
                fontSize: 14.5,
                color: colors.ink,
                lineHeight: 1.55,
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 14 }}>
              <button
                className="ghost-btn"
                onClick={() => setNoteOpen(false)}
                style={{
                  border: 'none',
                  cursor: 'pointer',
                  background: 'transparent',
                  color: colors.dim,
                  borderRadius: 980,
                  padding: '10px 16px',
                  fontSize: 13.5,
                  fontWeight: 600,
                }}
              >
                Annuler
              </button>
              <button
                className="dark-btn"
                onClick={addNoteAndClose}
                style={{
                  border: 'none',
                  cursor: 'pointer',
                  background: colors.ink,
                  color: colors.onDark,
                  borderRadius: 980,
                  padding: '10px 20px',
                  fontSize: 13.5,
                  fontWeight: 600,
                }}
              >
                Garder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
