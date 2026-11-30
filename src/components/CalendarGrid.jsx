import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  format,
} from 'date-fns'
import { es } from 'date-fns/locale'
import { dateKey } from '../utils/streak'
import './CalendarGrid.css'

const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

export default function CalendarGrid({
  month,
  events,
  selectedKey,
  onSelect,
  onPrev,
  onNext,
  onToday,
}) {
  // todos los días que se ven en pantalla: desde el lunes de la primera
  // semana del mes hasta el domingo de la última
  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(month), { weekStartsOn: 1 }),
    end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }),
  })

  // agrupa los eventos por fecha: { '2026-12-01': [evento, evento], ... }
  const byDate = {}
  events.forEach((ev) => {
    if (!byDate[ev.date]) byDate[ev.date] = []
    byDate[ev.date].push(ev)
  })

  return (
    <div>
      <header className="cal__header">
        <h3 className="cal__title">{format(month, 'MMMM yyyy', { locale: es })}</h3>
        <div className="cal__nav">
          <button onClick={onToday}>Hoy</button>
          <button onClick={onPrev} aria-label="Mes anterior">
            <ChevronLeft size={16} />
          </button>
          <button onClick={onNext} aria-label="Mes siguiente">
            <ChevronRight size={16} />
          </button>
        </div>
      </header>

      <div className="cal__grid">
        {WEEKDAYS.map((d) => (
          <span key={d} className="cal__weekday">
            {d}
          </span>
        ))}

        {days.map((day) => {
          const key = dateKey(day)
          const dayEvents = byDate[key] || []
          const classes = [
            'cal__day',
            !isSameMonth(day, month) && 'cal__day--outside',
            isToday(day) && 'cal__day--today',
            key === selectedKey && 'cal__day--selected',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <button key={key} className={classes} onClick={() => onSelect(key)}>
              <span className="cal__num">{format(day, 'd')}</span>
              <span className="cal__dots">
                {dayEvents.slice(0, 3).map((ev) => (
                  <span key={ev.id} className={`cal__dot cal__dot--${ev.category}`} />
                ))}
                {dayEvents.length > 3 && (
                  <span className="cal__more">+{dayEvents.length - 3}</span>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}