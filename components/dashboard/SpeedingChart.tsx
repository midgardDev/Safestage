'use client'

import type { DayBar, ZoneRow } from '@/lib/dashboard/speeding'

function barColor(count: number) {
  if (count === 0) return 'bg-green-300'
  if (count <= 3) return 'bg-amber-400'
  return 'bg-red-500'
}

export default function SpeedingChart({
  bars,
  zones,
}: {
  bars: DayBar[]
  zones: ZoneRow[]
}) {
  const max = Math.max(1, ...bars.map((b) => b.count))

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm flex flex-col">
      <h2 className="text-sm font-semibold text-gray-800 mb-3">
        Speeding events — this week
      </h2>

      {/* 7-bar chart */}
      <div className="flex items-end justify-between gap-2 h-32 mb-4">
        {bars.map((b) => (
          <div key={b.label} className="flex flex-col items-center flex-1">
            <div className="w-full flex items-end justify-center h-24">
              <div
                className={`w-4 rounded-t ${barColor(b.count)}`}
                style={{ height: `${(b.count / max) * 100}%` }}
                title={`${b.count} events`}
              />
            </div>
            <span className="text-[10px] text-gray-500 mt-1">{b.label}</span>
          </div>
        ))}
      </div>

      {/* Top 3 zones */}
      <div className="border-t border-gray-100 pt-3 space-y-2">
        {zones.map((z) => (
          <div key={z.zone} className="flex items-center justify-between text-sm">
            <span className="text-gray-700 truncate">{z.zone}</span>
            <span className="text-xs font-semibold text-red-600">
              {z.count} events
            </span>
          </div>
        ))}
        {zones.length === 0 && (
          <p className="text-xs text-gray-400">No events this week.</p>
        )}
      </div>
    </div>
  )
}