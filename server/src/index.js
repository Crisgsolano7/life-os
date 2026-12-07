import express from 'express'
import cors from 'cors'
import { createCrudRouter } from './crud.js'
import { resources } from './resources.js'

const app = express()
const PORT = process.env.PORT || 3001

// CORS: el navegador solo deja que tu dashboard le hable a la API si la API lo permite
app.use(
  cors({
    origin: ['http://localhost:5173', 'https://life-os-phi-jet-66.vercel.app'],
  })
)
app.use(express.json())

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

// una ruta /api/<recurso> por cada recurso descrito en resources.js
for (const [name, fields] of Object.entries(resources)) {
  app.use(`/api/${name}`, createCrudRouter({ table: name, fields }))
}

// ruta que no existe
app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }))

// errores no previstos (por ejemplo, un JSON mal formado)
app.use((err, req, res, next) => {
  const status = err.status ?? 500
  if (status === 500) console.error(err)
  res.status(status).json({
    error: status === 500 ? 'Error interno del servidor' : 'Solicitud inválida',
  })
})

app.listen(PORT, () => console.log(`API lista en http://localhost:${PORT}`))