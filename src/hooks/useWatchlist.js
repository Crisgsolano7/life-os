import useResource from './useResource'

export default function useWatchlist() {
  const { items, loading, add, update, remove } = useResource('watchlist', {
    newestFirst: true,
  })

  return {
    items,
    loading,
    addItem: (title, type) => add({ title, type }),
    updateItem: update,
    deleteItem: remove,
  }
}