import { useState } from 'react'
import { Trash2, X } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

export default function NoteEditor({ note, onChange, onDelete }) {
  const [tagText, setTagText] = useState('')

  function addTag(e) {
    if (e.key !== 'Enter') return
    e.preventDefault()
    const tag = tagText.trim().toLowerCase()
    if (tag && !note.tags.includes(tag)) {
      onChange(note.id, { tags: [...note.tags, tag] })
    }
    setTagText('')
  }

  function removeTag(tag) {
    onChange(note.id, { tags: note.tags.filter((t) => t !== tag) })
  }

  return (
    <div className="editor">
      <input
        className="editor__title"
        value={note.title}
        onChange={(e) => onChange(note.id, { title: e.target.value })}
        placeholder="Título"
      />

      <div className="editor__tags">
        {note.tags.map((tag) => (
          <span key={tag} className="chip">
            #{tag}
            <button onClick={() => removeTag(tag)} aria-label={`Quitar ${tag}`}>
              <X size={12} />
            </button>
          </span>
        ))}
        <input
          className="editor__tag-input"
          value={tagText}
          onChange={(e) => setTagText(e.target.value)}
          onKeyDown={addTag}
          placeholder="Agregar etiqueta + Enter"
        />
      </div>

      <textarea
        className="editor__content"
        value={note.content}
        onChange={(e) => onChange(note.id, { content: e.target.value })}
        placeholder="Escribí tu nota..."
      />

      <footer className="editor__footer">
        <span>
          Editada el{' '}
          {format(parseISO(note.updatedAt), "d 'de' MMM, HH:mm", { locale: es })}
        </span>
        <button onClick={() => onDelete(note.id)}>
          <Trash2 size={14} /> Eliminar
        </button>
      </footer>
    </div>
  )
}