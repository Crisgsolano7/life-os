import { Router } from 'express'
import { randomUUID } from 'node:crypto'
import db from '../db.js'

const router = Router()
const PRIORITIES = ['alta', 'media', 'baja']

// convierte una fila de la base de datos en el objeto que usa el frontend
const toTask = (row) => ({
  id: row.id,
  title: row.title,
  priority: row.priority,
  done: Boolean(row.done),
})

const findTask = (id) => db.prepare('SELECT * FROM tasks WHERE id = ?').get(id)

// GET /api/tasks: lista todas
router.get('/', (req, res) => {
  const rows = db.prepare('SELECT * FROM tasks ORDER BY created_at').all()
  res.json(rows.map(toTask))
})

// POST /api/tasks: crea una
router.post('/', (req, res) => {
  const { title, priority = 'media' } = req.body ?? {}

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'El título es obligatorio' })
  }
  if (!PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: 'Prioridad inválida' })
  }

  const id = randomUUID()
  db.prepare('INSERT INTO tasks (id, title, priority) VALUES (?, ?, ?)').run(
    id,
    title.trim(),
    priority
  )
  res.status(201).json(toTask(findTask(id)))
})

// PATCH /api/tasks/:id: modifica solo los campos que lleguen
router.patch('/:id', (req, res) => {
  const row = findTask(req.params.id)
  if (!row) return res.status(404).json({ error: 'Tarea no encontrada' })

  const body = req.body ?? {}
  const title = body.title ?? row.title
  const priority = body.priority ?? row.priority
  const done = body.done ?? Boolean(row.done)

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'Título inválido' })
  }
  if (!PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: 'Prioridad inválida' })
  }
  if (typeof done !== 'boolean') {
    return res.status(400).json({ error: 'done debe ser true o false' })
  }

  db.prepare('UPDATE tasks SET title = ?, priority = ?, done = ? WHERE id = ?').run(
    title.trim(),
    priority,
    done ? 1 : 0,
    row.id
  )
  res.json(toTask(findTask(row.id)))
})

// DELETE /api/tasks/:id: elimina una
router.delete('/:id', (req, res) => {
  const result = db.prepare('DELETE FROM tasks WHERE id = ?').run(req.params.id)
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Tarea no encontrada' })
  }
  res.status(204).end()
})

export default router