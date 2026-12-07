import useResource from './useResource'

export default function useTasks() {
  const { items, loading, add, update, remove } = useResource('tasks')

  function toggleTask(id) {
    const task = items.find((t) => t.id === id)
    if (task) update(id, { done: !task.done })
  }

  return { tasks: items, loading, addTask: add, toggleTask, deleteTask: remove }
}