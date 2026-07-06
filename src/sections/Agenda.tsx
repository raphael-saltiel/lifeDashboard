import { useState } from 'react'
import { colors, tags, type TagKey } from '../theme'
import { serif, Card } from '../ui'
import { useData } from '../data/store'
import { habitDoneToday } from '../data/derive'
import {
  addDays,
  longDate,
  longDayMonth,
  monthGrid,
  monthTitle,
  todayISO,
  WEEKDAY_LABELS,
  weekDates,
} from '../lib/dates'
import { AddButton, fieldStyle, labelStyle, Modal, primaryBtnStyle, TrashButton } from '../components/kit'
import type { Tab } from '../data'

const legendKeys: TagKey[] = ['nage', 'velo', 'course', 'pro', 'habit']

function relativeDayLabel(iso: string): string {
  const today = todayISO()
  if (iso === today) return 'Aujourd’hui'
  if (iso === addDays(today, 1)) return 'Demain'
  return longDayMonth(iso)
}

export function Agenda({ go }: { go: (t: Tab) => void }) {
  const { settings, events, habits, logs, addEvent, deleteEvent, toggleEventDone } = useData()
  const { ink, dim, faint } = colors

  const today = todayISO()
  const [calMode, setCalMode] = useState<'semaine' | 'mois'>(settings.vue_par_defaut)
  const [selDate, setSelDate] = useState(today)
  const [adding, setAdding] = useState(false)

  const dotsFor = (iso: string, sel: boolean, max: number) =>
    events
      .filter((e) => e.day === iso)
      .slice(0, max)
      .map((e) => (sel ? colors.onDark : tags[e.tag].c))

  const selEvents = events.filter((e) => e.day === selDate)

  // Quick cards
  const todayTraining = events.find((e) => e.day === today && ['nage', 'velo', 'course'].includes(e.tag))
  const doneCount = habits.filter((h) => habitDoneToday(logs, h.id)).length
  const habitsPct = habits.length ? Math.round((doneCount / habits.length) * 100) : 0
  const nextDeliverable = events
    .filter((e) => e.tag === 'pro' && e.day >= today)
    .sort((a, b) => (a.day + a.time).localeCompare(b.day + b.time))[0]

  const weekIso = weekDates(selDate)
  const grid = monthGrid(selDate)

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both' }}
    >
      <header
        style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}
      >
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: faint }}>
            {longDate(today)}
          </div>
          <h1 style={{ fontFamily: serif, fontSize: 36, fontWeight: 400, margin: '6px 0 4px' }}>Bonjour</h1>
          <div style={{ fontSize: 14, color: dim }}>
            {events.filter((e) => weekDates(today).includes(e.day)).length} événements cette semaine.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 4, background: colors.cream, borderRadius: 980, padding: 4 }}>
          {(['semaine', 'mois'] as const).map((m) => {
            const active = calMode === m
            return (
              <button
                key={m}
                onClick={() => setCalMode(m)}
                style={{
                  border: 'none',
                  cursor: 'pointer',
                  borderRadius: 980,
                  padding: '7px 16px',
                  fontSize: 13,
                  fontWeight: 600,
                  background: active ? ink : 'transparent',
                  color: active ? colors.onDark : dim,
                  transition: 'all 0.25s ease',
                }}
              >
                {m === 'semaine' ? 'Semaine' : 'Mois'}
              </button>
            )
          })}
        </div>
      </header>

      {calMode === 'semaine' && (
        <div style={{ background: colors.card, borderRadius: 24, boxShadow: '0 2px 14px rgba(93,72,49,0.08)', padding: 14 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {weekIso.map((iso, i) => {
              const sel = iso === selDate
              const isToday = iso === today
              return (
                <button
                  key={iso}
                  onClick={() => setSelDate(iso)}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 5,
                    padding: '12px 4px 10px',
                    border: 'none',
                    cursor: 'pointer',
                    borderRadius: 16,
                    background: sel ? ink : isToday ? colors.sand : 'transparent',
                    color: sel ? colors.onDark : ink,
                    transition: 'background 0.25s ease',
                  }}
                >
                  <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', opacity: 0.7 }}>
                    {WEEKDAY_LABELS[i]}
                  </span>
                  <span style={{ fontSize: 18, fontWeight: 600 }}>{Number(iso.slice(8))}</span>
                  <span style={{ display: 'flex', gap: 3, height: 5 }}>
                    {dotsFor(iso, sel, 3).map((c, k) => (
                      <span key={k} style={{ width: 5, height: 5, borderRadius: '50%', background: c }} />
                    ))}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {calMode === 'mois' && (
        <Card padding={20}>
          <div style={{ fontFamily: serif, fontSize: 20, marginBottom: 14 }}>{monthTitle(selDate)}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 6 }}>
            {WEEKDAY_LABELS.map((l) => (
              <div key={l} style={{ textAlign: 'center', fontSize: 11, fontWeight: 600, color: faint }}>
                {l}
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
            {grid.map((iso, i) => {
              if (!iso) return <div key={`b-${i}`} style={{ height: 52 }} />
              const sel = iso === selDate
              const isToday = iso === today
              return (
                <button
                  key={iso}
                  onClick={() => setSelDate(iso)}
                  style={{
                    height: 52,
                    border: 'none',
                    cursor: 'pointer',
                    borderRadius: 12,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                    background: sel ? ink : isToday ? colors.sand : 'transparent',
                    color: sel ? colors.onDark : ink,
                    transition: 'background 0.25s ease',
                  }}
                >
                  <span style={{ fontSize: 13.5, fontWeight: 600 }}>{Number(iso.slice(8))}</span>
                  <span style={{ display: 'flex', gap: 3, height: 4 }}>
                    {dotsFor(iso, sel, 3).map((c, k) => (
                      <span key={k} style={{ width: 4, height: 4, borderRadius: '50%', background: c }} />
                    ))}
                  </span>
                </button>
              )
            })}
          </div>
        </Card>
      )}

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: '0 4px' }}>
        {legendKeys.map((k) => {
          const t = tags[k]
          return (
            <span
              key={k}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12,
                fontWeight: 600,
                color: t.c,
                background: t.bg,
                borderRadius: 980,
                padding: '4px 11px',
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: t.c }} />
              {t.label}
            </span>
          )
        })}
      </div>

      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontFamily: serif, fontSize: 21 }}>{longDayMonth(selDate)}</div>
        </div>
        {selEvents.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {selEvents.map((e) => {
              const t = tags[e.tag]
              return (
                <div
                  key={e.id}
                  style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px', borderRadius: 16, background: colors.cardSoft }}
                >
                  <button
                    onClick={() => toggleEventDone(e.id)}
                    title={e.done ? 'Fait' : 'Marquer fait'}
                    style={{ width: 44, flexShrink: 0, fontSize: 12.5, fontWeight: 700, color: e.done ? '#71875F' : dim, border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', padding: 0 }}
                  >
                    {e.time || '—'}
                  </button>
                  <div style={{ width: 4, alignSelf: 'stretch', borderRadius: 4, background: t.c }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 600, textDecoration: e.done ? 'line-through' : 'none', color: e.done ? faint : ink }}>
                      {e.title}
                    </div>
                    {e.subtitle && <div style={{ fontSize: 12, color: faint, marginTop: 2 }}>{e.subtitle}</div>}
                  </div>
                  <span style={{ flexShrink: 0, fontSize: 11, fontWeight: 700, color: t.c, background: t.bg, borderRadius: 980, padding: '4px 10px' }}>
                    {t.label}
                  </span>
                  <TrashButton onClick={() => deleteEvent(e.id)} />
                </div>
              )
            })}
          </div>
        ) : (
          <div style={{ fontSize: 14, color: faint, padding: '4px 2px 12px' }}>Rien de prévu, journée libre.</div>
        )}
        <div style={{ marginTop: 12 }}>
          <AddButton label="Ajouter un événement" onClick={() => setAdding(true)} />
        </div>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 14 }}>
        <button className="lift" onClick={() => go('sport')} style={{ textAlign: 'left', border: 'none', cursor: 'pointer', background: '#DCEAE4', borderRadius: 20, padding: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4E948B' }}>
            Séance du jour
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 6, color: ink }}>
            {todayTraining ? todayTraining.title : 'Repos aujourd’hui'}
          </div>
          <div style={{ fontSize: 12.5, color: '#6E8A82', marginTop: 3 }}>
            {todayTraining ? (todayTraining.done ? 'Terminée' : `Prévue ${todayTraining.time}`) : 'Aucune séance planifiée'}
          </div>
        </button>

        <button className="lift" onClick={() => go('habitudes')} style={{ textAlign: 'left', border: 'none', cursor: 'pointer', background: '#E4EAD6', borderRadius: 20, padding: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#71875F' }}>
            Habitudes
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 6, color: ink }}>
            {doneCount} sur {habits.length} cochées
          </div>
          <div style={{ height: 6, borderRadius: 6, background: 'rgba(113,135,95,0.2)', marginTop: 10, overflow: 'hidden' }}>
            <div style={{ height: '100%', borderRadius: 6, background: '#71875F', width: habitsPct + '%', transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)' }} />
          </div>
        </button>

        <button className="lift" onClick={() => go('projets')} style={{ textAlign: 'left', border: 'none', cursor: 'pointer', background: '#ECE2D4', borderRadius: 20, padding: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#826752' }}>
            Prochain livrable
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 6, color: ink }}>
            {nextDeliverable ? nextDeliverable.title : 'Rien à l’horizon'}
          </div>
          <div style={{ fontSize: 12.5, color: faint, marginTop: 3 }}>
            {nextDeliverable ? `${relativeDayLabel(nextDeliverable.day)}${nextDeliverable.time ? ', ' + nextDeliverable.time : ''}` : '—'}
          </div>
        </button>
      </div>

      {adding && <AddEventModal defaultDay={selDate} onClose={() => setAdding(false)} onAdd={addEvent} />}
    </section>
  )
}

