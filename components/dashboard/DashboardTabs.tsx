'use client'

import { useState, ReactNode } from 'react'

const TABS = ['overview', 'leaderboard', 'map', 'reports'] as const
type Tab = (typeof TABS)[number]

export default function DashboardTabs({
  overview,
  leaderboard,
  map,
  reports,
}: {
  overview: ReactNode
  leaderboard: ReactNode
  map: ReactNode
  reports: ReactNode
}) {
  const [active, setActive] = useState<Tab>('overview')

  const content: Record<Tab, ReactNode> = {
    overview,
    leaderboard,
    map,
    reports,
  }

  return (
    <>
      <nav className="bg-white border-b border-gray-200">
        <div className="w-full px-4 sm:px-6">
          <div className="flex gap-1 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`px-4 py-3 text-sm font-medium capitalize whitespace-nowrap border-b-2 transition-colors ${
                  active === tab
                    ? 'border-[#0f6e56] text-[#0f6e56]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="w-full px-4 sm:px-6 py-6">
        {content[active]}
      </main>
    </>
  )
}