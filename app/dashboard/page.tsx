import { getMetricSummary } from '@/lib/dashboard/queries'
import MetricCards from '@/components/dashboard/MetricCards'
import { getLeaderboard } from '@/lib/dashboard/leaderboard'
import Leaderboard from '@/components/dashboard/LeaderBoard'
import { getSpeedingSeries } from '@/lib/dashboard/speeding'
import SpeedingChart from '@/components/dashboard/SpeedingChart'

export default async function DashboardPage() {
  const m = await getMetricSummary()
  const leaderboard = await getLeaderboard()
  const { bars, zones } = await getSpeedingSeries()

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

            <main className="w-full px-4 sm:px-6 py-6 space-y-6">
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
      </main>
    </div>
  )
}