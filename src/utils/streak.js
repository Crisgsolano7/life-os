import { format, subDays } from 'date-fns'

// Convierte una fecha en un texto como "2026-11-28"
export const dateKey = (date = new Date()) => format(date, 'yyyy-MM-dd')

// Cuenta cuántos días seguidos se cumplió el hábito
export function getStreak(completedDates) {
  const done = new Set(completedDates)
  let day = new Date()

  // si hoy todavía no lo hiciste, la racha cuenta desde ayer
  if (!done.has(dateKey(day))) day = subDays(day, 1)

  let streak = 0
  while (done.has(dateKey(day))) {
    streak++
    day = subDays(day, 1)
  }
  return streak
}