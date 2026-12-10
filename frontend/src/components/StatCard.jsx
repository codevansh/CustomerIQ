import {
  Users,
  PoundSterling,
  CalendarDays,
  Repeat,
  Layers,
} from "lucide-react"

const iconMap = {
  users: Users,
  "pound-sterling": PoundSterling,
  calendar: CalendarDays,
  repeat: Repeat,
  layers: Layers,
}

const colorMap = {
  users: "bg-[#FFF0EB] text-[#F48067]",
  "pound-sterling": "bg-[#FFF5E5] text-[#E9A43C]",
  calendar: "bg-[#EAF5EF] text-[#55A987]",
  repeat: "bg-[#EAF3FC] text-[#378CDD]",
  layers: "bg-[#FFF0EB] text-[#F48067]",
}

function StatCard({ title, value, subtitle, icon }) {
  const Icon = iconMap[icon]

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">

      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${colorMap[icon]}`}>
          {Icon && <Icon size={21} strokeWidth={1.8} />}
        </div>
      </div>

      <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-800">
        {value}
      </h2>

      <p className="mt-2 text-xs text-slate-400">
        {subtitle}
      </p>

    </div>
  )
}

export default StatCard
