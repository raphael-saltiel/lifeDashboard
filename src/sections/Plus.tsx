import { colors } from '../theme'
import { serif, Icon } from '../ui'
import { icons, type Tab } from '../data'

interface Props {
  notesCount: number
  go: (t: Tab) => void
}

export function Plus({ notesCount, go }: Props) {
  const { faint } = colors

  const items: {
    id: Tab
    label: string
    sub: string
    d: string
    iconBg: string
    iconC: string
  }[] = [
    { id: 'finances', label: 'Finances', sub: 'Reste 1 720 € ce mois-ci', d: icons.fin, iconBg: '#EFE3CE', iconC: '#B08A3E' },
    { id: 'projets', label: 'Projets pro', sub: '3 missions actives, 1 bloquée', d: icons.pro, iconBg: '#ECE2D4', iconC: '#826752' },
    { id: 'notes', label: 'Brain dump', sub: `${notesCount} notes capturées`, d: icons.notes, iconBg: '#DCEAE4', iconC: '#4E948B' },
  ]

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both' }}
    >
      <header>
        <h1 style={{ fontFamily: serif, fontSize: 36, fontWeight: 400, margin: '6px 0 4px' }}>
          Et aussi
        </h1>
      </header>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {items.map((p) => (
          <button
            key={p.id}
            className="lift"
            onClick={() => go(p.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: 20,
              border: 'none',
              cursor: 'pointer',
              textAlign: 'left',
              background: colors.card,
              borderRadius: 20,
              boxShadow: '0 2px 14px rgba(93,72,49,0.08)',
            }}
          >
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                background: p.iconBg,
                color: p.iconC,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Icon d={p.d} size={22} />
            </span>
            <span style={{ flex: 1 }}>
              <span style={{ display: 'block', fontSize: 15.5, fontWeight: 700 }}>{p.label}</span>
              <span style={{ display: 'block', fontSize: 12.5, color: faint, marginTop: 2 }}>
                {p.sub}
              </span>
            </span>
            <Icon d="M9 6l6 6-6 6" size={18} width={2} color="#C9B99F" />
          </button>
        ))}
      </div>
    </section>
  )
}
