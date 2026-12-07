import { Router } from 'express'
import { randomUUID } from 'node:crypto'
import db from './db.js'

const SQL_TYPES = {
  string: 'TEXT',
  boolean: 'INTEGER',
  number: 'INTEGER',
  json: 'TEXT',
}

// fecha y hora actual en formato ISO (UTC), calculada por SQLite
const NOW = `strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`

// devuelve un mensaje de error si el valor no sirve, o null si está bien
function validate(field, name, value) {
  switch (field.type) {
    case 'string':
      if (typeof value !== 'string') return `${name} debe ser texto`
      if (field.required && !value.trim()) return `${name} es obligatorio`
      if (field.enum && !field.enum.includes(value)) {
        return `${name} debe ser uno de: ${field.enum.join(', ')}`
      }
      if (field.pattern && value !== '' && !field.pattern.test(value)) {
        return `${name} tiene un formato inválido`
      }
      return null
    case 'boolean':
      return typeof value === 'boolean' ? null : `${name} debe ser true o false`
    case 'number':
      if (!Number.isInteger(value)) return `${name} debe ser un número entero`
      if (value < (field.min ?? -Infinity) || value > (field.max ?? Infinity)) {
        return `${name} está fuera de rango`
      }
      return null
    case 'json':
      return Array.isArray(value) ? null : `${name} debe ser una lista`
    default:
      return null
  }
}

// de JavaScript a lo que se guarda en la base
function serialize(field, value) {
  if (field.type === 'json') return JSON.stringify(value)
  if (field.type === 'boolean') return value ? 1 : 0
  return value
}

// de lo que viene de la base a JavaScript
function deserialize(field, value) {
  if (field.type === 'json') return JSON.parse(value)
  if (field.type === 'boolean') return Boolean(value)
  return value
}

export function createCrudRouter({ table, fields }) {
  const router = Router()
  const names = Object.keys(fields)

  // los nombres de tabla y columnas salen de nuestro código, nunca del usuario,
  // por eso es seguro armarlos dentro del texto SQL
  db.exec(`
    CREATE TABLE IF NOT EXISTS ${table} (
      id TEXT PRIMARY KEY,
      ${names.map((n) => `"${n}" ${SQL_TYPES[fields[n].type]}`).join(',\n      ')},
      created_at TEXT NOT NULL DEFAULT (${NOW}),
      updated_at TEXT NOT NULL DEFAULT (${NOW})
    )
  `)

  const find = (id) => db.prepare(`SELECT * FROM ${table} WHERE id = ?`).get(id)

  const toObject = (row) => {
    const obj = { id: row.id }
    for (const n of names) obj[n] = deserialize(fields[n], row[n])
    obj.createdAt = row.created_at
    obj.updatedAt = row.updated_at
    return obj
  }

  // GET: lista todos, del más viejo al más nuevo
  router.get('/', (req, res) => {
    const rows = db.prepare(`SELECT * FROM ${table} ORDER BY rowid`).all()
    res.json(rows.map(toObject))
  })

  // GET: uno solo
  router.get('/:id', (req, res) => {
    const row = find(req.params.id)
    if (!row) return res.status(404).json({ error: 'No encontrado' })
    res.json(toObject(row))
  })

  // POST: crea uno
  router.post('/', (req, res) => {
    const body = req.body ?? {}
    const values = {}

    for (const name of names) {
      const field = fields[name]
      let value = body[name]
      if (value === undefined) {
        if (field.default === undefined) {
          return res.status(400).json({ error: `${name} es obligatorio` })
        }
        value = field.default
      }
      const error = validate(field, name, value)
      if (error) return res.status(400).json({ error })
      values[name] = value
    }

    const id = randomUUID()
    db.prepare(
      `INSERT INTO ${table} (id, ${names.map((n) => `"${n}"`).join(', ')})
       VALUES (?, ${names.map(() => '?').join(', ')})`
    ).run(id, ...names.map((n) => serialize(fields[n], values[n])))

    res.status(201).json(toObject(find(id)))
  })

  // PATCH: modifica solo los campos que lleguen
  router.patch('/:id', (req, res) => {
    const row = find(req.params.id)
    if (!row) return res.status(404).json({ error: 'No encontrado' })

    const current = toObject(row)
    const body = req.body ?? {}
    const values = {}

    for (const name of names) {
      const value = body[name] !== undefined ? body[name] : current[name]
      const error = validate(fields[name], name, value)
      if (error) return res.status(400).json({ error })
      values[name] = value
    }

    db.prepare(
      `UPDATE ${table}
       SET ${names.map((n) => `"${n}" = ?`).join(', ')}, updated_at = ${NOW}
       WHERE id = ?`
    ).run(...names.map((n) => serialize(fields[n], values[n])), row.id)

    res.json(toObject(find(row.id)))
  })

  // DELETE: elimina uno
  router.delete('/:id', (req, res) => {
    const result = db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(req.params.id)
    if (result.changes === 0) {
      return res.status(404).json({ error: 'No encontrado' })
    }
    res.status(204).end()
  })

  return router
}