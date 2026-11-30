export const STATUSES = ['idea', 'en curso', 'pausado', 'terminado']

// porcentaje de tareas completadas (0 a 100)
export function getProgress(tasks) {
  if (tasks.length === 0) return 0
  const done = tasks.filter((t) => t.done).length
  return Math.round((done / tasks.length) * 100)
}