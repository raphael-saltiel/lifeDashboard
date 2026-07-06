import { colors } from '../theme'
import { CenterPanel } from './CenterPanel'
import { useData } from '../data/store'

/** First-run screen: seed realistic starter data, or start from a blank slate. */
export function Welcome({ onStartEmpty }: { onStartEmpty: () => void }) {
  const { seed, seeding } = useData()

  return (
    <CenterPanel
      title="Bienvenue dans ton espace"
      subtitle="Tu peux démarrer avec des exemples réalistes (habitudes, séances, notes, projets) que tu modifieras ensuite, ou partir d’une page blanche."
      maxWidth={440}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button
          className="dark-btn"
          disabled={seeding}
          onClick={() => seed()}
          style={{
            border: 'none',
            cursor: seeding ? 'default' : 'pointer',
            background: colors.ink,
            color: colors.onDark,
            borderRadius: 980,
            padding: '13px 18px',
            fontSize: 14.5,
            fontWeight: 600,
            opacity: seeding ? 0.6 : 1,
          }}
        >
          {seeding ? 'Préparation…' : 'Charger des exemples'}
        </button>
        <button
          className="ghost-btn"
          disabled={seeding}
          onClick={onStartEmpty}
          style={{
            border: 'none',
            cursor: 'pointer',
            background: 'transparent',
            color: colors.dim,
            borderRadius: 980,
            padding: '12px 18px',
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          Commencer vide
        </button>
      </div>
    </CenterPanel>
  )
}
