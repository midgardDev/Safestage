import { getMetricSummary } from '@/lib/dashboard/queries'
import { getLeaderboard } from '@/lib/dashboard/leaderboard'
import { getSpeedingSeries } from '@/lib/dashboard/speeding'
import MetricCards from '@/components/dashboard/MetricCards'
import Leaderboard from '@/components/dashboard/Leaderboard'
import SpeedingChart from '@/components/dashboard/SpeedingChart'
import DashboardTabs from '@/components/dashboard/DashboardTabs'

export default async function DashboardPage() {
  const [m, leaderboard, { bars, zones }] = await Promise.all([
    getMetricSummary(),
    getLeaderboard(),
    getSpeedingSeries(),
  ])

  const overview = (
    <div className="space-y-6">
      <MetricCards
        totalTrips={m.totalTrips}
        speedingEvents={m.speedingEvents}
        safeDrivers={m.safeDrivers}
        totalDrivers={m.totalDrivers}
        topSpeed={m.topSpeed}
        topSpeedPlate={m.topSpeedPlate}
      />
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Leaderboard rows={leaderboard} />
        <SpeedingChart bars={bars} zones={zones} />
      </section>
    </div>
  )

  const leaderboardTab = (
    <Leaderboard rows={leaderboard} />
  )

  const mapTab = (
    <div className="bg-white rounded-lg border border-gray-200 p-8 text-center text-gray-400">
      Map coming in Step 7…
    </div>
  )

  const reportsTab = (
    <div className="bg-white rounded-lg border border-gray-200 p-8 text-center text-gray-400">
      Reports coming in Step 8…
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-[#0f6e56] text-white">
        <div className="w-full px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-tight">SafeStage</span>
              <span className="text-xs text-green-100 leading-tight">
                Githurai 45 SACCO · Last 7 days
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-700 text-green-100">
                {m.totalDrivers} drivers active
              </span>
              <div className="w-9 h-9 rounded-full bg-green-200 text-[#0f6e56] flex items-center justify-center text-sm font-bold">
                JM
              </div>
            </div>
          </div>
        </div>
      </header>

      <DashboardTabs
        overview={overview}
        leaderboard={leaderboardTab}
        map={mapTab}
        reports={reportsTab}
      />
    </div>
  )
}