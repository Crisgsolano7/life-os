import useLocalStorage from './useLocalStorage'

export default function useEvents() {
  const [events, setEvents] = useLocalStorage('life-os:events', [])

  function addEvent({ title, date, time, category }) {
    setEvents([
      ...events,
      { id: crypto.randomUUID(), title, date, time, category },
    ])
  }

  function deleteEvent(id) {
    setEvents(events.filter((e) => e.id !== id))
  }

  // orden por fecha y, dentro del día, por hora
  const sorted = [...events].sort((a, b) =>
    (a.date + (a.time || '')).localeCompare(b.date + (b.time || ''))
  )

  return { events: sorted, addEvent, deleteEvent }
}