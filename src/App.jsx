import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import SearchModal from './components/SearchModal'
import Home from './pages/Home'
import Calendar from './pages/Calendar'
import Projects from './pages/Projects'
import Habits from './pages/Habits'
import Notes from './pages/Notes'
import Watchlist from './pages/Watchlist'
import Goals from './pages/Goals'
import Settings from './pages/Settings'

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false)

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
      <Sidebar onSearch={() => setSearchOpen(true)} />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calendario" element={<Calendar />} />
          <Route path="/proyectos" element={<Projects />} />
          <Route path="/habitos" element={<Habits />} />
          <Route path="/notas" element={<Notes />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/objetivos" element={<Goals />} />
          <Route path="/configuracion" element={<Settings />} />
        </Routes>
      </main>
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </div>
  )
}