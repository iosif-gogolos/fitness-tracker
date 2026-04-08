import { useEffect, useMemo, useState } from "react"
import "./App.css"
import EntryForm from "./components/EntryForm"
import Dashboard from "./components/Dashboard"
import type { Entry } from "./types/Entry"
import { loadEntries, saveEntries } from "./utils/storage"

type View = "dashboard" | "new"

export function App() {
  const [entries, setEntries] = useState<Entry[]>(() => loadEntries())
  const [view, setView] = useState<View>("dashboard")

  useEffect(() => {
    saveEntries(entries)
  }, [entries])

  const addEntry = (entry: Entry) => {
    // Falls ein Eintrag mit gleichem Datum existiert, ersetze ihn (verhindert doppelte Tages-Einträge)
    setEntries((prev) => {
      const idx = prev.findIndex((e) => e.date === entry.date)
      if (idx === -1) return [...prev, entry]
      const copy = [...prev]
      copy[idx] = { ...copy[idx], ...entry }
      return copy
    })
  }

  const headerTitle = useMemo(() => (view === "dashboard" ? "Fitness Tracker" : "Neuer Eintrag"), [view])

  return (
    <div className="mx-auto w-full max-w-xl">
      <header className="px-4 pt-4">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold m-0">{headerTitle}</h1>

          <nav className="flex gap-2">
            <button
              onClick={() => setView("dashboard")}
              className={`px-3 py-2 rounded border ${
                view === "dashboard" ? "bg-gray-100" : "bg-transparent"
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setView("new")}
              className={`px-3 py-2 rounded border ${
                view === "new" ? "bg-gray-100" : "bg-transparent"
              }`}
            >
              + Eintrag
            </button>
          </nav>
        </div>
      </header>

      <main>
        {view === "dashboard" ? (
          <Dashboard entries={entries} onNewEntry={() => setView("new")} />
        ) : (
          <EntryForm
            onSave={addEntry}
            onCancel={() => setView("dashboard")}
            onDone={() => setView("dashboard")}
          />
        )}
      </main>
    </div>
  )
}

export default App