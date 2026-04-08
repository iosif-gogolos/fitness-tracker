import type { Entry } from "../types/Entry"

type Props = {
  entries: Entry[]
  onNewEntry: () => void
}

const byDateDesc = (a: Entry, b: Entry) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)

const formatNumber = (n?: number) => (typeof n === "number" && Number.isFinite(n) ? n : undefined)

export default function Dashboard({ entries, onNewEntry }: Props) {
  const sorted = [...entries].sort(byDateDesc)
  const latest = sorted[0]

  const totalKm = sorted.reduce((sum, e) => sum + (e.cyclingKm ?? 0), 0)
  const totalMin = sorted.reduce((sum, e) => sum + (e.cyclingMinutes ?? 0), 0)

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="text-left">
          <div className="text-lg font-semibold">Dashboard</div>
          <div className="text-sm text-gray-500">
            Einträge: {entries.length} · Summe: {totalKm.toFixed(1)} km / {Math.round(totalMin)} min
          </div>
        </div>

        <button
          onClick={onNewEntry}
          className="bg-blue-600 text-white px-3 py-2 rounded whitespace-nowrap"
        >
          Neuer Eintrag
        </button>
      </div>

      <div className="border rounded p-3 text-left">
        <div className="text-sm text-gray-500 mb-2">Letzter Eintrag</div>
        {!latest ? (
          <div className="text-sm">Noch keine Daten gespeichert.</div>
        ) : (
          <div className="space-y-1">
            <div className="font-medium">{latest.date}</div>
            {formatNumber(latest.cyclingKm) !== undefined && <div>{latest.cyclingKm} km</div>}
            {formatNumber(latest.cyclingMinutes) !== undefined && <div>{latest.cyclingMinutes} min</div>}
            {formatNumber(latest.weight) !== undefined && <div>{latest.weight} kg</div>}
            {formatNumber(latest.belly) !== undefined && <div>{latest.belly} Bauchumfang</div>}
            {formatNumber(latest.calories) !== undefined && <div>{latest.calories} kcal</div>}
            {formatNumber(latest.protein) !== undefined && <div>{latest.protein} g Protein</div>}
            {latest.notes && <div className="text-gray-500">{latest.notes}</div>}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <div className="text-left text-sm text-gray-500">Alle Einträge</div>
        {sorted.map((e, i) => (
          <div key={`${e.date}-${i}`} className="border rounded p-3 text-left">
            <div className="font-medium">{e.date}</div>
            <div className="text-sm text-gray-600">
              {e.cyclingKm ?? "-"} km · {e.cyclingMinutes ?? "-"} min · {e.weight ?? "-"} kg
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}