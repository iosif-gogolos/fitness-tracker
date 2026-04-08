import type { Entry } from "../types/Entry"

const KEY = "fitness_entries"

export const loadEntries = (): Entry[] => {
  const data = localStorage.getItem(KEY)
  return data ? JSON.parse(data) : []
}

export const saveEntries = (entries: Entry[]) => {
  localStorage.setItem(KEY, JSON.stringify(entries))
}