import { useState } from 'react'
import useGoals from '../hooks/useGoals'
import GoalCard from '../components/GoalCard'
import './Goals.css'

const TERMS = [
  { key: 'corto', label: 'Corto plazo', hint: 'Próximas semanas' },
  { key: 'mediano', label: 'Mediano plazo', hint: 'Próximos meses' },
  { key: 'largo', label: 'Largo plazo', hint: 'Más de un año' },
]

export default function Goals() {
  const { goals, addGoal, deleteGoal, addStep, toggleStep, deleteStep } =
    useGoals()
  const [title, setTitle] = useState('')
  const [term, setTerm] = useState('corto')
  const [deadline, setDeadline] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const clean = title.trim()
    if (!clean) return
    addGoal(clean, term, deadline)
    setTitle('')
    setDeadline('')
  }

  return (
    <div>
      <h2>Objetivos</h2>
      <p className="goals__subtitle">
        Lo que querés conseguir, dividido en pasos concretos.
      </p>

      <form className="goals__form" onSubmit={handleSubmit}>
        <input
          className="goals__title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nuevo objetivo..."
        />
        <select value={term} onChange={(e) => setTerm(e.target.value)}>
          {TERMS.map((t) => (
            <option key={t.key} value={t.key}>
              {t.label}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
        <button type="submit">Crear</button>
      </form>

      <div className="goals__columns">
        {TERMS.map(({ key, label, hint }) => {
          const list = goals.filter((g) => g.term === key)
          return (
            <section key={key} className="goals__column">
              <header className="goals__column-header">
                <h3>{label}</h3>
                <span>{hint}</span>
              </header>
              {list.map((goal) => (
                <GoalCard
                  key={goal.id}
                  goal={goal}
                  onDelete={deleteGoal}
                  onAddStep={addStep}
                  onToggleStep={toggleStep}
                  onDeleteStep={deleteStep}
                />
              ))}
              {list.length === 0 && (
                <p className="goals__empty">Sin objetivos acá todavía.</p>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}