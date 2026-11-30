import { dateKey } from './streak'

const PREFIX = 'life-os:'

// descarga un archivo JSON con todos los datos de la app
export function exportData() {
  const data = {}
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key.startsWith(PREFIX)) {
      data[key] = JSON.parse(localStorage.getItem(key))
    }
  }

  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `life-os-backup-${dateKey()}.json`
  link.click()
  URL.revokeObjectURL(url)
}

// lee un archivo de backup y lo guarda; lanza error si no es válido
export async function importData(file) {
  const data = JSON.parse(await file.text())
  const keys = Object.keys(data).filter((k) => k.startsWith(PREFIX))
  if (keys.length === 0) {
    throw new Error('El archivo no tiene datos de LIFE OS')
  }
  keys.forEach((k) => localStorage.setItem(k, JSON.stringify(data[k])))
  return keys.length
}

export function clearData() {
  Object.keys(localStorage)
    .filter((k) => k.startsWith(PREFIX))
    .forEach((k) => localStorage.removeItem(k))
}