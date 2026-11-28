import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import TaskList from '../components/TaskList'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Buen día.'
  if (hour < 20) return 'Buenas tardes.'
  return 'Buenas noches.'
}

export default function Home() {
  const today = format(new Date(), "EEEE d 'de' MMMM", { locale: es })

  return (
    <div>
      <p style={{ color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: 12 }}>
        {today}
      </p>
      <h2>{getGreeting()}</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
        Un nuevo día para avanzar.
      </p>
      <TaskList />
    </div>
  )
}