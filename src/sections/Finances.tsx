import { useState } from 'react'
import { colors } from '../theme'
import { serif, Card, SectionHeader } from '../ui'
import { useData } from '../data/store'
import { fromISO, monthTitle, todayISO } from '../lib/dates'
import { AddButton, fieldStyle, labelStyle, Modal, primaryBtnStyle, TrashButton } from '../components/kit'
import type { FinanceCategory } from '../types'

const CAT_COLORS = ['#826752', '#B08A3E', '#BA5F41', '#4E948B', '#71875F', '#C57F76', '#C08A2E']
const fmt = (n: number) => n.toLocaleString('fr-FR')

type Draft = { label: string; spent: number; cap: number; color: string }

export function Finances() {
  const { budget, updateBudgetTotal, categories, addCategory, updateCategory, deleteCategory } = useData()
  const { dim, faint } = colors

  const [editing, setEditing] = useState<FinanceCategory | 'new' | null>(null)
  const [draft, setDraft] = useState<Draft>({ label: '', spent: 0, cap: 0, color: CAT_COLORS[0] })
  const [budgetOpen, setBudgetOpen] = useState(false)
  const [budgetDraft, setBudgetDraft] = useState('')

  const total = budget?.total ?? 0
  const spent = categories.reduce((s, c) => s + Number(c.spent), 0)
  const remaining = total - spent
  const usedPct = total ? Math.min(100, Math.round((spent / total) * 100)) : 0

  const today = fromISO(todayISO())
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()

  const openNew = () => {
    setDraft({ label: '', spent: 0, cap: 0, color: CAT_COLORS[categories.length % CAT_COLORS.length] })
    setEditing('new')
  }
  const openEdit = (c: FinanceCategory) => {
    setDraft({ label: c.label, spent: Number(c.spent), cap: Number(c.cap), color: c.color })
    setEditing(c)
  }
  const save = () => {
    if (!draft.label.trim()) return
    if (editing === 'new') addCategory(draft)
    else if (editing) updateCategory(editing.id, draft)
    setEditing(null)
  }
  const saveBudget = () => {
    updateBudgetTotal(Math.max(0, Number(budgetDraft) || 0))
    setBudgetOpen(false)
  }

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both' }}
    >
      <SectionHeader
        eyebrow={`Budget · ${monthTitle(todayISO())}`}
        title="Finances"
        subtitle={remaining >= 0 ? 'Tu es dans les clous ce mois-ci.' : 'Attention, budget dépassé.'}
      />

      <button
        onClick={() => {
          setBudgetDraft(String(total))
          setBudgetOpen(true)
        }}
        style={{
          textAlign: 'left',
          border: 'none',
          cursor: 'pointer',
          background: colors.cream,
          borderRadius: 24,
          padding: 24,
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#A08040',
          }}
        >
          Reste à dépenser
        </div>
        <div style={{ fontFamily: serif, fontSize: 44, margin: '6px 0 2px', color: colors.ink }}>
          {fmt(remaining)} €
        </div>
        <div style={{ fontSize: 13, color: dim }}>
          sur un budget de {fmt(total)} € · {fmt(spent)} € dépensés
        </div>
        <div
          style={{
            height: 10,
            borderRadius: 8,
            background: 'rgba(255,255,255,0.65)',
            marginTop: 16,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              borderRadius: 8,
              background: usedPct >= 100 ? '#BA5F41' : '#B08A3E',
              width: usedPct + '%',
              transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)',
            }}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: faint, marginTop: 6 }}>
          <span>{usedPct} % utilisé</span>
          <span>
            Jour {today.getDate()} sur {daysInMonth}
          </span>
        </div>
      </button>

      <Card>
        <div style={{ fontFamily: serif, fontSize: 20, marginBottom: 16 }}>Dépenses par catégorie</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {categories.map((c) => {
            const pct = Number(c.cap) ? Math.min(100, Math.round((Number(c.spent) / Number(c.cap)) * 100)) : 0
            return (
              <div key={c.id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <button
                  onClick={() => openEdit(c)}
                  style={{ flex: 1, minWidth: 0, border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', padding: 0 }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 13.5,
                      fontWeight: 600,
                      marginBottom: 6,
                      color: colors.ink,
                    }}
                  >
                    <span>{c.label}</span>
                    <span style={{ color: dim }}>
                      {fmt(Number(c.spent))} € / {fmt(Number(c.cap))} €
                    </span>
                  </div>
                  <div style={{ height: 9, borderRadius: 8, background: colors.sand, overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        borderRadius: 8,
                        background: pct >= 100 ? '#BA5F41' : c.color,
                        width: pct + '%',
                        transition: 'width 0.6s cubic-bezier(0.22,1,0.36,1)',
                      }}
                    />
                  </div>
                </button>
                <TrashButton onClick={() => deleteCategory(c.id)} />
              </div>
            )
          })}
        </div>
        <div style={{ marginTop: 16 }}>
          <AddButton label="Ajouter une catégorie" onClick={openNew} />
        </div>
      </Card>

      {budgetOpen && (
        <Modal title="Budget du mois" onClose={() => setBudgetOpen(false)} maxWidth={360}>
          <label style={labelStyle}>Budget total (€)</label>
          <input
            autoFocus
            type="number"
            min={0}
            value={budgetDraft}
            onChange={(e) => setBudgetDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && saveBudget()}
            style={fieldStyle}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
            <button onClick={saveBudget} style={primaryBtnStyle()}>
              Enregistrer
            </button>
          </div>
        </Modal>
      )}

      {editing && (
        <Modal title={editing === 'new' ? 'Nouvelle catégorie' : 'Modifier la catégorie'} onClose={() => setEditing(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label style={labelStyle}>Nom</label>
              <input
                autoFocus
                value={draft.label}
                onChange={(e) => setDraft({ ...draft, label: e.target.value })}
                style={fieldStyle}
              />
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <label style={labelStyle}>Dépensé (€)</label>
                <input
                  type="number"
                  min={0}
                  value={draft.spent}
                  onChange={(e) => setDraft({ ...draft, spent: Number(e.target.value) || 0 })}
                  style={fieldStyle}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={labelStyle}>Plafond (€)</label>
                <input
                  type="number"
                  min={0}
                  value={draft.cap}
                  onChange={(e) => setDraft({ ...draft, cap: Number(e.target.value) || 0 })}
                  style={fieldStyle}
                />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Couleur</label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {CAT_COLORS.map((col) => (
                  <button
                    key={col}
                    onClick={() => setDraft({ ...draft, color: col })}
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      background: col,
                      cursor: 'pointer',
                      border: draft.color === col ? `3px solid ${colors.ink}` : '3px solid transparent',
                    }}
                  />
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 4 }}>
              <button onClick={save} style={primaryBtnStyle(!draft.label.trim())} disabled={!draft.label.trim()}>
                {editing === 'new' ? 'Ajouter' : 'Enregistrer'}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  )
}
