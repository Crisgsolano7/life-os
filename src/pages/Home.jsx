import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import TaskList from '../components/TaskList'
import UpcomingEvents from '../components/UpcomingEvents'
import ActiveProjects from '../components/ActiveProjects'
import HabitsToday from '../components/HabitsToday'
import useLocalStorage from '../hooks/useLocalStorage'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Buen día'
  if (hour < 20) return 'Buenas tardes'
  return 'Buenas noches'
}

export default function Home() {
  const today = format(new Date(), "EEEE d 'de' MMMM", { locale: es })
  const [name] = useLocalStorage('life-os:name', '')

  return (
    <div>
      <p style={{ color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: 12 }}>
        {today}
      </p>
      <h2>
        {getGreeting()}
        {name ? `, ${name}` : ''}.
      </h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
        Un nuevo día para avanzar.
      </p>
    <div className="home__grid">
     <TaskList />
     <UpcomingEvents />
     <ActiveProjects />
     <HabitsToday />
    </div>
    </div>
  )
}