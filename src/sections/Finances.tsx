import { colors } from '../theme'
import { serif, Card, SectionHeader } from '../ui'
import { finCats } from '../data'

export function Finances() {
  const { dim, faint } = colors

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both' }}
    >
      <SectionHeader
        eyebrow="Budget · Juillet 2026"
        title="Finances"
        subtitle="Tu es dans les clous pour ce début de mois."
      />

      <div style={{ background: colors.cream, borderRadius: 24, padding: 24 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#A08040',
          }}
        >
          Reste à dépenser
        </div>
        <div style={{ fontFamily: serif, fontSize: 44, margin: '6px 0 2px' }}>1 720 €</div>
        <div style={{ fontSize: 13, color: dim }}>
          sur un budget de 3 200 € · 1 480 € dépensés
        </div>
        <div
          style={{
            height: 10,
            borderRadius: 8,
            background: 'rgba(255,255,255,0.65)',
            marginTop: 16,
            overflow: 'hidden',
          }}
        >
          <div style={{ height: '100%', borderRadius: 8, background: '#B08A3E', width: '46%' }} />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 11.5,
            color: faint,
            marginTop: 6,
          }}
        >
          <span>46 % utilisé</span>
          <span>Jour 6 sur 31</span>
        </div>
      </div>

      <Card>
        <div style={{ fontFamily: serif, fontSize: 20, marginBottom: 16 }}>
          Dépenses par catégorie
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {finCats.map((f) => (
            <div key={f.label}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 13.5,
                  fontWeight: 600,
                  marginBottom: 6,
                }}
              >
                <span>{f.label}</span>
                <span style={{ color: dim }}>
                  {f.spent} € / {f.cap} €
                </span>
              </div>
              <div
                style={{ height: 9, borderRadius: 8, background: colors.sand, overflow: 'hidden' }}
              >
                <div
                  style={{
                    height: '100%',
                    borderRadius: 8,
                    background: f.c,
                    width: Math.round((f.spent / f.cap) * 100) + '%',
                    transition: 'width 0.6s cubic-bezier(0.22,1,0.36,1)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </section>
  )
}
