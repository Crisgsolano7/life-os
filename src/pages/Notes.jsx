import { useState } from 'react'
import { Plus, Search } from 'lucide-react'
import useNotes from '../hooks/useNotes'
import NoteEditor from '../components/NoteEditor'
import './Notes.css'

export default function Notes() {
  const { notes, addNote, updateNote, deleteNote } = useNotes()
  const [selectedId, setSelectedId] = useState(null)
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState(null)

  const selected = notes.find((n) => n.id === selectedId) || null
  const allTags = [...new Set(notes.flatMap((n) => n.tags))]

  // filtra por texto (título, contenido y etiquetas) y por etiqueta activa
  const filtered = notes.filter((n) => {
    const text = `${n.title} ${n.content} ${n.tags.join(' ')}`.toLowerCase()
    const matchesQuery = text.includes(query.toLowerCase())
    const matchesTag = !activeTag || n.tags.includes(activeTag)
    return matchesQuery && matchesTag
  })

  // crear una nota ahora espera la respuesta del servidor
  async function handleAdd() {
    const note = await addNote()
    if (note) setSelectedId(note.id)
  }

  function handleDelete(id) {
    deleteNote(id)
    setSelectedId(null)
  }

  return (
    <div>
      <h2>Notas</h2>
      <div className="notes">
        <aside className="notes__sidebar card">
          <div className="notes__toolbar">
            <div className="notes__search">
              <Search size={14} />
              <input
                placeholder="Buscar..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button className="notes__add" onClick={handleAdd} aria-label="Nueva nota">
              <Plus size={16} />
            </button>
          </div>

          {allTags.length > 0 && (
            <div className="notes__tags">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  className={`notes__tag${activeTag === tag ? ' notes__tag--active' : ''}`}
                  onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                >
                  #{tag}
                </button>
              ))}
            </div>
          )}

          <ul className="notes__list">
            {filtered.map((n) => (
              <li key={n.id}>
                <button
                  className={`notes__item${n.id === selectedId ? ' notes__item--active' : ''}`}
                  onClick={() => setSelectedId(n.id)}
                >
                  <span className="notes__item-title">{n.title || 'Sin título'}</span>
                  <span className="notes__item-preview">{n.content || 'Nota vacía'}</span>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="widget__empty">
                {notes.length === 0 ? 'Todavía no tenés notas.' : 'Sin resultados.'}
              </li>
            )}
          </ul>
        </aside>

        <section className="notes__editor card">
          {selected ? (
            <NoteEditor
              key={selected.id}
              note={selected}
              onChange={updateNote}
              onDelete={handleDelete}
            />
          ) : (
            <p className="widget__empty">Elegí una nota o creá una nueva.</p>
          )}
        </section>
      </div>
    </div>
  )
}