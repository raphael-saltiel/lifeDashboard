import { useState } from 'react'
import { colors } from '../theme'
import { CenterPanel } from '../screens/CenterPanel'
import { useAuth } from './AuthContext'

const inputStyle = {
  width: '100%',
  boxSizing: 'border-box' as const,
  border: `1.5px solid ${colors.sand}`,
  outline: 'none',
  background: colors.card,
  borderRadius: 14,
  padding: '12px 14px',
  fontSize: 14.5,
  color: colors.ink,
}

export function AuthScreen() {
  const { signIn, signUp } = useAuth()
  const [mode, setMode] = useState<'in' | 'up'>('in')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErr(null)
    setMsg(null)
    setBusy(true)
    if (mode === 'in') {
      const { error } = await signIn(email, password)
      if (error) setErr(error)
    } else {
      const { error, needsConfirm } = await signUp(email, password)
      if (error) setErr(error)
      else if (needsConfirm)
        setMsg('Compte créé. Vérifie ta boîte mail pour confirmer, puis connecte-toi.')
    }
    setBusy(false)
  }

  return (
    <CenterPanel
      title={mode === 'in' ? 'Content de te revoir' : 'Crée ton espace'}
      subtitle={
        mode === 'in'
          ? 'Connecte-toi pour retrouver ton dashboard.'
          : 'Un compte, et tout te suit d’un appareil à l’autre.'
      }
    >
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <input
          type="email"
          required
          autoComplete="email"
          placeholder="Adresse e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          required
          minLength={6}
          autoComplete={mode === 'in' ? 'current-password' : 'new-password'}
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        {err && <div style={{ fontSize: 13, color: '#BA5F41', lineHeight: 1.4 }}>{err}</div>}
        {msg && <div style={{ fontSize: 13, color: '#71875F', lineHeight: 1.4 }}>{msg}</div>}

        <button
          type="submit"
          className="dark-btn"
          disabled={busy}
          style={{
            border: 'none',
            cursor: busy ? 'default' : 'pointer',
            background: colors.ink,
            color: colors.onDark,
            borderRadius: 980,
            padding: '12px 18px',
            fontSize: 14.5,
            fontWeight: 600,
            opacity: busy ? 0.6 : 1,
            marginTop: 4,
          }}
        >
          {busy ? '…' : mode === 'in' ? 'Se connecter' : 'Créer mon compte'}
        </button>
      </form>

      <button
        onClick={() => {
          setMode(mode === 'in' ? 'up' : 'in')
          setErr(null)
          setMsg(null)
        }}
        style={{
          border: 'none',
          background: 'transparent',
          cursor: 'pointer',
          color: colors.dim,
          fontSize: 13,
          fontWeight: 600,
          marginTop: 16,
          padding: 0,
        }}
      >
        {mode === 'in' ? 'Pas encore de compte ? Créer un compte' : 'Déjà un compte ? Se connecter'}
      </button>
    </CenterPanel>
  )
}
