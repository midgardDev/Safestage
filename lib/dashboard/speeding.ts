import { createClient } from '@/lib/supabase/server'

export type DayBar = { label: string; count: number }
export type ZoneRow = { zone: string; count: number }

const ZONES: { name: string; lat: number; lng: number }[] = [
  { name: 'Thika Superhighway', lat: -1.2195, lng: 36.89 },
  { name: 'Outering Road', lat: -1.289, lng: 36.87 },
  { name: 'Kasarani–Mwiki', lat: -1.244, lng: 36.9 },
]

export async function getSpeedingSeries() {
  const supabase = await createClient()

  const now = new Date()
  const weekStart = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()

  const { data: events } = await supabase
    .from('speeding_events')
    .select('latitude, longitude, recorded_at')
    .gte('recorded_at', weekStart)

  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const bars: DayBar[] = labels.map((l) => ({ label: l, count: 0 }))

  const zoneCounts = new Map<string, number>(ZONES.map((z) => [z.name, 0]))

  events?.forEach((e: any) => {
    const d = new Date(e.recorded_at)
    const idx = (d.getDay() + 6) % 7 
    bars[idx].count += 1

    // nearest zone
    let best = ZONES[0].name
    let bestDist = Infinity
    for (const z of ZONES) {
      const dist = (z.lat - e.latitude) ** 2 + (z.lng - e.longitude) ** 2
      if (dist < bestDist) {
        bestDist = dist
        best = z.name
      }
    }
    zoneCounts.set(best, (zoneCounts.get(best) ?? 0) + 1)
  })

  const zones: ZoneRow[] = [...zoneCounts.entries()]
    .map(([zone, count]) => ({ zone, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)

  return { bars, zones }
}