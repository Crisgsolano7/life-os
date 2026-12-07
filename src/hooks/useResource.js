import { useState, useEffect, useCallback, useRef } from 'react'
import { api } from '../services/api'

export default function useResource(resource, { newestFirst = false } = {}) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const timers = useRef({}) // un temporizador por elemento (para guardar con demora)
  const pending = useRef({}) // cambios que todavía no se enviaron

  // carga la lista desde el servidor
  const load = useCallback(async () => {
    try {
      const data = await api.list(resource)
      setItems(newestFirst ? [...data].reverse() : data)
    } catch {
      // el aviso de error lo muestra el banner global (ApiStatus)
    } finally {
      setLoading(false)
    }
  }, [resource, newestFirst])

  useEffect(() => {
    load()
  }, [load])

  // si salís de la página con cambios sin enviar, se mandan antes de irte
  useEffect(() => {
    const timerMap = timers.current
    const pendingMap = pending.current
    return () => {
      Object.keys(pendingMap).forEach((id) => {
        clearTimeout(timerMap[id])
        api.update(resource, id, pendingMap[id]).catch(() => {})
      })
    }
  }, [resource])

  // crea: espera la respuesta del servidor (que genera el id)
  async function add(data) {
    try {
      const created = await api.create(resource, data)
      setItems((prev) => (newestFirst ? [created, ...prev] : [...prev, created]))
      return created
    } catch {
      return null
    }
  }

  // envía al servidor los cambios acumulados de un elemento
  async function flush(id) {
    const changes = pending.current[id]
    delete pending.current[id]
    if (!changes) return
    try {
      const saved = await api.update(resource, id, changes)
      setItems((prev) =>
        prev.map((i) => (i.id === id ? { ...i, updatedAt: saved.updatedAt } : i))
      )
    } catch {
      load() // si falló, se vuelve a pedir la lista para quedar en un estado correcto
    }
  }

  // modifica: se ve al instante en pantalla y se guarda en segundo plano
  function update(id, changes, { delay = 0 } = {}) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...changes } : i)))
    pending.current[id] = { ...pending.current[id], ...changes }
    clearTimeout(timers.current[id])
    timers.current[id] = setTimeout(() => flush(id), delay)
  }

  // elimina: desaparece al instante y, si el servidor falla, vuelve a aparecer
  async function remove(id) {
    clearTimeout(timers.current[id])
    delete pending.current[id]
    const previous = items
    setItems((prev) => prev.filter((i) => i.id !== id))
    try {
      await api.remove(resource, id)
    } catch {
      setItems(previous)
    }
  }

  return { items, loading, add, update, remove }
}