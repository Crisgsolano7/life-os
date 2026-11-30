import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  CalendarDays,
  Rocket,
  Target,
  Repeat,
  StickyNote,
  Clapperboard,
  Search,
  Settings,
  X,
} from 'lucide-react'
import './Sidebar.css'

const links = [
  { to: '/', label: 'Inicio', icon: LayoutDashboard },
  { to: '/calendario', label: 'Calendario', icon: CalendarDays },
  { to: '/proyectos', label: 'Proyectos', icon: Rocket },
  { to: '/objetivos', label: 'Objetivos', icon: Target },
  { to: '/habitos', label: 'Hábitos', icon: Repeat },
  { to: '/notas', label: 'Notas', icon: StickyNote },
  { to: '/watchlist', label: 'Watchlist', icon: Clapperboard },
]

const linkClass = ({ isActive }) =>
  'sidebar__link' + (isActive ? ' sidebar__link--active' : '')

export default function Sidebar({ open, onClose, onSearch }) {
  return (
    <aside className={`sidebar${open ? ' sidebar--open' : ''}`}>
      <div className="sidebar__top">
        <h1 className="sidebar__logo">LIFE OS</h1>
        <button
          className="sidebar__close"
          onClick={onClose}
          aria-label="Cerrar menú"
        >
          <X size={18} />
        </button>
      </div>

      <button
        className="sidebar__search"
        onClick={() => {
          onClose()
          onSearch()
        }}
      >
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
            className={linkClass}
            onClick={onClose}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__bottom">
        <NavLink to="/configuracion" className={linkClass} onClick={onClose}>
          <Settings size={18} />
          Configuración
        </NavLink>
      </div>
    </aside>
  )
}