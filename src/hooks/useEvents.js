import useResource from './useResource'

export default function useEvents() {
  const { items, loading, add, remove } = useResource('events')

  // orden por fecha y, dentro del día, por hora
  const events = [...items].sort((a, b) =>
    (a.date + (a.time || '')).localeCompare(b.date + (b.time || ''))
  )

  return { events, loading, addEvent: add, deleteEvent: remove }
}