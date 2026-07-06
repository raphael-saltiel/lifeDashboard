import { colors } from '../theme'
import { Card, SectionHeader } from '../ui'
import { useData } from '../data/store'
import { useAuth } from '../auth/AuthContext'
import { isLocal, LOCAL_STORAGE_KEY, usesAccounts } from '../lib/supabase'

function Segmented<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T
  options: { v: T; label: string }[]
  onChange: (v: T) => void
}) {
  return (
    <div style={{ display: 'flex', gap: 4, background: colors.cream, borderRadius: 980, padding: 4 }}>
      {options.map((o) => {
        const active = o.v === value
        return (
          <button
            key={o.v}
            onClick={() => onChange(o.v)}
            style={{
              border: 'none',
              cursor: 'pointer',
              borderRadius: 980,
              padding: '7px 16px',
              fontSize: 13,
              fontWeight: 600,
              background: active ? colors.ink : 'transparent',
              color: active ? colors.onDark : colors.dim,
            }}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
        padding: '14px 4px',
        flexWrap: 'wrap',
      }}
    >
      <span style={{ fontSize: 14.5, fontWeight: 600 }}>{label}</span>
      {children}
    </div>
  )
}

export function Reglages() {
  const { settings, updateSettings } = useData()
  const { user, signOut } = useAuth()

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both', maxWidth: 640 }}
    >
      <SectionHeader
        eyebrow={usesAccounts ? (user?.email ?? '') : 'Données sur cet appareil'}
        title="Réglages"
        subtitle={
          usesAccounts
            ? 'Tes préférences, synchronisées avec ton compte.'
            : 'Tes données sont stockées dans ce navigateur.'
        }
      />

      <Card padding="6px 18px">
        <Row label="Vue par défaut du calendrier">
          <Segmented
            value={settings.vue_par_defaut}
            options={[
              { v: 'semaine', label: 'Semaine' },
              { v: 'mois', label: 'Mois' },
            ]}
            onChange={(v) => updateSettings({ vue_par_defaut: v })}
          />
        </Row>
        <div style={{ height: 1, background: colors.sand }} />
        <Row label="Unité de glycémie">
          <Segmented
            value={settings.unite_glycemie}
            options={[
              { v: 'mmol/L', label: 'mmol/L' },
              { v: 'mg/dL', label: 'mg/dL' },
            ]}
            onChange={(v) => updateSettings({ unite_glycemie: v })}
          />
        </Row>
        <div style={{ height: 1, background: colors.sand }} />
        <Row label="Dexcom G6 connecté">
          <Segmented
            value={settings.dexcom_connecte ? 'on' : 'off'}
            options={[
              { v: 'on', label: 'Oui' },
              { v: 'off', label: 'Non' },
            ]}
            onChange={(v) => updateSettings({ dexcom_connecte: v === 'on' })}
          />
        </Row>
      </Card>

      {usesAccounts ? (
        <button
          onClick={() => signOut()}
          className="ghost-btn"
          style={{
            border: `1.5px solid ${colors.sand}`,
            cursor: 'pointer',
            background: colors.card,
            color: '#BA5F41',
            borderRadius: 16,
            padding: '13px 18px',
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          Se déconnecter
        </button>
      ) : isLocal ? (
        <button
          onClick={() => {
            if (confirm('Effacer toutes tes données de cet appareil ? Cette action est irréversible.')) {
              localStorage.removeItem(LOCAL_STORAGE_KEY)
              location.reload()
            }
          }}
          className="ghost-btn"
          style={{
            border: `1.5px solid ${colors.sand}`,
            cursor: 'pointer',
            background: colors.card,
            color: '#BA5F41',
            borderRadius: 16,
            padding: '13px 18px',
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          Effacer mes données
        </button>
      ) : null}
    </section>
  )
}
