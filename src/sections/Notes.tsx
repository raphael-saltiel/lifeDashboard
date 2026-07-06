import { useState } from 'react'
import { colors } from '../theme'
import { SectionHeader } from '../ui'
import { useData } from '../data/store'
import { relativeWhen } from '../lib/dates'
import { TrashButton } from '../components/kit'

export function Notes() {
  const { notes, addNote, deleteNote } = useData()
  const { ink, faint } = colors
  const [draft, setDraft] = useState('')

  const submit = () => {
    if (!draft.trim()) return
    addNote(draft)
    setDraft('')
  }

  return (
    <section
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        animation: 'fadeUp 0.5s ease both',
        maxWidth: 640,
      }}
    >
      <SectionHeader
        eyebrow={`${notes.length} note${notes.length > 1 ? 's' : ''}`}
        title="Brain dump"
        subtitle="Tout ce qui traverse. Tu trieras plus tard, ou jamais."
      />

      <div
        style={{
          background: colors.card,
          borderRadius: 20,
          boxShadow: '0 2px 14px rgba(93,72,49,0.08)',
          padding: 8,
          display: 'flex',
          gap: 8,
          alignItems: 'flex-end',
        }}
      >
        <textarea
          rows={2}
          placeholder="Écris ce qui te passe par la tête…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit()
          }}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            resize: 'none',
            background: 'transparent',
            padding: '10px 12px',
            fontSize: 14.5,
            color: ink,
            lineHeight: 1.5,
          }}
        />
        <button
          className="dark-btn"
          onClick={submit}
          style={{
            border: 'none',
            cursor: 'pointer',
            background: ink,
            color: colors.onDark,
            borderRadius: 980,
            padding: '10px 18px',
            fontSize: 13,
            fontWeight: 600,
            margin: 6,
          }}
        >
          Garder
        </button>
      </div>

      {notes.length === 0 && (
        <div style={{ fontSize: 14, color: faint, padding: '6px 2px' }}>
          Rien encore. Ta première pensée attend juste au-dessus.
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {notes.map((n) => (
          <div
            key={n.id}
            style={{
              background: colors.card,
              borderRadius: 18,
              boxShadow: '0 2px 10px rgba(93,72,49,0.06)',
              padding: '16px 18px',
              animation: 'fadeUp 0.35s ease both',
              display: 'flex',
              gap: 12,
              alignItems: 'flex-start',
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14.5, lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>{n.text}</div>
              <div style={{ fontSize: 11.5, color: faint, marginTop: 8, fontWeight: 600 }}>
                {relativeWhen(n.created_at)}
              </div>
            </div>
            <TrashButton onClick={() => deleteNote(n.id)} />
          </div>
        ))}
      </div>
    </section>
  )
}
