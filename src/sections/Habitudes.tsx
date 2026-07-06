import { useState } from 'react'
import { colors } from '../theme'
import { serif, Card, SectionHeader } from '../ui'
import { useData } from '../data/store'
import { habitDoneToday, habitStreak, heatmap } from '../data/derive'
import { AddButton, fieldStyle, Modal, primaryBtnStyle, TrashButton } from '../components/kit'

const heatColors = ['#F0E6D3', '#D9E3C8', '#AFC49A', '#71875F']

export function Habitudes() {
  const { habits, logs, toggleHabitToday, addHabit, deleteHabit } = useData()
  const { ink, faint } = colors
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')

  const doneCount = habits.filter((h) => habitDoneToday(logs, h.id)).length
  const doneLab = `${doneCount} sur ${habits.length}`
  const { cells, regularity } = heatmap(logs, habits, 30)

  const submit = () => {
    if (!name.trim()) return
    addHabit(name)
    setName('')
    setAdding(false)
  }

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 18, animation: 'fadeUp 0.5s ease both' }}
    >
      <SectionHeader
        eyebrow={<>Aujourd’hui · {doneLab}</>}
        title="Habitudes"
        subtitle="Un tap pour cocher. Les séries se construisent un jour à la fois."
      />

      <Card padding={12}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {habits.map((h) => {
            const on = habitDoneToday(logs, h.id)
            const streak = habitStreak(logs, h.id)
            return (
              <div
                key={h.id}
                className="habit-row"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '10px 12px',
                  borderRadius: 16,
                }}
              >
                <button
                  onClick={() => toggleHabitToday(h.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    flex: 1,
                    minWidth: 0,
                    border: 'none',
                    cursor: 'pointer',
                    background: 'transparent',
                    textAlign: 'left',
                    padding: '4px 0',
                  }}
                >
                  <span
                    style={{
                      width: 28,
                      height: 28,
                      flexShrink: 0,
                      borderRadius: '50%',
                      border: `2px solid ${on ? '#71875F' : colors.crust}`,
                      background: on ? '#71875F' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)',
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      style={{
                        fill: 'none',
                        stroke: colors.card,
                        strokeWidth: 3.2,
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                        opacity: on ? 1 : 0,
                      }}
                    >
                      <path d="M5 13l4 4 10-11" />
                    </svg>
                  </span>
                  <span style={{ flex: 1, fontSize: 15, fontWeight: 600, color: on ? faint : ink }}>
                    {h.name}
                  </span>
                </button>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#71875F',
                    background: '#E4EAD6',
                    borderRadius: 980,
                    padding: '4px 11px',
                    flexShrink: 0,
                  }}
                >
                  {streak} j de série
                </span>
                <TrashButton onClick={() => deleteHabit(h.id)} />
              </div>
            )
          })}

          <div style={{ padding: '8px 4px 4px' }}>
            <AddButton label="Ajouter une habitude" onClick={() => setAdding(true)} />
          </div>
        </div>
      </Card>

      <Card>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: 16,
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <div style={{ fontFamily: serif, fontSize: 20 }}>30 derniers jours</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#71875F' }}>
            {regularity} % de régularité
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 5, maxWidth: 360 }}>
          {cells.map((c, i) => (
            <div
              key={i}
              title={c.tip}
              style={{ aspectRatio: '1', borderRadius: 7, background: heatColors[c.value] }}
            />
          ))}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            marginTop: 14,
            fontSize: 11.5,
            color: faint,
          }}
        >
          <span>Moins</span>
          {heatColors.map((c) => (
            <span key={c} style={{ width: 12, height: 12, borderRadius: 4, background: c }} />
          ))}
          <span>Plus</span>
        </div>
      </Card>

      {adding && (
        <Modal title="Nouvelle habitude" onClose={() => setAdding(false)}>
          <input
            autoFocus
            placeholder="Ex. Boire 2 L d’eau"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            style={fieldStyle}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
            <button onClick={submit} style={primaryBtnStyle(!name.trim())} disabled={!name.trim()}>
              Ajouter
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}
