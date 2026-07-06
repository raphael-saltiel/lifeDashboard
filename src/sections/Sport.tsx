import { colors, tags } from '../theme'
import { serif, Card, SectionHeader } from '../ui'
import { chargeBars, dayLabels, events, split } from '../data'

export function Sport() {
  const { ink, dim, faint } = colors

  // Sessions this week (swim/bike/run up to July 12).
  const weekSessions = events
    .filter((e) => ['nage', 'velo', 'course'].includes(e.ty) && e.d <= 12)
    .map((e) => {
      const done = e.d <= 6
      return {
        day: dayLabels[e.d - 6] + ' ' + e.d,
        title: e.title,
        dur: e.sub.split('·').pop()!.trim(),
        tag: done ? 'Faite' : tags[e.ty].label,
        tagC: done ? '#71875F' : tags[e.ty].c,
        tagBg: done ? '#E4EAD6' : tags[e.ty].bg,
        titleC: done ? faint : ink,
      }
    })

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both' }}
    >
      <SectionHeader
        eyebrow="Entraînement · Semaine 28"
        title="Triathlon"
        subtitle="Objectif : Triathlon M de Paris le 26 juillet, J−20."
      />

      <div style={{ background: '#DCEAE4', borderRadius: 24, padding: 24 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#4E948B',
          }}
        >
          Séance du jour · 06:45
        </div>
        <div style={{ fontFamily: serif, fontSize: 28, margin: '8px 0 6px' }}>Nage technique</div>
        <div style={{ fontSize: 14, color: '#5F7A72', lineHeight: 1.55, maxWidth: 520 }}>
          400 m souplesse · 6×50 m éducatifs · 3×400 m allure cible · 200 m récupération
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              background: 'rgba(255,255,255,0.7)',
              color: '#4E948B',
              borderRadius: 980,
              padding: '5px 12px',
            }}
          >
            2,4 km
          </span>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              background: 'rgba(255,255,255,0.7)',
              color: '#4E948B',
              borderRadius: 980,
              padding: '5px 12px',
            }}
          >
            1h00
          </span>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              background: ink,
              color: colors.onDark,
              borderRadius: 980,
              padding: '5px 12px',
            }}
          >
            Terminée
          </span>
        </div>
      </div>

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
            <div style={{ fontSize: 15, fontWeight: 700, color: '#4E948B' }}>10h15</div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 8,
              height: 110,
              marginTop: 18,
            }}
          >
            {chargeBars.map((b, i) => (
              <div
                key={i}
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
                    background: tags[b.ty].c,
                    height: Math.round((b.h / 3) * 100) + '%',
                    transition: 'height 0.6s cubic-bezier(0.22,1,0.36,1)',
                  }}
                />
                <div style={{ fontSize: 11, fontWeight: 600, color: i === 0 ? ink : faint }}>
                  {b.lab}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div style={{ fontFamily: serif, fontSize: 20, marginBottom: 18 }}>Répartition</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {split.map((s, i) => (
              <div key={i}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 13,
                    fontWeight: 600,
                    marginBottom: 6,
                  }}
                >
                  <span style={{ color: tags[s.ty].c }}>{s.label}</span>
                  <span style={{ color: dim }}>{s.h}</span>
                </div>
                <div
                  style={{
                    height: 10,
                    borderRadius: 8,
                    background: colors.sand,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      borderRadius: 8,
                      background: tags[s.ty].c,
                      width: s.pct,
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {weekSessions.map((s, i) => (
            <div
              key={i}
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
                {s.day}
              </div>
              <div style={{ flex: 1, minWidth: 0, fontSize: 14, fontWeight: 600, color: s.titleC }}>
                {s.title}
              </div>
              <span style={{ fontSize: 12, color: faint }}>{s.dur}</span>
              <span
                style={{
                  flexShrink: 0,
                  fontSize: 11,
                  fontWeight: 700,
                  color: s.tagC,
                  background: s.tagBg,
                  borderRadius: 980,
                  padding: '4px 10px',
                }}
              >
                {s.tag}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </section>
  )
}
