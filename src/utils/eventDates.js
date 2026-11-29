import { parseISO, isToday, isTomorrow, format } from 'date-fns'
import { es } from 'date-fns/locale'

export function formatEventDate(dateStr) {
  const date = parseISO(dateStr)
  if (isToday(date)) return 'Hoy'
  if (isTomorrow(date)) return 'Mañana'
  return format(date, 'EEE d MMM', { locale: es })
}