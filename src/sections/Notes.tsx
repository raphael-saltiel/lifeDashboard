import { colors } from '../theme'
import { SectionHeader } from '../ui'
import type { Note } from '../data'

interface Props {
  notes: Note[]
  draft: string
  setDraft: (v: string) => void
  addNote: () => void
}

export function Notes({ notes, draft, setDraft, addNote }: Props) {
  const { ink, faint } = colors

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
        eyebrow={`${notes.length} notes`}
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
          onClick={addNote}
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

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {notes.map((n, i) => (
          <div
            key={i}
            style={{
              background: colors.card,
              borderRadius: 18,
              boxShadow: '0 2px 10px rgba(93,72,49,0.06)',
              padding: '16px 18px',
              animation: 'fadeUp 0.35s ease both',
            }}
          >
            <div style={{ fontSize: 14.5, lineHeight: 1.55 }}>{n.text}</div>
            <div style={{ fontSize: 11.5, color: faint, marginTop: 8, fontWeight: 600 }}>{n.when}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
