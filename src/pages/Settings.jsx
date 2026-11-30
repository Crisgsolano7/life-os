import { useRef, useState } from 'react'
import { Download, Upload, Trash2 } from 'lucide-react'
import useLocalStorage from '../hooks/useLocalStorage'
import { exportData, importData, clearData } from '../utils/backup'
import './Settings.css'

export default function Settings() {
  const [name, setName] = useLocalStorage('life-os:name', '')
  const [error, setError] = useState('')
  const fileRef = useRef(null)

  async function handleImport(e) {
    const file = e.target.files[0]
    if (!file) return
    if (!window.confirm('Importar reemplaza tus datos actuales. ¿Continuar?')) {
      e.target.value = ''
      return
    }
    try {
      await importData(file)
      window.location.reload() // recarga para que todos los hooks lean lo nuevo
    } catch {
      setError('No se pudo importar: el archivo no es un backup válido de LIFE OS.')
      e.target.value = ''
    }
  }

  function handleClear() {
    if (!window.confirm('Se van a borrar TODOS tus datos. Esto no se puede deshacer. ¿Seguro?')) {
      return
    }
    clearData()
    window.location.reload()
  }

  return (
    <div className="settings">
      <h2>Configuración</h2>

      <section className="card settings__section">
        <h3>Perfil</h3>
        <p>Tu nombre aparece en el saludo de la pantalla de Inicio.</p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tu nombre"
        />
      </section>

      <section className="card settings__section">
        <h3>Tus datos</h3>
        <p>
          Todo se guarda en este navegador. Descargá un backup de vez en cuando,
          así podés recuperarlo si se borran los datos o cambiás de computadora.
        </p>
        <div className="settings__actions">
          <button onClick={exportData}>
            <Download size={16} /> Exportar backup
          </button>
          <button onClick={() => fileRef.current.click()}>
            <Upload size={16} /> Importar backup
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            onChange={handleImport}
            hidden
          />
        </div>
        {error && <p className="settings__error">{error}</p>}
      </section>

      <section className="card settings__section settings__danger">
        <h3>Zona peligrosa</h3>
        <p>Borra todos los datos de LIFE OS de este navegador.</p>
        <div className="settings__actions">
          <button className="settings__delete" onClick={handleClear}>
            <Trash2 size={16} /> Borrar todos los datos
          </button>
        </div>
      </section>
    </div>
  )
}