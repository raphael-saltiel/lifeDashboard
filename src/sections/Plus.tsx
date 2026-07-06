import { colors } from '../theme'
import { serif, Icon } from '../ui'
import { icons, type Tab } from '../data'
import { useData } from '../data/store'

interface Props {
  go: (t: Tab) => void
}

const gear =
  'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z'

export function Plus({ go }: Props) {
  const { faint } = colors
  const { budget, categories, projects, notes } = useData()

  const spent = categories.reduce((s, c) => s + Number(c.spent), 0)
  const remaining = (budget?.total ?? 0) - spent
  const active = projects.filter((p) => p.status !== 'fini').length

  const items: { id: Tab; label: string; sub: string; d: string; iconBg: string; iconC: string }[] = [
    { id: 'finances', label: 'Finances', sub: `Reste ${remaining.toLocaleString('fr-FR')} € ce mois-ci`, d: icons.fin, iconBg: '#EFE3CE', iconC: '#B08A3E' },
    { id: 'projets', label: 'Projets pro', sub: `${active} mission${active > 1 ? 's' : ''} active${active > 1 ? 's' : ''}`, d: icons.pro, iconBg: '#ECE2D4', iconC: '#826752' },
    { id: 'notes', label: 'Brain dump', sub: `${notes.length} note${notes.length > 1 ? 's' : ''} capturée${notes.length > 1 ? 's' : ''}`, d: icons.notes, iconBg: '#DCEAE4', iconC: '#4E948B' },
    { id: 'reglages', label: 'Réglages', sub: 'Préférences et compte', d: gear, iconBg: '#F0E6D3', iconC: '#8C7B69' },
  ]

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both' }}
    >
      <header>
        <h1 style={{ fontFamily: serif, fontSize: 36, fontWeight: 400, margin: '6px 0 4px' }}>Et aussi</h1>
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
              <span style={{ display: 'block', fontSize: 12.5, color: faint, marginTop: 2 }}>{p.sub}</span>
            </span>
            <Icon d="M9 6l6 6-6 6" size={18} width={2} color="#C9B99F" />
          </button>
        ))}
      </div>
    </section>
  )
}
