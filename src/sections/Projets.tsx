import { useState } from 'react'
import { colors, statuses, type StatusKey } from '../theme'
import { Card, SectionHeader } from '../ui'
import { useData } from '../data/store'
import { AddButton, fieldStyle, labelStyle, Modal, primaryBtnStyle, TrashButton } from '../components/kit'
import type { Project } from '../types'

const STATUS_ORDER: StatusKey[] = ['cours', 'bloque', 'fini']

type Draft = {
  title: string
  client: string
  description: string
  deadline: string
  pct: number
  status: StatusKey
}

const emptyDraft: Draft = {
  title: '',
  client: '',
  description: '',
  deadline: '',
  pct: 0,
  status: 'cours',
}

export function Projets() {
  const { projects, addProject, updateProject, deleteProject } = useData()
  const { dim, faint } = colors
  const [editing, setEditing] = useState<Project | 'new' | null>(null)
  const [draft, setDraft] = useState<Draft>(emptyDraft)

  const openNew = () => {
    setDraft(emptyDraft)
    setEditing('new')
  }
  const openEdit = (p: Project) => {
    setDraft({
      title: p.title,
      client: p.client,
      description: p.description,
      deadline: p.deadline,
      pct: p.pct,
      status: p.status,
    })
    setEditing(p)
  }
  const save = () => {
    if (!draft.title.trim()) return
    if (editing === 'new') addProject(draft)
    else if (editing) updateProject(editing.id, draft)
    setEditing(null)
  }

  const activeCount = projects.filter((p) => p.status !== 'fini').length
  const blockedCount = projects.filter((p) => p.status === 'bloque').length

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both' }}
    >
      <SectionHeader
        eyebrow={`${activeCount} mission${activeCount > 1 ? 's' : ''} active${activeCount > 1 ? 's' : ''}${
          blockedCount ? ` · ${blockedCount} bloquée${blockedCount > 1 ? 's' : ''}` : ''
        }`}
        title="Projets pro"
        subtitle="Suis tes missions et leurs échéances au même endroit."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: 14,
        }}
      >
        {projects.map((p) => {
          const st = statuses[p.status]
          return (
            <Card key={p.id} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 10,
                }}
              >
                <button
                  onClick={() => openEdit(p)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    textAlign: 'left',
                    padding: 0,
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <div style={{ fontSize: 15.5, fontWeight: 700, color: colors.ink }}>{p.title}</div>
                  <div style={{ fontSize: 12.5, color: faint, marginTop: 3 }}>{p.client}</div>
                </button>
                <button
                  onClick={() => {
                    const next = STATUS_ORDER[(STATUS_ORDER.indexOf(p.status) + 1) % 3]
                    updateProject(p.id, { status: next })
                  }}
                  title="Changer le statut"
                  style={{
                    flexShrink: 0,
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 11,
                    fontWeight: 700,
                    color: st.c,
                    background: st.bg,
                    borderRadius: 980,
                    padding: '4px 11px',
                  }}
                >
                  {st.label}
                </button>
              </div>
              <div style={{ fontSize: 13, color: dim, lineHeight: 1.5 }}>{p.description}</div>
              <div style={{ marginTop: 'auto' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 12,
                    fontWeight: 600,
                    color: dim,
                    marginBottom: 6,
                  }}
                >
                  <span>{p.deadline}</span>
                  <span>{p.pct} %</span>
                </div>
                <div style={{ height: 8, borderRadius: 8, background: colors.sand, overflow: 'hidden' }}>
                  <div style={{ height: '100%', borderRadius: 8, background: st.c, width: p.pct + '%' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 6 }}>
                  <TrashButton onClick={() => deleteProject(p.id)} />
                </div>
              </div>
            </Card>
          )
        })}

        <div style={{ display: 'flex' }}>
          <AddButton label="Ajouter un projet" onClick={openNew} style={{ minHeight: 120 }} />
        </div>
      </div>

      {editing && (
        <Modal title={editing === 'new' ? 'Nouveau projet' : 'Modifier le projet'} onClose={() => setEditing(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label style={labelStyle}>Intitulé</label>
              <input
                autoFocus
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                style={fieldStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Client</label>
              <input
                value={draft.client}
                onChange={(e) => setDraft({ ...draft, client: e.target.value })}
                style={fieldStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Description</label>
              <textarea
                rows={3}
                value={draft.description}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                style={{ ...fieldStyle, resize: 'vertical' }}
              />
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <label style={labelStyle}>Échéance</label>
                <input
                  placeholder="Ex. Échéance : 24 juillet"
                  value={draft.deadline}
                  onChange={(e) => setDraft({ ...draft, deadline: e.target.value })}
                  style={fieldStyle}
                />
              </div>
              <div style={{ width: 110 }}>
                <label style={labelStyle}>Avancement</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={draft.pct}
                  onChange={(e) =>
                    setDraft({ ...draft, pct: Math.max(0, Math.min(100, Number(e.target.value) || 0)) })
                  }
                  style={fieldStyle}
                />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Statut</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {STATUS_ORDER.map((s) => {
                  const st = statuses[s]
                  const active = draft.status === s
                  return (
                    <button
                      key={s}
                      onClick={() => setDraft({ ...draft, status: s })}
                      style={{
                        border: active ? `1.5px solid ${st.c}` : `1.5px solid ${colors.sand}`,
                        cursor: 'pointer',
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: st.c,
                        background: active ? st.bg : 'transparent',
                        borderRadius: 980,
                        padding: '6px 12px',
                      }}
                    >
                      {st.label}
                    </button>
                  )
                })}
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 4 }}>
              <button onClick={save} style={primaryBtnStyle(!draft.title.trim())} disabled={!draft.title.trim()}>
                {editing === 'new' ? 'Ajouter' : 'Enregistrer'}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  )
}
