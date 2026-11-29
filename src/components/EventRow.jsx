import { Trash2 } from 'lucide-react'
import { formatEventDate } from '../utils/eventDates'
import './EventRow.css'

export default function EventRow({ event, onDelete }) {
  return (
    <li className="event">
      <span className={`event__dot event__dot--${event.category}`} />
      <div className="event__info">
        <span className="event__title">{event.title}</span>
        <span className="event__when">
          {formatEventDate(event.date)}
          {event.time && ` · ${event.time}`}
        </span>
      </div>
      {onDelete && (
        <button
          className="event__delete"
          onClick={() => onDelete(event.id)}
          aria-label="Eliminar evento"
        >
          <Trash2 size={16} />
        </button>
      )}
    </li>
  )
}