import { useState } from 'react'
import { Trash2, CalendarClock, Trophy } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'
import ProgressBar from './ProgressBar'
import { getProgress } from '../utils/progress'
import './GoalCard.css'

export default function GoalCard({
  goal,
  onDelete,
  onAddStep,
  onToggleStep,
  onDeleteStep,
}) {
  const [text, setText] = useState('')
  const progress = getProgress(goal.steps)
  const achieved = goal.steps.length > 0 && progress === 100

  function handleSubmit(e) {
    e.preventDefault()
    const title = text.trim()
    if (!title) return
    onAddStep(goal.id, title)
    setText('')
  }

  return (
    <article className={`card goal${achieved ? ' goal--achieved' : ''}`}>
      <header className="goal__header">
        <h4>
          {achieved && <Trophy size={14} />} {goal.title}
        </h4>
        <button
          className="goal__icon-btn"
          onClick={() => onDelete(goal.id)}
          aria-label="Eliminar objetivo"
        >
          <Trash2 size={15} />
        </button>
      </header>

      {goal.deadline && (
        <span className="goal__deadline">
          <CalendarClock size={12} />{' '}
          {format(parseISO(goal.deadline), "d 'de' MMM yyyy", { locale: es })}
        </span>
      )}

      <ProgressBar value={progress} />

      <ul className="goal__steps">
        {goal.steps.map((step) => (
          <li key={step.id} className={step.done ? 'step step--done' : 'step'}>
            <input
              type="checkbox"
              checked={step.done}
              onChange={() => onToggleStep(goal.id, step.id)}
            />
            <span>{step.title}</span>
            <button
              className="goal__icon-btn"
              onClick={() => onDeleteStep(goal.id, step.id)}
              aria-label="Eliminar paso"
            >
              <Trash2 size={13} />
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit}>
        <input
          className="goal__input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Agregar paso..."
        />
      </form>
    </article>
  )
}