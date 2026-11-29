import { Link } from 'react-router-dom'
import useEvents from '../hooks/useEvents'
import EventRow from './EventRow'
import { dateKey } from '../utils/streak'
import './EventRow.css'

export default function UpcomingEvents() {
  const { events } = useEvents()
  const today = dateKey()
  const next = events.filter((e) => e.date >= today).slice(0, 5)

  return (
    <section className="card">
      <header className="events__header">
        <h3>Próximos eventos</h3>
        <Link to="/calendario">Ver todo</Link>
      </header>
      <ul className="events__list">
        {next.map((ev) => (
          <EventRow key={ev.id} event={ev} />
        ))}
        {next.length === 0 && (
          <li className="events__empty">No tenés eventos próximos.</li>
        )}
      </ul>
    </section>
  )
}