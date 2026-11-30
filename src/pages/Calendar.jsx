import { useState } from 'react'
import { addMonths, subMonths, format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'
import useEvents from '../hooks/useEvents'
import EventRow from '../components/EventRow'
import CalendarGrid from '../components/CalendarGrid'
import { dateKey } from '../utils/streak'
import '../components/EventRow.css'
import './Calendar.css'

const CATEGORIES = ['examen', 'entrega', 'salida', 'personal']

export default function Calendar() {
  const { events, addEvent, deleteEvent } = useEvents()
  const [month, setMonth] = useState(new Date())
  const [selectedKey, setSelectedKey] = useState(dateKey())
  const [title, setTitle] = useState('')
  const [time, setTime] = useState('')
  const [category, setCategory] = useState('personal')

  const dayEvents = events.filter((e) => e.date === selectedKey)

  function handleSelect(key) {
    setSelectedKey(key)
    setMonth(parseISO(key)) // si tocás un día del mes vecino, salta a ese mes
  }

  function handleToday() {
    setMonth(new Date())
    setSelectedKey(dateKey())
  }

  function handleSubmit(e) {
    e.preventDefault()
    const clean = title.trim()
    if (!clean) return
    addEvent({ title: clean, date: selectedKey, time, category })
    setTitle('')
    setTime('')
  }

  return (
    <div>
      <h2>Calendario</h2>
      <p className="calendar__subtitle">
        Elegí un día para ver sus eventos o agregar uno nuevo.
      </p>

      <div className="calendar">
        <section className="card">
          <CalendarGrid
            month={month}
            events={events}
            selectedKey={selectedKey}
            onSelect={handleSelect}
            onPrev={() => setMonth(subMonths(month, 1))}
            onNext={() => setMonth(addMonths(month, 1))}
            onToday={handleToday}
          />
        </section>

        <aside className="card calendar__panel">
          <h3>
            {format(parseISO(selectedKey), "EEEE d 'de' MMMM", { locale: es })}
          </h3>

          <ul className="events__list">
            {dayEvents.map((ev) => (
              <EventRow key={ev.id} event={ev} onDelete={deleteEvent} />
            ))}
            {dayEvents.length === 0 && (
              <li className="events__empty">No hay eventos este día.</li>
            )}
          </ul>

          <form className="calendar__form" onSubmit={handleSubmit}>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nuevo evento..."
            />
            <div className="calendar__row">
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit">Agregar al día</button>
          </form>
        </aside>
      </div>
    </div>
  )
}