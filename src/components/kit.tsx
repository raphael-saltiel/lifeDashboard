import type { CSSProperties, ReactNode } from 'react'
import { colors } from '../theme'
import { serif, Icon } from '../ui'

export const ICON_TRASH =
  'M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m2 0v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6'
export const ICON_PLUS = 'M12 5v14M5 12h14'
export const ICON_X = 'M6 6l12 12M18 6L6 18'

/** Small round trash button revealed on rows. */
export function TrashButton({ onClick, title = 'Supprimer' }: { onClick: () => void; title?: string }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="ghost-btn"
      style={{
        border: 'none',
        cursor: 'pointer',
        background: 'transparent',
        color: colors.faint,
        borderRadius: 10,
        width: 30,
        height: 30,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Icon d={ICON_TRASH} size={16} width={1.8} />
    </button>
  )
}

/** Dashed "＋ label" button to add a new item. */
export function AddButton({
  label,
  onClick,
  style,
}: {
  label: string
  onClick: () => void
  style?: CSSProperties
}) {
  return (
    <button
      onClick={onClick}
      className="ghost-btn"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        width: '100%',
        border: `1.5px dashed ${colors.crust}`,
        cursor: 'pointer',
        background: 'transparent',
        color: colors.dim,
        borderRadius: 16,
        padding: '12px 14px',
        fontSize: 13.5,
        fontWeight: 600,
        ...style,
      }}
    >
      <Icon d={ICON_PLUS} size={16} width={2.2} />
      {label}
    </button>
  )
}

/** Centered modal dialog matching the quick-note overlay styling. */
export function Modal({
  title,
  children,
  onClose,
  maxWidth = 460,
}: {
  title: ReactNode
  children: ReactNode
  onClose: () => void
  maxWidth?: number
}) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(62,51,42,0.38)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        animation: 'fadeUp 0.25s ease both',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth,
          background: colors.card,
          borderRadius: 24,
          boxShadow: '0 20px 60px rgba(62,51,42,0.3)',
          padding: 22,
          maxHeight: '86vh',
          overflowY: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
          }}
        >
          <div style={{ fontFamily: serif, fontSize: 22 }}>{title}</div>
          <button
            onClick={onClose}
            className="ghost-btn"
            style={{
              border: 'none',
              cursor: 'pointer',
              background: 'transparent',
              color: colors.dim,
              borderRadius: 10,
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon d={ICON_X} size={18} width={2} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export const fieldStyle: CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  border: `1.5px solid ${colors.sand}`,
  outline: 'none',
  background: colors.card,
  borderRadius: 12,
  padding: '10px 12px',
  fontSize: 14,
  color: colors.ink,
}

export const labelStyle: CSSProperties = {
  fontSize: 11.5,
  fontWeight: 700,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  color: colors.faint,
  marginBottom: 5,
  display: 'block',
}

export function primaryBtnStyle(disabled = false): CSSProperties {
  return {
    border: 'none',
    cursor: disabled ? 'default' : 'pointer',
    background: colors.ink,
    color: colors.onDark,
    borderRadius: 980,
    padding: '11px 20px',
    fontSize: 14,
    fontWeight: 600,
    opacity: disabled ? 0.5 : 1,
  }
}
