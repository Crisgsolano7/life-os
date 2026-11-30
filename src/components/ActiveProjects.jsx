import { Link } from 'react-router-dom'
import useProjects from '../hooks/useProjects'
import ProgressBar from './ProgressBar'
import { getProgress } from '../utils/progress'

export default function ActiveProjects() {
  const { projects } = useProjects()
  const active = projects.filter((p) => p.status === 'en curso')

  return (
    <section className="card">
      <header className="widget__header">
        <h3>Proyectos activos</h3>
        <Link to="/proyectos">Ver todo</Link>
      </header>
      <ul className="widget__list">
        {active.map((p) => (
          <li key={p.id}>
            <span className="widget__item-title">{p.name}</span>
            <ProgressBar value={getProgress(p.tasks)} />
          </li>
        ))}
        {active.length === 0 && (
          <li className="widget__empty">No tenés proyectos en curso.</li>
        )}
      </ul>
    </section>
  )
}