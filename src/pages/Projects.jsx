import { useState } from 'react'
import useProjects from '../hooks/useProjects'
import ProjectCard from '../components/ProjectCard'
import './Projects.css'

export default function Projects() {
  const {
    projects,
    addProject,
    deleteProject,
    setStatus,
    addTask,
    toggleTask,
    deleteTask,
  } = useProjects()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const clean = name.trim()
    if (!clean) return
    addProject(clean, description.trim())
    setName('')
    setDescription('')
  }

  return (
    <div>
      <h2>Proyectos</h2>
      <p className="projects__subtitle">
        Tus proyectos de programación, robótica e ideas, con su progreso.
      </p>

      <form className="projects__form" onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nombre del proyecto"
        />
        <input
          className="projects__desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descripción (opcional)"
        />
        <button type="submit">Crear</button>
      </form>

      <div className="projects__grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onStatus={setStatus}
            onDelete={deleteProject}
            onAddTask={addTask}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
          />
        ))}
      </div>

      {projects.length === 0 && (
        <p className="projects__empty">Todavía no tenés proyectos. ¡Creá el primero!</p>
      )}
    </div>
  )
}