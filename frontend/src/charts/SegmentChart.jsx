import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

const COLORS = ["#F48067", "#FDBF68", "#378CDD"]

function SegmentChart({ data }) {
  const chartData = data.map((entry, index) => ({
    ...entry,
    fill: COLORS[index % COLORS.length],
  }))

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-800">
          Customer Segmentation
        </h3>

        <p className="mt-1 text-sm text-slate-400">
          Distribution of customers across the three segments
        </p>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="customer_count"
              nameKey="segment_name"
              cx="50%"
              cy="52%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={4}
              stroke="none"/>

            <Tooltip
              formatter={(value) => [
                `${Number(value).toLocaleString("en-IN")} customers`,
                "Customers",
              ]}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
              }}/>

            <Legend
              iconType="circle"
              iconSize={9} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default SegmentChart
