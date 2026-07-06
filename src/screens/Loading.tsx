import { colors } from '../theme'
import { serif } from '../ui'

export function Loading({ label = 'Cadence' }: { label?: string }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: colors.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: colors.ink,
      }}
    >
      <div style={{ fontFamily: serif, fontSize: 30, animation: 'fadeUp 1.1s ease-in-out infinite alternate' }}>
        {label}
      </div>
    </div>
  )
}
