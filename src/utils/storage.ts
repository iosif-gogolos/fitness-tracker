import type { Entry } from "../types/Entry"

const KEY = "fitness_entries"

const safeParseEntries = (raw: string | null): Entry[] => {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Entry[]) : []
  } catch {
    return []
  }
}

export const loadEntries = (): Entry[] => {
  try {
    const data = localStorage.getItem(KEY)
    return safeParseEntries(data)
  } catch {
    // iOS/Safari kann localStorage in manchen Modi blockieren
    return []
  }
}

export const saveEntries = (entries: Entry[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(entries))
  } catch {
    // bewusst ignorieren: UI soll weiter funktionieren, auch wenn Persistenz fehlschlägt
  }
}