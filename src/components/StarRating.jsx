import { Star } from 'lucide-react'
import './StarRating.css'

export default function StarRating({ value, onChange }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          className={`stars__btn${n <= value ? ' stars__btn--on' : ''}`}
          onClick={() => onChange(n === value ? 0 : n)}
          aria-label={`${n} estrellas`}
        >
          <Star size={16} fill={n <= value ? 'currentColor' : 'none'} />
        </button>
      ))}
    </div>
  )
}