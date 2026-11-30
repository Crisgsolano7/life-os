import useLocalStorage from './useLocalStorage'

export default function useProjects() {
  const [projects, setProjects] = useLocalStorage('life-os:projects', [])

  // cambia solo algunos campos de un proyecto
  function updateProject(id, changes) {
    setProjects(projects.map((p) => (p.id === id ? { ...p, ...changes } : p)))
  }

  function addProject(name, description) {
    setProjects([
      ...projects,
      { id: crypto.randomUUID(), name, description, status: 'idea', tasks: [] },
    ])
  }

  function deleteProject(id) {
    setProjects(projects.filter((p) => p.id !== id))
  }

  function setStatus(id, status) {
    updateProject(id, { status })
  }

  function addTask(projectId, title) {
    const project = projects.find((p) => p.id === projectId)
    updateProject(projectId, {
      tasks: [...project.tasks, { id: crypto.randomUUID(), title, done: false }],
    })
  }

  function toggleTask(projectId, taskId) {
    const project = projects.find((p) => p.id === projectId)
    updateProject(projectId, {
      tasks: project.tasks.map((t) =>
        t.id === taskId ? { ...t, done: !t.done } : t
      ),
    })
  }

  function deleteTask(projectId, taskId) {
    const project = projects.find((p) => p.id === projectId)
    updateProject(projectId, {
      tasks: project.tasks.filter((t) => t.id !== taskId),
    })
  }

  return {
    projects,
    addProject,
    deleteProject,
    setStatus,
    addTask,
    toggleTask,
    deleteTask,
  }
}