import { colors } from '../theme'
import { serif, Card, SectionHeader } from '../ui'

interface Props {
  dexcomOn: boolean
  connect: () => void
  glucoseNow: string
  glucoseAvg: string
  glucoseUnit: string
}

const connectedChip = (
  <span
    style={{
      fontSize: 11,
      fontWeight: 700,
      color: '#71875F',
      background: '#E4EAD6',
      borderRadius: 980,
      padding: '4px 11px',
    }}
  >
    Connecté
  </span>
)

export function Sante({ dexcomOn, connect, glucoseNow, glucoseAvg, glucoseUnit }: Props) {
  const { ink, dim, faint } = colors

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both' }}
    >
      <SectionHeader
        eyebrow="Nuit du 5 au 6 juillet"
        title="Santé"
        subtitle="Bonne récupération, feu vert pour la séance de demain."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 14,
          alignItems: 'start',
        }}
      >
        {/* ---- Whoop ---- */}
        <Card>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 18,
            }}
          >
            <div style={{ fontFamily: serif, fontSize: 20 }}>Whoop</div>
            {connectedChip}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ position: 'relative', width: 96, height: 96, flexShrink: 0 }}>
              <svg width="96" height="96" viewBox="0 0 96 96">
                <circle cx="48" cy="48" r="40" style={{ fill: 'none', stroke: colors.sand, strokeWidth: 9 }} />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  transform="rotate(-90 48 48)"
                  style={{
                    fill: 'none',
                    stroke: '#71875F',
                    strokeWidth: 9,
                    strokeLinecap: 'round',
                    strokeDasharray: 251.3,
                    strokeDashoffset: 80.4,
                  }}
                />
              </svg>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: 22, fontWeight: 700 }}>
                  68<span style={{ fontSize: 13 }}>%</span>
                </span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 600 }}>Récupération</div>
              <div style={{ fontSize: 12.5, color: dim, lineHeight: 1.5, marginTop: 3 }}>
                Zone verte. Ton corps a bien absorbé la sortie longue de samedi.
              </div>
            </div>
          </div>

          <div style={{ marginTop: 20 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 7,
              }}
            >
              <span>Sommeil</span>
              <span style={{ color: dim }}>7h12</span>
            </div>
            <div style={{ display: 'flex', height: 12, borderRadius: 8, overflow: 'hidden', gap: 2 }}>
              <div style={{ width: '23%', background: '#826752' }} />
              <div style={{ width: '26%', background: '#C57F76' }} />
              <div style={{ width: '51%', background: '#E8D5BE' }} />
            </div>
            <div
              style={{
                display: 'flex',
                gap: 14,
                marginTop: 8,
                fontSize: 11.5,
                color: faint,
                flexWrap: 'wrap',
              }}
            >
              {[
                { c: '#826752', label: 'Profond 1h38' },
                { c: '#C57F76', label: 'Paradoxal 1h51' },
                { c: '#E8D5BE', label: 'Léger 3h43' },
              ].map((s) => (
                <span key={s.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.c }} />
                  {s.label}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
            <div style={{ flex: 1, background: colors.cardSoft, borderRadius: 16, padding: 14 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: faint,
                }}
              >
                VFC
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, margin: '4px 0 6px' }}>
                62 <span style={{ fontSize: 12, fontWeight: 600, color: dim }}>ms</span>
              </div>
              <svg width="100%" height="26" viewBox="0 0 140 26" preserveAspectRatio="none">
                <polyline
                  points="0,20 20,17 40,19 60,13 80,15 100,9 120,12 140,6"
                  style={{
                    fill: 'none',
                    stroke: '#C57F76',
                    strokeWidth: 2,
                    strokeLinecap: 'round',
                    strokeLinejoin: 'round',
                  }}
                />
              </svg>
              <div style={{ fontSize: 11.5, color: '#71875F', fontWeight: 600, marginTop: 4 }}>
                +8 ms vs moyenne 7 j
              </div>
            </div>
            <div style={{ flex: 1, background: colors.cardSoft, borderRadius: 16, padding: 14 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: faint,
                }}
              >
                FC repos
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, margin: '4px 0 6px' }}>
                46 <span style={{ fontSize: 12, fontWeight: 600, color: dim }}>bpm</span>
              </div>
              <div style={{ fontSize: 11.5, color: dim, lineHeight: 1.45 }}>
                Stable sur les 7 derniers jours
              </div>
            </div>
          </div>
        </Card>

        {/* ---- Dexcom ---- */}
        {!dexcomOn ? (
          <Card
            padding="40px 24px"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: 6,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: '#F2DCD0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 8,
              }}
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                style={{
                  fill: 'none',
                  stroke: '#BA5F41',
                  strokeWidth: 1.9,
                  strokeLinecap: 'round',
                  strokeLinejoin: 'round',
                }}
              >
                <path d="M12 2.7c3.5 4.2 6.3 7.6 6.3 11a6.3 6.3 0 1 1-12.6 0c0-3.4 2.8-6.8 6.3-11z" />
              </svg>
            </div>
            <div style={{ fontFamily: serif, fontSize: 22 }}>Dexcom G6</div>
            <div style={{ fontSize: 13.5, color: dim, lineHeight: 1.55, maxWidth: 300 }}>
              Connecte ton capteur pour suivre ta glycémie en continu, avec la plage cible
              directement sur la courbe.
            </div>
            <button
              className="scale-btn"
              onClick={connect}
              style={{
                marginTop: 14,
                border: 'none',
                cursor: 'pointer',
                background: ink,
                color: colors.onDark,
                borderRadius: 980,
                padding: '11px 22px',
                fontSize: 13.5,
                fontWeight: 600,
              }}
            >
              Connecter Dexcom G6
            </button>
          </Card>
        ) : (
          <Card>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 18,
              }}
            >
              <div style={{ fontFamily: serif, fontSize: 20 }}>Dexcom G6</div>
              {connectedChip}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 34, fontWeight: 700 }}>{glucoseNow}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: dim }}>{glucoseUnit}</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                style={{
                  fill: 'none',
                  stroke: '#71875F',
                  strokeWidth: 2.2,
                  strokeLinecap: 'round',
                  strokeLinejoin: 'round',
                  alignSelf: 'center',
                }}
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </div>
            <div style={{ fontSize: 12.5, color: dim, marginTop: 2 }}>Stable, dans la plage cible</div>
            <div style={{ position: 'relative', marginTop: 18 }}>
              <svg
                width="100%"
                height="110"
                viewBox="0 0 300 110"
                preserveAspectRatio="none"
                style={{ display: 'block' }}
              >
                <rect x="0" y="30" width="300" height="46" rx="8" style={{ fill: '#E4EAD6', opacity: 0.55 }} />
                <path
                  d="M0,58 C20,52 35,40 55,46 S90,72 115,64 S150,38 175,44 S215,70 240,62 S280,50 300,55"
                  style={{ fill: 'none', stroke: '#BA5F41', strokeWidth: 2.5, strokeLinecap: 'round' }}
                />
                <circle cx="300" cy="55" r="4.5" style={{ fill: '#BA5F41' }} />
              </svg>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 11,
                  color: faint,
                  marginTop: 6,
                }}
              >
                <span>06:00</span>
                <span>09:00</span>
                <span>12:00</span>
                <span>15:00</span>
                <span>Maintenant</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
              <div style={{ flex: 1, background: colors.cardSoft, borderRadius: 16, padding: 14 }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: faint,
                  }}
                >
                  Dans la cible
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>
                  82 <span style={{ fontSize: 12, fontWeight: 600, color: dim }}>%</span>
                </div>
              </div>
              <div style={{ flex: 1, background: colors.cardSoft, borderRadius: 16, padding: 14 }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: faint,
                  }}
                >
                  Moyenne 24 h
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>
                  {glucoseAvg} <span style={{ fontSize: 12, fontWeight: 600, color: dim }}>{glucoseUnit}</span>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </section>
  )
}
