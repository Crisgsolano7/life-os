import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  CalendarDays,
  Rocket,
  Repeat,
  StickyNote,
  Clapperboard,
  Search,
  Target,
  Settings,
} from 'lucide-react'
import './Sidebar.css'

const links = [
  { to: '/', label: 'Inicio', icon: LayoutDashboard },
  { to: '/calendario', label: 'Calendario', icon: CalendarDays },
  { to: '/proyectos', label: 'Proyectos', icon: Rocket },
  { to: '/habitos', label: 'Hábitos', icon: Repeat },
  { to: '/notas', label: 'Notas', icon: StickyNote },
  { to: '/watchlist', label: 'Watchlist', icon: Clapperboard },
  { to: '/objetivos', label: 'Objetivos', icon: Target },
]

export default function Sidebar({onSearch}) {
  return (
    <aside className="sidebar">
      <h1 className="sidebar__logo">LIFE OS</h1>
      <button className="sidebar__search" onClick={onSearch}>
  <Search size={16} />
  <span>Buscar</span>
  <kbd>Ctrl K</kbd>
</button>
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
      <div className="sidebar__bottom">
  <NavLink
    to="/configuracion"
    className={({ isActive }) =>
      'sidebar__link' + (isActive ? ' sidebar__link--active' : '')
    }
  >
    <Settings size={18} />
    Configuración
  </NavLink>
</div>
    </aside>
  )
}