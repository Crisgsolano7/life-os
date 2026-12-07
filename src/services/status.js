let state = { pending: 0, error: '' }
const listeners = new Set()

function set(changes) {
  state = { ...state, ...changes }
  listeners.forEach((listener) => listener())
}

export const status = {
  start: () => set({ pending: state.pending + 1 }),
  finish: (error = '') => set({ pending: state.pending - 1, error }),
  dismiss: () => set({ error: '' }),
  subscribe: (listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  getSnapshot: () => state,
}