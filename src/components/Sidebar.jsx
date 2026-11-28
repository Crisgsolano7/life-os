import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  CalendarDays,
  Rocket,
  Repeat,
  StickyNote,
  Clapperboard,
} from 'lucide-react'
import './Sidebar.css'

const links = [
  { to: '/', label: 'Inicio', icon: LayoutDashboard },
  { to: '/calendario', label: 'Calendario', icon: CalendarDays },
  { to: '/proyectos', label: 'Proyectos', icon: Rocket },
  { to: '/habitos', label: 'Hábitos', icon: Repeat },
  { to: '/notas', label: 'Notas', icon: StickyNote },
  { to: '/watchlist', label: 'Watchlist', icon: Clapperboard },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h1 className="sidebar__logo">LIFE OS</h1>
      <nav>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              'sidebar__link' + (isActive ? ' sidebar__link--active' : '')
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}