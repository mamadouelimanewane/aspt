import { useState } from 'react'

export function useLocalList<T>(key: string, initial: T[]) {
  const [items, setItems] = useState<T[]>(() => {
    try {
      const value: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
      return Array.isArray(value) ? (value as T[]) : initial
    } catch {
      return initial
    }
  })
  const [error, setError] = useState(false)
  function save(next: T[]) {
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setItems(next)
      setError(false)
      return true
    } catch {
      setError(true)
      return false
    }
  }
  return { items, save, error }
}
