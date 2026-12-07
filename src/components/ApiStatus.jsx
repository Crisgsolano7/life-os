import { useSyncExternalStore } from 'react'
import { status } from '../services/status'
import './ApiStatus.css'

export default function ApiStatus() {
  const { pending, error } = useSyncExternalStore(
    status.subscribe,
    status.getSnapshot
  )

  return (
    <>
      {pending > 0 && <div className="api-loading" />}
      {error && (
        <div className="api-error" role="alert">
          <span>{error}</span>
          <button onClick={status.dismiss}>Cerrar</button>
        </div>
      )}
    </>
  )
}