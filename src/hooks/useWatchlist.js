import useLocalStorage from './useLocalStorage'

export default function useWatchlist() {
  const [items, setItems] = useLocalStorage('life-os:watchlist', [])

  function addItem(title, type) {
    setItems([
      { id: crypto.randomUUID(), title, type, status: 'pendiente', rating: 0 },
      ...items,
    ])
  }

  function updateItem(id, changes) {
    setItems(items.map((i) => (i.id === id ? { ...i, ...changes } : i)))
  }

  function deleteItem(id) {
    setItems(items.filter((i) => i.id !== id))
  }

  return { items, addItem, updateItem, deleteItem }
}