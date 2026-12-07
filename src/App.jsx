import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Menu, Search } from 'lucide-react'
import Sidebar from './components/Sidebar'
import SearchModal from './components/SearchModal'
import Home from './pages/Home'
import Calendar from './pages/Calendar'
import Projects from './pages/Projects'
import Goals from './pages/Goals'
import Habits from './pages/Habits'
import Notes from './pages/Notes'
import Watchlist from './pages/Watchlist'
import Settings from './pages/Settings'
import ApiStatus from './components/ApiStatus'

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Ctrl+K (o Cmd+K en Mac) abre el buscador desde cualquier página
  useEffect(() => {
    function onKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="app">
      {/* barra superior: solo se ve en celular */}
      <header className="topbar">
        <button onClick={() => setMenuOpen(true)} aria-label="Abrir menú">
          <Menu size={20} />
        </button>
        <span className="topbar__logo">LIFE OS</span>
        <button onClick={() => setSearchOpen(true)} aria-label="Buscar">
          <Search size={20} />
        </button>
      </header>

      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSearch={() => setSearchOpen(true)}
      />
      {menuOpen && (
        <div className="backdrop" onClick={() => setMenuOpen(false)} />
      )}

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calendario" element={<Calendar />} />
          <Route path="/proyectos" element={<Projects />} />
          <Route path="/objetivos" element={<Goals />} />
          <Route path="/habitos" element={<Habits />} />
          <Route path="/notas" element={<Notes />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/configuracion" element={<Settings />} />
        </Routes>
      </main>

      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
<ApiStatus />
    </div>
  )
}