import useLocalStorage from './useLocalStorage'

export default function useGoals() {
  const [goals, setGoals] = useLocalStorage('life-os:goals', [])

  function updateGoal(id, changes) {
    setGoals(goals.map((g) => (g.id === id ? { ...g, ...changes } : g)))
  }

  function addGoal(title, term, deadline) {
    setGoals([
      ...goals,
      { id: crypto.randomUUID(), title, term, deadline, steps: [] },
    ])
  }

  function deleteGoal(id) {
    setGoals(goals.filter((g) => g.id !== id))
  }

  function addStep(goalId, title) {
    const goal = goals.find((g) => g.id === goalId)
    updateGoal(goalId, {
      steps: [...goal.steps, { id: crypto.randomUUID(), title, done: false }],
    })
  }

  function toggleStep(goalId, stepId) {
    const goal = goals.find((g) => g.id === goalId)
    updateGoal(goalId, {
      steps: goal.steps.map((s) =>
        s.id === stepId ? { ...s, done: !s.done } : s
      ),
    })
  }

  function deleteStep(goalId, stepId) {
    const goal = goals.find((g) => g.id === goalId)
    updateGoal(goalId, { steps: goal.steps.filter((s) => s.id !== stepId) })
  }

  return { goals, addGoal, deleteGoal, addStep, toggleStep, deleteStep }
}