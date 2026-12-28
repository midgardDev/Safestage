'use client'

type Props = {
  totalTrips: number
  speedingEvents: number
  safeDrivers: number
  totalDrivers: number
  topSpeed: number
  topSpeedPlate: string
}

export default function MetricCards(props: Props) {
  const cards = [
    {
      label: 'Total trips',
      value: props.totalTrips,
      note: '+18 vs last week',
      noteColor: 'text-green-600',
    },
    {
      label: 'Speeding events',
      value: props.speedingEvents,
      note: '+5 vs last week',
      noteColor: 'text-red-600',
    },
    {
      label: 'Safe drivers',
      value: `${props.safeDrivers}/${props.totalDrivers}`,
      note: '0 events this week',
      noteColor: 'text-green-600',
    },
    {
      label: 'Top speed recorded',
      value: `${props.topSpeed} km/h`,
      note: `Driver ${props.topSpeedPlate}`,
      noteColor: 'text-red-600',
    },
  ]

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((c) => (
        <div
          key={c.label}
          className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm"
        >
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            {c.label}
          </p>
          <p className="mt-2 text-2xl font-bold text-gray-900">{c.value}</p>
          <p className={`mt-1 text-xs ${c.noteColor}`}>{c.note}</p>
        </div>
      ))}
    </section>
  )
}