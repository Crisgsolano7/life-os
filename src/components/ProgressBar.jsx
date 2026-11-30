import './ProgressBar.css'

export default function ProgressBar({ value }) {
  return (
    <div className="progress">
      <div className="progress__bar">
        <div className="progress__fill" style={{ width: `${value}%` }} />
      </div>
      <span className="progress__label">{value}%</span>
    </div>
  )
}