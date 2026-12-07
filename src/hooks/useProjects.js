import useResource from './useResource'

export default function useProjects() {
  const { items: projects, loading, add, update, remove } = useResource('projects')

  const tasksOf = (id) => projects.find((p) => p.id === id)?.tasks ?? []

  return {
    projects,
    loading,
    addProject: (name, description) => add({ name, description }),
    deleteProject: remove,
    setStatus: (id, status) => update(id, { status }),
    addTask: (projectId, title) =>
      update(projectId, {
        tasks: [
          ...tasksOf(projectId),
          { id: crypto.randomUUID(), title, done: false },
        ],
      }),
    toggleTask: (projectId, taskId) =>
      update(projectId, {
        tasks: tasksOf(projectId).map((t) =>
          t.id === taskId ? { ...t, done: !t.done } : t
        ),
      }),
    deleteTask: (projectId, taskId) =>
      update(projectId, {
        tasks: tasksOf(projectId).filter((t) => t.id !== taskId),
      }),
  }
}