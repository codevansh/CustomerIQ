import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const segmentNames = {
  0: "High-Value",
  1: "At-Risk",
  2: "Regular",
}

const RevenueChart = ({ data = [] }) => {
  const chartData = data.map((item) => ({
    name: segmentNames[item.Cluster] || `Cluster ${item.Cluster}`,
    revenue: Number(item.revenue_percentage),
  }))

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-800">
        Revenue Contribution
      </h2>

      <p className="mb-5 text-sm text-slate-500">
        Revenue share by customer segment
      </p>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`} />
            <Tooltip formatter={(value) => [`${value}%`, "Revenue Share"]} />
            <Bar
              dataKey="revenue"
              fill="#378CDD"
              radius={[6, 6, 0, 0]}
              maxBarSize={65} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default RevenueChart
