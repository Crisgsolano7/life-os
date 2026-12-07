import useResource from './useResource'

export default function useNotes() {
  const { items: notes, loading, add, update, remove } = useResource('notes', {
    newestFirst: true,
  })

  return {
    notes,
    loading,
    addNote: () => add({}),
    // las notas se guardan 600 ms después de que dejás de escribir
    updateNote: (id, changes) => update(id, changes, { delay: 600 }),
    deleteNote: remove,
  }
}