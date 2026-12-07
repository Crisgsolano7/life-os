import useResource from './useResource'

export default function useGoals() {
  const { items: goals, loading, add, update, remove } = useResource('goals')

  const stepsOf = (id) => goals.find((g) => g.id === id)?.steps ?? []

  return {
    goals,
    loading,
    addGoal: (title, term, deadline) => add({ title, term, deadline }),
    deleteGoal: remove,
    addStep: (goalId, title) =>
      update(goalId, {
        steps: [
          ...stepsOf(goalId),
          { id: crypto.randomUUID(), title, done: false },
        ],
      }),
    toggleStep: (goalId, stepId) =>
      update(goalId, {
        steps: stepsOf(goalId).map((s) =>
          s.id === stepId ? { ...s, done: !s.done } : s
        ),
      }),
    deleteStep: (goalId, stepId) =>
      update(goalId, {
        steps: stepsOf(goalId).filter((s) => s.id !== stepId),
      }),
  }
}