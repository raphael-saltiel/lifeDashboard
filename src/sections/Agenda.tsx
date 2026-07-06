import { colors, tags } from '../theme'
import { serif, Card } from '../ui'
import { dayLabels, events, formatSelectedDay, type Tab, TODAY } from '../data'

interface Props {
  calMode: 'semaine' | 'mois'
  setCalMode: (m: 'semaine' | 'mois') => void
  selDay: number
  setSelDay: (d: number) => void
  habitsDoneLab: string
  habitsPct: string
  go: (t: Tab) => void
}

const legendKeys = ['nage', 'velo', 'course', 'pro', 'habit'] as const

export function Agenda({
  calMode,
  setCalMode,
  selDay,
  setSelDay,
  habitsDoneLab,
  habitsPct,
  go,
}: Props) {
  const { ink, dim, faint } = colors
  const selEvents = events.filter((e) => e.d === selDay)

  const dotsFor = (day: number, sel: boolean, max: number) =>
    events
      .filter((e) => e.d === day)
      .slice(0, max)
      .map((e) => (sel ? colors.onDark : tags[e.ty].c))

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both' }}
    >
      <header
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: faint,
            }}
          >
            Lundi 6 juillet 2026
          </div>
          <h1 style={{ fontFamily: serif, fontSize: 36, fontWeight: 400, margin: '6px 0 4px' }}>
            Bonjour
          </h1>
          <div style={{ fontSize: 14, color: dim }}>
            5 séances et 2 livrables cette semaine, bien dosée.
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            gap: 4,
            background: colors.cream,
            borderRadius: 980,
            padding: 4,
          }}
        >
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
            {dayLabels.map((lab, i) => {
              const num = TODAY + i
              const sel = num === selDay
              const today = num === TODAY
              return (
                <button
                  key={lab}
                  onClick={() => setSelDay(num)}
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
                    background: sel ? ink : today ? colors.sand : 'transparent',
                    color: sel ? colors.onDark : ink,
                    transition: 'background 0.25s ease',
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      opacity: 0.7,
                    }}
                  >
                    {lab}
                  </span>
                  <span style={{ fontSize: 18, fontWeight: 600 }}>{num}</span>
                  <span style={{ display: 'flex', gap: 3, height: 5 }}>
                    {dotsFor(num, sel, 3).map((c, k) => (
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
          <div style={{ fontFamily: serif, fontSize: 20, marginBottom: 14 }}>Juillet 2026</div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: 4,
              marginBottom: 6,
            }}
          >
            {dayLabels.map((l) => (
              <div key={l} style={{ textAlign: 'center', fontSize: 11, fontWeight: 600, color: faint }}>
                {l}
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
            {/* July 2026 starts on a Wednesday → two leading blanks */}
            {[0, 1].map((i) => (
              <div key={`blank-${i}`} style={{ height: 52 }} />
            ))}
            {Array.from({ length: 31 }, (_, idx) => idx + 1).map((d) => {
              const sel = d === selDay
              const today = d === TODAY
              return (
                <button
                  key={d}
                  onClick={() => setSelDay(d)}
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
                    background: sel ? ink : today ? colors.sand : 'transparent',
                    color: sel ? colors.onDark : ink,
                    transition: 'background 0.25s ease',
                  }}
                >
                  <span style={{ fontSize: 13.5, fontWeight: 600 }}>{d}</span>
                  <span style={{ display: 'flex', gap: 3, height: 4 }}>
                    {dotsFor(d, sel, 3).map((c, k) => (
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
        <div style={{ fontFamily: serif, fontSize: 21, marginBottom: 14 }}>
          {formatSelectedDay(selDay)}
        </div>
        {selEvents.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {selEvents.map((e, i) => {
              const t = tags[e.ty]
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '12px 14px',
                    borderRadius: 16,
                    background: colors.cardSoft,
                  }}
                >
                  <div style={{ width: 44, flexShrink: 0, fontSize: 12.5, fontWeight: 700, color: dim }}>
                    {e.t}
                  </div>
                  <div style={{ width: 4, alignSelf: 'stretch', borderRadius: 4, background: t.c }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 600 }}>{e.title}</div>
                    <div style={{ fontSize: 12, color: faint, marginTop: 2 }}>{e.sub}</div>
                  </div>
                  <span
                    style={{
                      flexShrink: 0,
                      fontSize: 11,
                      fontWeight: 700,
                      color: t.c,
                      background: t.bg,
                      borderRadius: 980,
                      padding: '4px 10px',
                    }}
                  >
                    {t.label}
                  </span>
                </div>
              )
            })}
          </div>
        ) : (
          <div style={{ fontSize: 14, color: faint, padding: '8px 2px' }}>
            Rien de prévu, journée libre.
          </div>
        )}
      </Card>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: 14,
        }}
      >
        <button
          className="lift"
          onClick={() => go('sport')}
          style={{
            textAlign: 'left',
            border: 'none',
            cursor: 'pointer',
            background: '#DCEAE4',
            borderRadius: 20,
            padding: 18,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#4E948B',
            }}
          >
            Séance du jour
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 6, color: ink }}>
            Nage technique · 2,4 km
          </div>
          <div style={{ fontSize: 12.5, color: '#6E8A82', marginTop: 3 }}>
            Terminée ce matin, 06:45
          </div>
        </button>

        <button
          className="lift"
          onClick={() => go('habitudes')}
          style={{
            textAlign: 'left',
            border: 'none',
            cursor: 'pointer',
            background: '#E4EAD6',
            borderRadius: 20,
            padding: 18,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#71875F',
            }}
          >
            Habitudes
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 6, color: ink }}>
            {habitsDoneLab} cochées
          </div>
          <div
            style={{
              height: 6,
              borderRadius: 6,
              background: 'rgba(113,135,95,0.2)',
              marginTop: 10,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                borderRadius: 6,
                background: '#71875F',
                width: habitsPct,
                transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)',
              }}
            />
          </div>
        </button>

        <button
          className="lift"
          onClick={() => go('projets')}
          style={{
            textAlign: 'left',
            border: 'none',
            cursor: 'pointer',
            background: '#ECE2D4',
            borderRadius: 20,
            padding: 18,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#826752',
            }}
          >
            Prochain livrable
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 6, color: ink }}>
            Cartographie des risques Valmy
          </div>
          <div style={{ fontSize: 12.5, color: faint, marginTop: 3 }}>Demain, 18:00</div>
        </button>
      </div>
    </section>
  )
}
