import { createClient } from '@/lib/supabase/server'

export async function getMetricSummary() {
  const supabase = await createClient()

  // current week window (Mon–Sun)
  const now = new Date()
  const weekStart = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()

  const { count: tripsCount } = await supabase
    .from('trips')
    .select('*', { count: 'exact', head: true })
    .gte('start_time', weekStart)

  const { count: eventsCount } = await supabase
    .from('speeding_events')
    .select('*', { count: 'exact', head: true })
    .gte('recorded_at', weekStart)

  // drivers with zero events this week
  const { data: drivers } = await supabase
    .from('drivers')
    .select('id, name, plate_number')

  const { data: eventsByDriver } = await supabase
    .from('speeding_events')
    .select('trip_id, trips(driver_id)')
    .gte('recorded_at', weekStart)

  const eventsPerDriver = new Map<string, number>()
  eventsByDriver?.forEach((e: any) => {
    const did = e.trips?.driver_id
    if (did) eventsPerDriver.set(did, (eventsPerDriver.get(did) ?? 0) + 1)
  })

  const totalDrivers = drivers?.length ?? 0
  const safeDrivers = (drivers ?? []).filter(
    (d) => (eventsPerDriver.get(d.id) ?? 0) === 0
  ).length

  // top speed this week
  const { data: topTrip } = await supabase
    .from('trips')
    .select('max_speed_kmh, driver_id, drivers(plate_number)')
    .gte('start_time', weekStart)
    .order('max_speed_kmh', { ascending: false })
    .limit(1)
    .maybeSingle()

  return {
    totalTrips: tripsCount ?? 0,
    speedingEvents: eventsCount ?? 0,
    safeDrivers,
    totalDrivers,
    topSpeed: topTrip?.max_speed_kmh ?? 0,
    topSpeedPlate: (topTrip as any)?.drivers?.plate_number ?? '—',
  }
}