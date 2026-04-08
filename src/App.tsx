import { useState } from 'react'
import './App.css'
import EntryForm from "./components/EntryForm"
import type { Entry } from "./types/Entry"
import { loadEntries, saveEntries } from "./utils/storage"

export function App() {

  const [entries, setEntries] = useState<Entry[]>(loadEntries())

  const addEntry = (entry: Entry) => {
    const updated = [...entries, entry]
    setEntries(updated)
    saveEntries(updated)
  }

  return (
    <div className="max-w-md mx-auto">

      <h1 className="text-xl font-bold p-4">
        Fitness Tracker
      </h1>

      <EntryForm onSave={addEntry} />

      <div className="p-4">

        {entries.map((e,i)=>(
          <div key={i} className="border p-2 mb-2">

            <div>{e.date}</div>
            <div>{e.cyclingKm} km</div>
            <div>{e.cyclingMinutes} min</div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default App
