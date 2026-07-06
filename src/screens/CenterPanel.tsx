import type { ReactNode } from 'react'
import { colors } from '../theme'
import { serif } from '../ui'

/** Full-screen warm backdrop with a centered card — used by config / auth / welcome. */
export function CenterPanel({
  title,
  subtitle,
  children,
  maxWidth = 420,
}: {
  title: ReactNode
  subtitle?: ReactNode
  children: ReactNode
  maxWidth?: number
}) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: colors.bg,
        color: colors.ink,
        fontFamily: "'Figtree', sans-serif",
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth,
          background: colors.card,
          borderRadius: 28,
          boxShadow: '0 12px 40px rgba(93,72,49,0.14)',
          padding: '34px 30px',
        }}
      >
        <div style={{ fontFamily: serif, fontSize: 34, lineHeight: 1.05 }}>Cadence</div>
        <div
          style={{
            fontFamily: serif,
            fontSize: 22,
            color: colors.ink,
            marginTop: 18,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div style={{ fontSize: 13.5, color: colors.dim, lineHeight: 1.55, marginTop: 6 }}>
            {subtitle}
          </div>
        )}
        <div style={{ marginTop: 22 }}>{children}</div>
      </div>
    </div>
  )
}
