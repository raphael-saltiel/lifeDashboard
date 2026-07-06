import { colors } from '../theme'
import { serif, Card, SectionHeader } from '../ui'
import { habitDefs, heatColors, heatValues, type HabitKey } from '../data'

interface Props {
  habits: Record<HabitKey, boolean>
  toggle: (k: HabitKey) => void
  doneLab: string
}

export function Habitudes({ habits, toggle, doneLab }: Props) {
  const { ink, faint } = colors

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both' }}
    >
      <SectionHeader
        eyebrow={<>Aujourd’hui · {doneLab}</>}
        title="Habitudes"
        subtitle="Un tap pour cocher. Les séries se construisent un jour à la fois."
      />

      <Card padding={12}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {habitDefs.map((h) => {
            const on = habits[h.k]
            const streakLab = (on ? h.streak + 1 : h.streak) + ' j de série'
            return (
              <button
                key={h.k}
                className="habit-row"
                onClick={() => toggle(h.k)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '14px 12px',
                  border: 'none',
                  cursor: 'pointer',
                  background: 'transparent',
                  borderRadius: 16,
                  textAlign: 'left',
                }}
              >
                <span
                  style={{
                    width: 28,
                    height: 28,
                    flexShrink: 0,
                    borderRadius: '50%',
                    border: `2px solid ${on ? '#71875F' : colors.crust}`,
                    background: on ? '#71875F' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)',
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    style={{
                      fill: 'none',
                      stroke: colors.card,
                      strokeWidth: 3.2,
                      strokeLinecap: 'round',
                      strokeLinejoin: 'round',
                      opacity: on ? 1 : 0,
                    }}
                  >
                    <path d="M5 13l4 4 10-11" />
                  </svg>
                </span>
                <span style={{ flex: 1, fontSize: 15, fontWeight: 600, color: on ? faint : ink }}>
                  {h.name}
                </span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#71875F',
                    background: '#E4EAD6',
                    borderRadius: 980,
                    padding: '4px 11px',
                  }}
                >
                  {streakLab}
                </span>
              </button>
            )
          })}
        </div>
      </Card>

      <Card>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: 16,
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <div style={{ fontFamily: serif, fontSize: 20 }}>Juin en rétrospective</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#71875F' }}>87 % de régularité</div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: 5,
            maxWidth: 340,
          }}
        >
          {heatValues.map((v, i) => (
            <div
              key={i}
              title={`${i + 1} juin : ${v} habitude${v > 1 ? 's' : ''} sur 3`}
              style={{ aspectRatio: '1', borderRadius: 7, background: heatColors[v] }}
            />
          ))}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            marginTop: 14,
            fontSize: 11.5,
            color: faint,
          }}
        >
          <span>Moins</span>
          {heatColors.map((c) => (
            <span key={c} style={{ width: 12, height: 12, borderRadius: 4, background: c }} />
          ))}
          <span>Plus</span>
        </div>
      </Card>
    </section>
  )
}
