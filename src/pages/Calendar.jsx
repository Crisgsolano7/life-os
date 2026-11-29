import { useState } from 'react'
import useEvents from '../hooks/useEvents'
import EventRow from '../components/EventRow'
import { dateKey } from '../utils/streak'
import '../components/EventRow.css'
import './Calendar.css'

const CATEGORIES = ['examen', 'entrega', 'salida', 'personal']

export default function Calendar() {
  const { events, addEvent, deleteEvent } = useEvents()
  const [title, setTitle] = useState('')
  const [date, setDate] = useState(dateKey())
  const [time, setTime] = useState('')
  const [category, setCategory] = useState('personal')

  function handleSubmit(e) {
    e.preventDefault()
    const clean = title.trim()
    if (!clean || !date) return
    addEvent({ title: clean, date, time, category })
    setTitle('')
    setTime('')
  }

  const today = dateKey()
  const upcoming = events.filter((e) => e.date >= today)
  const past = events.filter((e) => e.date < today)

  return (
    <div>
      <h2>Calendario</h2>
      <p className="calendar__subtitle">Tu agenda de eventos y fechas importantes.</p>

      <form className="calendar__form" onSubmit={handleSubmit}>
        <input
          className="calendar__title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nuevo evento..."
        />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button type="submit">Agregar</button>
      </form>

      <section className="card">
        <h3 className="calendar__section">Próximos</h3>
        <ul className="events__list">
          {upcoming.map((ev) => (
            <EventRow key={ev.id} event={ev} onDelete={deleteEvent} />
          ))}
          {upcoming.length === 0 && (
            <li className="events__empty">No tenés eventos próximos.</li>
          )}
        </ul>
      </section>

      {past.length > 0 && (
        <section className="card calendar__past">
          <h3 className="calendar__section">Pasados</h3>
          <ul className="events__list">
            {past.map((ev) => (
              <EventRow key={ev.id} event={ev} onDelete={deleteEvent} />
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}