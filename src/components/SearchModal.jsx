import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import useGlobalSearch from '../hooks/useGlobalSearch'
import './SearchModal.css'

export default function SearchModal({ onClose }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const results = useGlobalSearch(query)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function go(result) {
    navigate(result.to)
    onClose()
  }

  function handleChange(e) {
    setQuery(e.target.value)
    setActive(0)
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, results.length - 1))
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    }
    if (e.key === 'Enter' && results[active]) go(results[active])
  }

  return (
    <div className="search__overlay" onClick={onClose}>
      <div
        className="search card"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="search__input">
          <Search size={18} />
          <input
            ref={inputRef}
            value={query}
            onChange={handleChange}
            placeholder="Buscar tareas, notas, proyectos, eventos..."
          />
          <kbd>Esc</kbd>
        </div>

        <ul className="search__results">
          {results.map((r, i) => (
            <li key={`${r.type}-${r.id}`}>
              <button
                className={`search__item${i === active ? ' search__item--active' : ''}`}
                onClick={() => go(r)}
                onMouseEnter={() => setActive(i)}
              >
                <span className="search__type">{r.type}</span>
                <span className="search__title">{r.title}</span>
                <span className="search__sub">{r.subtitle}</span>
              </button>
            </li>
          ))}
          {query && results.length === 0 && (
            <li className="widget__empty">Sin resultados.</li>
          )}
          {!query && (
            <li className="widget__empty">Escribí para buscar en todo LIFE OS.</li>
          )}
        </ul>
      </div>
    </div>
  )
}