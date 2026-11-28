import { useState } from 'react'
import { Flame, Trash2 } from 'lucide-react'
import { format, subDays } from 'date-fns'
import { es } from 'date-fns/locale'
import useLocalStorage from '../hooks/useLocalStorage'
import { dateKey, getStreak } from '../utils/streak'
import './Habits.css'

export default function Habits() {
  const [habits, setHabits] = useLocalStorage('life-os:habits', [])
  const [name, setName] = useState('')

  const todayKey = dateKey()
  // los últimos 7 días, de más viejo a hoy
  const last7 = Array.from({ length: 7 }, (_, i) => subDays(new Date(), 6 - i))
  const doneToday = habits.filter((h) => h.completedDates.includes(todayKey)).length

  function addHabit(e) {
    e.preventDefault()
    const title = name.trim()
    if (!title) return
    setHabits([
      ...habits,
      { id: crypto.randomUUID(), name: title, completedDates: [] },
    ])
    setName('')
  }

  function toggleDay(id, key) {
    setHabits(
      habits.map((h) => {
        if (h.id !== id) return h
        const isDone = h.completedDates.includes(key)
        return {
          ...h,
          completedDates: isDone
            ? h.completedDates.filter((d) => d !== key)
            : [...h.completedDates, key],
        }
      })
    )
  }

  function deleteHabit(id) {
    setHabits(habits.filter((h) => h.id !== id))
  }

  return (
    <div>
      <h2>Hábitos</h2>
      <p className="habits__subtitle">
        {habits.length === 0
          ? 'Creá tu primer hábito.'
          : `Hoy completaste ${doneToday} de ${habits.length}.`}
      </p>

      <form className="habits__form" onSubmit={addHabit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nuevo hábito (ej: Programar 1 hora)"
        />
        <button type="submit">Agregar</button>
      </form>

      <div className="habits__list">
        {habits.map((habit) => {
          const streak = getStreak(habit.completedDates)
          return (
            <article key={habit.id} className="card habit">
              <div className="habit__info">
                <h3>{habit.name}</h3>
                <span className="habit__streak">
                  <Flame size={14} /> {streak} {streak === 1 ? 'día' : 'días'} de racha
                </span>
              </div>

              <div className="habit__days">
                {last7.map((day) => {
                  const key = dateKey(day)
                  const done = habit.completedDates.includes(key)
                  return (
                    <button
                      key={key}
                      className={`habit__day${done ? ' habit__day--done' : ''}${
                        key === todayKey ? ' habit__day--today' : ''
                      }`}
                      onClick={() => toggleDay(habit.id, key)}
                      title={format(day, "EEEE d 'de' MMMM", { locale: es })}
                    >
                      {format(day, 'EEEEE', { locale: es }).toUpperCase()}
                    </button>
                  )
                })}
              </div>

              <button
                className="habit__delete"
                onClick={() => deleteHabit(habit.id)}
                aria-label="Eliminar hábito"
              >
                <Trash2 size={16} />
              </button>
            </article>
          )
        })}
      </div>
    </div>
  )
}