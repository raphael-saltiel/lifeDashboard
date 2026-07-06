import { colors, tags } from '../theme'
import { serif, Card, SectionHeader } from '../ui'
import { useData } from '../data/store'
import { trainingWeek } from '../data/derive'
import { isoWeekNumber, shortDayNum, todayISO, weekDates } from '../lib/dates'

export function Sport() {
  const { events, toggleEventDone } = useData()
  const { ink, dim, faint } = colors

  const week = weekDates(todayISO())
  const t = trainingWeek(events, week)
  const maxDay = Math.max(1, ...t.dayBars.map((b) => b.count))
  const today = t.todaySession

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both' }}
    >
      <SectionHeader
        eyebrow={`Entraînement · Semaine ${isoWeekNumber(todayISO())}`}
        title="Triathlon"
        subtitle={`${t.totalSessions} séance${t.totalSessions > 1 ? 's' : ''} planifiée${
          t.totalSessions > 1 ? 's' : ''
        } cette semaine.`}
      />

      {today ? (
        <div style={{ background: tags[today.tag].bg, borderRadius: 24, padding: 24 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: tags[today.tag].c,
            }}
          >
            Séance du jour · {today.time}
          </div>
          <div style={{ fontFamily: serif, fontSize: 28, margin: '8px 0 6px' }}>{today.title}</div>
          <div style={{ fontSize: 14, color: '#5F7A72', lineHeight: 1.55, maxWidth: 520 }}>
            {today.subtitle || 'Séance planifiée'}
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                background: 'rgba(255,255,255,0.7)',
                color: tags[today.tag].c,
                borderRadius: 980,
                padding: '5px 12px',
              }}
            >
              {tags[today.tag].label}
            </span>
            <button
              onClick={() => toggleEventDone(today.id)}
              style={{
                border: 'none',
                cursor: 'pointer',
                fontSize: 12,
                fontWeight: 700,
                background: today.done ? ink : 'rgba(255,255,255,0.7)',
                color: today.done ? colors.onDark : tags[today.tag].c,
                borderRadius: 980,
                padding: '5px 12px',
              }}
            >
              {today.done ? 'Terminée' : 'Marquer terminée'}
            </button>
          </div>
        </div>
      ) : (
        <Card>
          <div style={{ fontFamily: serif, fontSize: 20 }}>Pas de séance aujourd’hui</div>
          <div style={{ fontSize: 13.5, color: dim, marginTop: 4 }}>
            Ajoute une séance depuis l’agenda (nage, vélo ou course) pour la voir apparaître ici.
          </div>
        </Card>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: 14,
        }}
      >
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div style={{ fontFamily: serif, fontSize: 20 }}>Charge de la semaine</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#4E948B' }}>
              {t.totalSessions} séance{t.totalSessions > 1 ? 's' : ''}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 110, marginTop: 18 }}>
            {t.dayBars.map((b) => {
              const isToday = b.iso === todayISO()
              return (
                <div
                  key={b.iso}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 6,
                    height: '100%',
                    justifyContent: 'flex-end',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      maxWidth: 30,
                      borderRadius: '8px 8px 4px 4px',
                      background: b.count ? '#4E948B' : colors.sand,
                      height: `${Math.max(6, (b.count / maxDay) * 100)}%`,
                      transition: 'height 0.6s cubic-bezier(0.22,1,0.36,1)',
                    }}
                  />
                  <div style={{ fontSize: 11, fontWeight: 600, color: isToday ? ink : faint }}>{b.label}</div>
                </div>
              )
            })}
          </div>
        </Card>

        <Card>
          <div style={{ fontFamily: serif, fontSize: 20, marginBottom: 18 }}>Répartition</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {t.byDiscipline.map((s) => (
              <div key={s.tag}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 13,
                    fontWeight: 600,
                    marginBottom: 6,
                  }}
                >
                  <span style={{ color: tags[s.tag].c }}>{tags[s.tag].label}</span>
                  <span style={{ color: dim }}>
                    {s.count} séance{s.count > 1 ? 's' : ''}
                  </span>
                </div>
                <div style={{ height: 10, borderRadius: 8, background: colors.sand, overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      borderRadius: 8,
                      background: tags[s.tag].c,
                      width: s.pct + '%',
                      transition: 'width 0.6s cubic-bezier(0.22,1,0.36,1)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <div style={{ fontFamily: serif, fontSize: 20, marginBottom: 14 }}>Séances de la semaine</div>
        {t.sessions.length === 0 ? (
          <div style={{ fontSize: 14, color: faint, padding: '4px 2px' }}>
            Aucune séance planifiée cette semaine.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {t.sessions.map((s) => (
              <div
                key={s.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '11px 14px',
                  borderRadius: 16,
                  background: colors.cardSoft,
                }}
              >
                <div style={{ width: 52, flexShrink: 0, fontSize: 12.5, fontWeight: 700, color: dim }}>
                  {shortDayNum(s.day)}
                </div>
                <div style={{ flex: 1, minWidth: 0, fontSize: 14, fontWeight: 600, color: s.done ? faint : ink }}>
                  {s.title}
                </div>
                <button
                  onClick={() => toggleEventDone(s.id)}
                  style={{
                    flexShrink: 0,
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 11,
                    fontWeight: 700,
                    color: s.done ? '#71875F' : tags[s.tag].c,
                    background: s.done ? '#E4EAD6' : tags[s.tag].bg,
                    borderRadius: 980,
                    padding: '4px 10px',
                  }}
                >
                  {s.done ? 'Faite' : tags[s.tag].label}
                </button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </section>
  )
}
