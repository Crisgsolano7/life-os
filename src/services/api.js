import { status } from './status'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

async function request(path, options = {}) {
  status.start()
  try {
    let response
    try {
      response = await fetch(`${BASE_URL}/api${path}`, {
        method: options.method ?? 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      })
    } catch {
      throw new Error('No se pudo conectar con el servidor. ¿Está encendido?')
    }

    if (!response.ok) {
      let message = `Error del servidor (${response.status})`
      try {
        message = (await response.json()).error ?? message
      } catch {
        // la respuesta no traía JSON
      }
      throw new Error(message)
    }

    const data = response.status === 204 ? null : await response.json()
    status.finish()
    return data
  } catch (err) {
    status.finish(err.message)
    throw err
  }
}

export const api = {
  list: (resource) => request(`/${resource}`),
  create: (resource, data) => request(`/${resource}`, { method: 'POST', body: data }),
  update: (resource, id, data) =>
    request(`/${resource}/${id}`, { method: 'PATCH', body: data }),
  remove: (resource, id) => request(`/${resource}/${id}`, { method: 'DELETE' }),
}