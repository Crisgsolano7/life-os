import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Calendar from './pages/Calendar'
import Projects from './pages/Projects'
import Habits from './pages/Habits'
import Notes from './pages/Notes'
import Watchlist from './pages/Watchlist'

export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calendario" element={<Calendar />} />
          <Route path="/proyectos" element={<Projects />} />
          <Route path="/habitos" element={<Habits />} />
          <Route path="/notas" element={<Notes />} />
          <Route path="/watchlist" element={<Watchlist />} />
        </Routes>
      </main>
    </div>
  )
}