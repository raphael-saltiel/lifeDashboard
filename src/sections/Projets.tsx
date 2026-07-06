import { colors, statuses } from '../theme'
import { Card, SectionHeader } from '../ui'
import { projets } from '../data'

export function Projets() {
  const { dim, faint } = colors

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both' }}
    >
      <SectionHeader
        eyebrow="Protiviti · 3 missions actives"
        title="Projets pro"
        subtitle="Les deadlines remontent automatiquement dans ton agenda."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: 14,
        }}
      >
        {projets.map((p) => {
          const st = statuses[p.s]
          return (
            <Card
              key={p.title}
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ fontSize: 15.5, fontWeight: 700 }}>{p.title}</div>
                  <div style={{ fontSize: 12.5, color: faint, marginTop: 3 }}>{p.client}</div>
                </div>
                <span
                  style={{
                    flexShrink: 0,
                    fontSize: 11,
                    fontWeight: 700,
                    color: st.c,
                    background: st.bg,
                    borderRadius: 980,
                    padding: '4px 11px',
                  }}
                >
                  {st.label}
                </span>
              </div>
              <div style={{ fontSize: 13, color: dim, lineHeight: 1.5 }}>{p.desc}</div>
              <div style={{ marginTop: 'auto' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 12,
                    fontWeight: 600,
                    color: dim,
                    marginBottom: 6,
                  }}
                >
                  <span>{p.deadline}</span>
                  <span>{p.pct} %</span>
                </div>
                <div
                  style={{ height: 8, borderRadius: 8, background: colors.sand, overflow: 'hidden' }}
                >
                  <div
                    style={{ height: '100%', borderRadius: 8, background: st.c, width: p.pct + '%' }}
                  />
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
