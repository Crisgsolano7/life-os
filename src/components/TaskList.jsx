import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import useLocalStorage from '../hooks/useLocalStorage'
import './TaskList.css'

const ORDER = { alta: 0, media: 1, baja: 2 }

export default function TaskList() {
  const [tasks, setTasks] = useLocalStorage('life-os:tasks', [])
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('media')

  function addTask(e) {
    e.preventDefault()
    const title = text.trim()
    if (!title) return
    setTasks([
      ...tasks,
      { id: crypto.randomUUID(), title, priority, done: false },
    ])
    setText('')
  }

  function toggleTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const sorted = [...tasks].sort(
    (a, b) => a.done - b.done || ORDER[a.priority] - ORDER[b.priority]
  )
  const pending = tasks.filter((t) => !t.done).length

  return (
    <section className="card tasks">
      <header className="tasks__header">
        <h3>Prioridades de hoy</h3>
        <span className="tasks__count">{pending} pendientes</span>
      </header>

      <form className="tasks__form" onSubmit={addTask}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nueva tarea..."
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="alta">Alta</option>
          <option value="media">Media</option>
          <option value="baja">Baja</option>
        </select>
        <button type="submit">Agregar</button>
      </form>

      <ul className="tasks__list">
        {sorted.map((task) => (
          <li key={task.id} className={task.done ? 'task task--done' : 'task'}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            <span className="task__title">{task.title}</span>
            <span className={`task__badge task__badge--${task.priority}`}>
              {task.priority}
            </span>
            <button
              className="task__delete"
              onClick={() => deleteTask(task.id)}
              aria-label="Eliminar tarea"
            >
              <Trash2 size={16} />
            </button>
          </li>
        ))}
        {tasks.length === 0 && (
          <li className="tasks__empty">No tenés tareas. ¡Agregá la primera!</li>
        )}
      </ul>
    </section>
  )
}