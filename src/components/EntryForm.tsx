import { useState } from "react"
import type { Entry } from "../types/Entry"

type Props = {
  onSave: (entry: Entry) => void
}

export default function EntryForm({ onSave }: Props) {

  const [km, setKm] = useState("")
  const [minutes, setMinutes] = useState("")
  const [weight, setWeight] = useState("")
  const [notes, setNotes] = useState("")

  const submit = () => {
    const entry: Entry = {
      date: new Date().toISOString().slice(0,10),
      cyclingKm: Number(km),
      cyclingMinutes: Number(minutes),
      weight: Number(weight),
      notes
    }

    onSave(entry)
  }

  return (
    <div className="p-4 space-y-2">

      <input
        placeholder="km"
        value={km}
        onChange={e=>setKm(e.target.value)}
        className="border p-2 w-full"
      />

      <input
        placeholder="minutes"
        value={minutes}
        onChange={e=>setMinutes(e.target.value)}
        className="border p-2 w-full"
      />

      <input
        placeholder="weight"
        value={weight}
        onChange={e=>setWeight(e.target.value)}
        className="border p-2 w-full"
      />

      <textarea
        placeholder="notes"
        value={notes}
        onChange={e=>setNotes(e.target.value)}
        className="border p-2 w-full"
      />

      <button
        onClick={submit}
        className="bg-blue-500 text-white p-2 w-full"
      >
        Save
      </button>

    </div>
  )
}