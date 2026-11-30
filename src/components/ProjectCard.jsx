import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import ProgressBar from './ProgressBar'
import { getProgress, STATUSES } from '../utils/progress'
import './ProjectCard.css'

export default function ProjectCard({
  project,
  onStatus,
  onDelete,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}) {
  const [text, setText] = useState('')
  const progress = getProgress(project.tasks)

  function handleSubmit(e) {
    e.preventDefault()
    const title = text.trim()
    if (!title) return
    onAddTask(project.id, title)
    setText('')
  }

  return (
    <article className="card project">
      <header className="project__header">
        <div>
          <h3>{project.name}</h3>
          {project.description && (
            <p className="project__desc">{project.description}</p>
          )}
        </div>
        <button
          className="project__icon-btn"
          onClick={() => onDelete(project.id)}
          aria-label="Eliminar proyecto"
        >
          <Trash2 size={16} />
        </button>
      </header>

      <select
        className={`project__status project__status--${project.status.replace(' ', '-')}`}
        value={project.status}
        onChange={(e) => onStatus(project.id, e.target.value)}
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <ProgressBar value={progress} />

      <ul className="project__tasks">
        {project.tasks.map((task) => (
          <li key={task.id} className={task.done ? 'ptask ptask--done' : 'ptask'}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => onToggleTask(project.id, task.id)}
            />
            <span>{task.title}</span>
            <button
              className="project__icon-btn"
              onClick={() => onDeleteTask(project.id, task.id)}
              aria-label="Eliminar tarea"
            >
              <Trash2 size={14} />
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit}>
        <input
          className="project__input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Agregar tarea..."
        />
      </form>
    </article>
  )
}