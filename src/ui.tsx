import type { CSSProperties, ReactNode } from 'react'
import { cardShadow, colors } from './theme'

export const serif = "'Instrument Serif', serif"
export const sans = "'Figtree', sans-serif"

interface IconProps {
  d: string
  size?: number
  width?: number
  color?: string
  style?: CSSProperties
}

/** Stroke-only 24x24 icon, matching the prototype's SVG conventions. */
export function Icon({ d, size = 20, width = 1.9, color = 'currentColor', style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={{
        fill: 'none',
        stroke: color,
        strokeWidth: width,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        flexShrink: 0,
        ...style,
      }}
    >
      <path d={d} />
    </svg>
  )
}

/** Raised cream card surface used throughout the app. */
export function Card({
  children,
  style,
  padding = 22,
}: {
  children: ReactNode
  style?: CSSProperties
  padding?: number | string
}) {
  return (
    <div
      style={{
        background: colors.card,
        borderRadius: 24,
        boxShadow: cardShadow,
        padding,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/** Section eyebrow + serif title + subtitle header block. */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  right,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  right?: ReactNode
}) {
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 12,
        flexWrap: 'wrap',
      }}
    >
      <div>
        {eyebrow && (
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: colors.faint,
            }}
          >
            {eyebrow}
          </div>
        )}
        <h1
          style={{
            fontFamily: serif,
            fontSize: 36,
            fontWeight: 400,
            margin: '6px 0 4px',
          }}
        >
          {title}
        </h1>
        {subtitle && <div style={{ fontSize: 14, color: colors.dim }}>{subtitle}</div>}
      </div>
      {right}
    </header>
  )
}
