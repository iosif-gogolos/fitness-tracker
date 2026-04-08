import { useMemo, useState } from "react"
import type { Entry } from "../types/Entry"

type Props = {
  onSave: (entry: Entry) => void
  onCancel?: () => void
  onDone?: () => void
}

const todayISO = () => new Date().toISOString().slice(0, 10)

const toOptionalNumber = (v: string): number | undefined => {
  const trimmed = v.trim()
  if (!trimmed) return undefined
  const normalized = trimmed.replace(",", ".")
  const n = Number(normalized)
  return Number.isFinite(n) ? n : undefined
}

export default function EntryForm({ onSave, onCancel, onDone }: Props) {
  const [date, setDate] = useState(todayISO())
  const [km, setKm] = useState("")
  const [minutes, setMinutes] = useState("")
  const [weight, setWeight] = useState("")
  const [belly, setBelly] = useState("")
  const [calories, setCalories] = useState("")
  const [protein, setProtein] = useState("")
  const [notes, setNotes] = useState("")

  const canSave = useMemo(() => {
    // Mindestens ein Feld außer Datum muss gesetzt sein
    return Boolean(
      km.trim() ||
        minutes.trim() ||
        weight.trim() ||
        belly.trim() ||
        calories.trim() ||
        protein.trim() ||
        notes.trim()
    )
  }, [km, minutes, weight, belly, calories, protein, notes])

  const submit = () => {
    const entry: Entry = {
      date,
      cyclingKm: toOptionalNumber(km),
      cyclingMinutes: toOptionalNumber(minutes),
      weight: toOptionalNumber(weight),
      belly: toOptionalNumber(belly),
      calories: toOptionalNumber(calories),
      protein: toOptionalNumber(protein),
      notes: notes.trim() ? notes : undefined,
    }

    onSave(entry)
    onDone?.()
  }

  return (
    <div className="p-4 space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="text-left">
          <div className="text-sm text-gray-500 mb-1">Datum</div>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border p-2 w-full rounded"
          />
        </label>

        <label className="text-left">
          <div className="text-sm text-gray-500 mb-1">km</div>
          <input
            placeholder="z.B. 12.4"
            value={km}
            onChange={(e) => setKm(e.target.value)}
            inputMode="decimal"
            className="border p-2 w-full rounded"
          />
        </label>

        <label className="text-left">
          <div className="text-sm text-gray-500 mb-1">Minuten</div>
          <input
            placeholder="z.B. 45"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            inputMode="decimal"
            className="border p-2 w-full rounded"
          />
        </label>

        <label className="text-left">
          <div className="text-sm text-gray-500 mb-1">Gewicht (kg)</div>
          <input
            placeholder="z.B. 85"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            inputMode="decimal"
            className="border p-2 w-full rounded"
          />
        </label>

        <label className="text-left">
          <div className="text-sm text-gray-500 mb-1">Bauchumfang</div>
          <input
            placeholder="z.B. 1.15"
            value={belly}
            onChange={(e) => setBelly(e.target.value)}
            inputMode="decimal"
            className="border p-2 w-full rounded"
          />
        </label>

        <label className="text-left">
          <div className="text-sm text-gray-500 mb-1">Kalorien</div>
          <input
            placeholder="z.B. 2200"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            inputMode="numeric"
            className="border p-2 w-full rounded"
          />
        </label>

        <label className="text-left">
          <div className="text-sm text-gray-500 mb-1">Protein (g)</div>
          <input
            placeholder="z.B. 140"
            value={protein}
            onChange={(e) => setProtein(e.target.value)}
            inputMode="decimal"
            className="border p-2 w-full rounded"
          />
        </label>
      </div>

      <label className="text-left block">
        <div className="text-sm text-gray-500 mb-1">Notizen</div>
        <textarea
          placeholder="optional"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="border p-2 w-full rounded min-h-20"
        />
      </label>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          onClick={submit}
          disabled={!canSave}
          className="bg-blue-600 disabled:bg-blue-300 text-white p-2 w-full rounded"
        >
          Save
        </button>

        <button
          onClick={onCancel}
          className="border p-2 w-full rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}