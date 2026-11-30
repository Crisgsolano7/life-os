import useLocalStorage from './useLocalStorage'

export default function useNotes() {
  const [notes, setNotes] = useLocalStorage('life-os:notes', [])

  // crea una nota vacía y devuelve su id para poder abrirla
  function addNote() {
    const note = {
      id: crypto.randomUUID(),
      title: '',
      content: '',
      tags: [],
      updatedAt: new Date().toISOString(),
    }
    setNotes([note, ...notes])
    return note.id
  }

  function updateNote(id, changes) {
    setNotes(
      notes.map((n) =>
        n.id === id
          ? { ...n, ...changes, updatedAt: new Date().toISOString() }
          : n
      )
    )
  }

  function deleteNote(id) {
    setNotes(notes.filter((n) => n.id !== id))
  }

  return { notes, addNote, updateNote, deleteNote }
}