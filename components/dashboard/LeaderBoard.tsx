'use client'

import type { LeaderRow } from '@/lib/dashboard/leaderboard'

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

const rankStyle = [
  'bg-yellow-400 text-white', // 1
  'bg-gray-300 text-gray-800', // 2
  'bg-amber-600 text-white', // 3
]

function scoreColor(score: number) {
  if (score >= 80) return 'bg-green-500'
  if (score >= 50) return 'bg-amber-500'
  return 'bg-red-500'
}

function badgeStyle(events: number) {
  if (events === 0) return 'bg-green-100 text-green-700'
  if (events <= 2) return 'bg-amber-100 text-amber-700'
  return 'bg-red-100 text-red-700'
}

export default function Leaderboard({ rows }: { rows: LeaderRow[] }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-800 mb-3">
        Safest drivers — this week
      </h2>

      <ul className="space-y-3">
        {rows.slice(0, 6).map((r, i) => (
          <li key={r.driverId} className="flex items-center gap-3">
            <span
              className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                rankStyle[i] ?? 'bg-gray-100 text-gray-600'
              }`}
            >
              {i + 1}
            </span>

            <div className="w-8 h-8 rounded-full bg-[#0f6e56]/10 text-[#0f6e56] flex items-center justify-center text-xs font-bold">
              {initials(r.name)}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {r.name}
              </p>
              <p className="text-xs text-gray-500">{r.plate}</p>
            </div>

            <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${scoreColor(r.score)}`}
                style={{ width: `${r.score}%` }}
              />
            </div>

            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badgeStyle(
                r.events
              )}`}
            >
              {r.events}
            </span>
          </li>
        ))}

        {rows.length === 0 && (
          <li className="text-sm text-gray-500">No drivers yet.</li>
        )}
      </ul>
    </div>
  )
}