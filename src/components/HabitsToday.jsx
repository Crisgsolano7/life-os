import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import useLocalStorage from '../hooks/useLocalStorage'
import { dateKey } from '../utils/streak'

export default function HabitsToday() {
  const [habits] = useLocalStorage('life-os:habits', [])
  const today = dateKey()
  const doneCount = habits.filter((h) => h.completedDates.includes(today)).length

  return (
    <section className="card">
      <header className="widget__header">
        <h3>Hábitos de hoy</h3>
        <Link to="/habitos">
          {doneCount}/{habits.length}
        </Link>
      </header>
      <ul className="widget__list">
        {habits.map((h) => {
          const done = h.completedDates.includes(today)
          return (
            <li key={h.id} className={done ? 'hrow hrow--done' : 'hrow'}>
              <span className="hrow__check">{done && <Check size={12} />}</span>
              {h.name}
            </li>
          )
        })}
        {habits.length === 0 && (
          <li className="widget__empty">Todavía no tenés hábitos.</li>
        )}
      </ul>
    </section>
  )
}