const TAG_OPTIONS: TagKey[] = ['nage', 'velo', 'course', 'pro', 'habit']

function AddEventModal({
  defaultDay,
  onClose,
  onAdd,
}: {
  defaultDay: string
  onClose: () => void
  onAdd: (e: { day: string; time: string; title: string; subtitle: string; tag: TagKey }) => void
}) {
  const [day, setDay] = useState(defaultDay)
  const [time, setTime] = useState('')
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [tag, setTag] = useState<TagKey>('pro')

  const save = () => {
    if (!title.trim()) return
    onAdd({ day, time, title: title.trim(), subtitle: subtitle.trim(), tag })
    onClose()
  }

  return (
    <Modal title="Nouvel événement" onClose={onClose}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <label style={labelStyle}>Titre</label>
          <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} style={fieldStyle} />
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Date</label>
            <input type="date" value={day} onChange={(e) => setDay(e.target.value)} style={fieldStyle} />
          </div>
          <div style={{ width: 120 }}>
            <label style={labelStyle}>Heure</label>
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} style={fieldStyle} />
          </div>
        </div>
        <div>
          <label style={labelStyle}>Détail</label>
          <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} style={fieldStyle} />
        </div>
        <div>
          <label style={labelStyle}>Catégorie</label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {TAG_OPTIONS.map((k) => {
              const t = tags[k]
              const active = tag === k
              return (
                <button
                  key={k}
                  onClick={() => setTag(k)}
                  style={{
                    border: active ? `1.5px solid ${t.c}` : `1.5px solid ${colors.sand}`,
                    cursor: 'pointer',
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: t.c,
                    background: active ? t.bg : 'transparent',
                    borderRadius: 980,
                    padding: '6px 12px',
                  }}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 4 }}>
          <button onClick={save} style={primaryBtnStyle(!title.trim())} disabled={!title.trim()}>
            Ajouter
          </button>
        </div>
      </div>
    </Modal>
  )
}
