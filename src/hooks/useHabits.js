import useResource from './useResource'

export default function useHabits() {
  const { items: habits, loading, add, update, remove } = useResource('habits')

  // marca o desmarca un día de un hábito
  function toggleDay(id, key) {
    const habit = habits.find((h) => h.id === id)
    if (!habit) return
    const done = habit.completedDates.includes(key)
    update(id, {
      completedDates: done
        ? habit.completedDates.filter((d) => d !== key)
        : [...habit.completedDates, key],
    })
  }

  return {
    habits,
    loading,
    addHabit: (name) => add({ name }),
    toggleDay,
    deleteHabit: remove,
  }
}