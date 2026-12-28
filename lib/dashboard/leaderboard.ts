import { createClient } from '@/lib/supabase/server'

export type LeaderRow = {
  driverId: string
  name: string
  plate: string
  events: number
  score: number
}

export async function getLeaderboard(): Promise<LeaderRow[]> {
  const supabase = await createClient()

  const now = new Date()
  const weekStart = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()

  const { data: drivers } = await supabase
    .from('drivers')
    .select('id, name, plate_number')

  const { data: events } = await supabase
    .from('speeding_events')
    .select('trips(driver_id)')
    .gte('recorded_at', weekStart)

  const counts = new Map<string, number>()
  events?.forEach((e: any) => {
    const did = e.trips?.driver_id
    if (did) counts.set(did, (counts.get(did) ?? 0) + 1)
  })

  const rows: LeaderRow[] = (drivers ?? []).map((d) => {
    const ev = counts.get(d.id) ?? 0
    const score = Math.max(0, 100 - ev * 10)
    return {
      driverId: d.id,
      name: d.name,
      plate: d.plate_number,
      events: ev,
      score,
    }
  })

  return rows.sort((a, b) => b.score - a.score)
}