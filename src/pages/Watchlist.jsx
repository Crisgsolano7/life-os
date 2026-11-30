import { useState } from 'react'
import { Trash2, Film, Tv } from 'lucide-react'
import useWatchlist from '../hooks/useWatchlist'
import StarRating from '../components/StarRating'
import './Watchlist.css'

const TYPES = ['película', 'serie']
const STATUSES = ['pendiente', 'viendo', 'vista']
const FILTERS = ['todas', ...STATUSES]

export default function Watchlist() {
  const { items, addItem, updateItem, deleteItem } = useWatchlist()
  const [title, setTitle] = useState('')
  const [type, setType] = useState('película')
  const [filter, setFilter] = useState('todas')

  function handleSubmit(e) {
    e.preventDefault()
    const clean = title.trim()
    if (!clean) return
    addItem(clean, type)
    setTitle('')
  }

  const visible =
    filter === 'todas' ? items : items.filter((i) => i.status === filter)

  const countFor = (f) =>
    f === 'todas' ? items.length : items.filter((i) => i.status === f).length

  return (
    <div>
      <h2>Watchlist</h2>
      <p className="watch__subtitle">Películas y series: lo que querés ver y lo que ya viste.</p>

      <form className="watch__form" onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título..."
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <button type="submit">Agregar</button>
      </form>

      <div className="watch__tabs">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`watch__tab${filter === f ? ' watch__tab--active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f} ({countFor(f)})
          </button>
        ))}
      </div>

      <ul className="watch__list">
        {visible.map((item) => (
          <li key={item.id} className={`card watch__item watch__item--${item.status}`}>
            <span className="watch__icon">
              {item.type === 'serie' ? <Tv size={18} /> : <Film size={18} />}
            </span>
            <span className="watch__title">{item.title}</span>
            <StarRating
              value={item.rating}
              onChange={(rating) => updateItem(item.id, { rating })}
            />
            <select
              className="watch__status"
              value={item.status}
              onChange={(e) => updateItem(item.id, { status: e.target.value })}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <button
              className="watch__delete"
              onClick={() => deleteItem(item.id)}
              aria-label="Eliminar"
            >
              <Trash2 size={16} />
            </button>
          </li>
        ))}
        {visible.length === 0 && (
          <li className="widget__empty">No hay nada en esta lista.</li>
        )}
      </ul>
    </div>
  )
}