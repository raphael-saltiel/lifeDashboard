import { colors } from '../theme'
import { CenterPanel } from './CenterPanel'

const codeStyle = {
  display: 'block',
  background: colors.cardSoft,
  borderRadius: 12,
  padding: '10px 12px',
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 12.5,
  color: colors.ink,
  marginTop: 6,
  whiteSpace: 'pre-wrap' as const,
  wordBreak: 'break-all' as const,
}

/** Shown when Supabase env vars are missing. */
export function ConfigScreen() {
  return (
    <CenterPanel
      title="Connexion à ta base de données"
      subtitle="Cadence stocke tes données dans ton propre projet Supabase. Il reste une étape de configuration."
      maxWidth={480}
    >
      <ol style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: colors.dim, lineHeight: 1.7 }}>
        <li>
          Crée un projet gratuit sur{' '}
          <span style={{ color: colors.ink, fontWeight: 600 }}>supabase.com</span>.
        </li>
        <li>
          Dans le SQL Editor, exécute le contenu de{' '}
          <span style={{ color: colors.ink, fontWeight: 600 }}>supabase/schema.sql</span>.
        </li>
        <li>
          Copie <span style={{ color: colors.ink, fontWeight: 600 }}>.env.example</span> en{' '}
          <span style={{ color: colors.ink, fontWeight: 600 }}>.env</span> et renseigne :
          <code style={codeStyle}>
            VITE_SUPABASE_URL=...{'\n'}VITE_SUPABASE_ANON_KEY=...
          </code>
          <span style={{ display: 'block', marginTop: 6 }}>
            (Project Settings → API dans Supabase.)
          </span>
        </li>
        <li>
          Relance <span style={{ color: colors.ink, fontWeight: 600 }}>npm run dev</span>.
        </li>
      </ol>
      <div style={{ fontSize: 12.5, color: colors.faint, marginTop: 18, lineHeight: 1.5 }}>
        Le guide détaillé est dans <span style={{ fontWeight: 600 }}>SUPABASE_SETUP.md</span>.
      </div>
    </CenterPanel>
  )
}
