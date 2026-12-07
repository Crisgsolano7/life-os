const DATE = /^\d{4}-\d{2}-\d{2}$/ // 2026-12-31
const TIME = /^\d{2}:\d{2}$/ // 08:30

export const resources = {
  tasks: {
    title: { type: 'string', required: true },
    priority: { type: 'string', enum: ['alta', 'media', 'baja'], default: 'media' },
    done: { type: 'boolean', default: false },
  },

  events: {
    title: { type: 'string', required: true },
    date: { type: 'string', required: true, pattern: DATE },
    time: { type: 'string', default: '', pattern: TIME },
    category: {
      type: 'string',
      enum: ['examen', 'entrega', 'salida', 'personal'],
      default: 'personal',
    },
  },

  habits: {
    name: { type: 'string', required: true },
    completedDates: { type: 'json', default: [] },
  },

  projects: {
    name: { type: 'string', required: true },
    description: { type: 'string', default: '' },
    status: {
      type: 'string',
      enum: ['idea', 'en curso', 'pausado', 'terminado'],
      default: 'idea',
    },
    tasks: { type: 'json', default: [] },
  },

  goals: {
    title: { type: 'string', required: true },
    term: { type: 'string', enum: ['corto', 'mediano', 'largo'], default: 'corto' },
    deadline: { type: 'string', default: '', pattern: DATE },
    steps: { type: 'json', default: [] },
  },

  notes: {
    title: { type: 'string', default: '' },
    content: { type: 'string', default: '' },
    tags: { type: 'json', default: [] },
  },

  watchlist: {
    title: { type: 'string', required: true },
    type: { type: 'string', enum: ['película', 'serie'], default: 'película' },
    status: {
      type: 'string',
      enum: ['pendiente', 'viendo', 'vista'],
      default: 'pendiente',
    },
    rating: { type: 'number', min: 0, max: 5, default: 0 },
  },
}