import useLocalStorage from './useLocalStorage'
import useNotes from './useNotes'
import useProjects from './useProjects'
import useEvents from './useEvents'
import useWatchlist from './useWatchlist'
import { formatEventDate } from '../utils/eventDates'

// minúsculas y sin tildes: "Hábito" -> "habito"
const normalize = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export default function useGlobalSearch(query) {
  const [tasks] = useLocalStorage('life-os:tasks', [])
  const [habits] = useLocalStorage('life-os:habits', [])
  const { notes } = useNotes()
  const { projects } = useProjects()
  const { events } = useEvents()
  const { items } = useWatchlist()

  const q = normalize(query.trim())
  if (!q) return []

  const matches = (...fields) =>
    fields.some((f) => normalize(f || '').includes(q))

  const results = [
    ...tasks
      .filter((t) => matches(t.title))
      .map((t) => ({
        id: t.id,
        type: 'Tarea',
        title: t.title,
        subtitle: `Prioridad ${t.priority}`,
        to: '/',
      })),
    ...events
      .filter((e) => matches(e.title))
      .map((e) => ({
        id: e.id,
        type: 'Evento',
        title: e.title,
        subtitle: formatEventDate(e.date),
        to: '/calendario',
      })),
    ...projects
      .filter((p) =>
        matches(p.name, p.description, ...p.tasks.map((t) => t.title))
      )
      .map((p) => ({
        id: p.id,
        type: 'Proyecto',
        title: p.name,
        subtitle: p.status,
        to: '/proyectos',
      })),
    ...habits
      .filter((h) => matches(h.name))
      .map((h) => ({
        id: h.id,
        type: 'Hábito',
        title: h.name,
        subtitle: '',
        to: '/habitos',
      })),
    ...notes
      .filter((n) => matches(n.title, n.content, n.tags.join(' ')))
      .map((n) => ({
        id: n.id,
        type: 'Nota',
        title: n.title || 'Sin título',
        subtitle: n.content.slice(0, 60),
        to: '/notas',
      })),
    ...items
      .filter((i) => matches(i.title))
      .map((i) => ({
        id: i.id,
        type: 'Watchlist',
        title: i.title,
        subtitle: `${i.type} · ${i.status}`,
        to: '/watchlist',
      })),
  ]

  return results.slice(0, 30)
}