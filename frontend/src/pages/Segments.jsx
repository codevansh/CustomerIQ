
import { useEffect, useState } from "react"
import { getSegments } from "../services/api"
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts"

const SEGMENT_COLORS = {
  0: "#F48067",
  1: "#FDBF68",
  2: "#378CDD",
}

function Segments() {
  const [segments, setSegments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchSegments = async () => {
      try {
        const data = await getSegments()
        setSegments(data)
      } catch (err) {
        setError("Unable to load customer segments.")
      } finally {
        setLoading(false)
      }
    }

    fetchSegments()
  }, [])

  if (loading) {
    return <p className="p-8 text-slate-500">Loading segments...</p>
  }

  if (error) {
    return <p className="p-8 text-red-500">{error}</p>
  }

  const chartData = segments.map((segment) => ({
    ...segment,
    fill: SEGMENT_COLORS[segment.Cluster],
  }))

  const formatCurrency = (value) =>
    `£${Number(value).toLocaleString("en-GB", {
      maximumFractionDigits: 2,
    })}`

  return (
    <div className="space-y-7 p-8">

      {/* Page Heading */}
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          Customer Segments
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Understand your customers through KMeans clustering and RFM analysis.
        </p>
      </div>

      {/* Segment Summary Cards */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">

        {segments.map((segment) => (
          <div
            key={segment.Cluster}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="mb-4 flex items-center justify-between">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: SEGMENT_COLORS[segment.Cluster] }}
              />
              <span className="text-sm font-medium text-slate-400">
                Cluster {segment.Cluster}
              </span>
            </div>

            <h3 className="text-base font-bold text-slate-800">
              {segment.segment_name}
            </h3>

            <h2 className="mt-4 text-3xl font-bold text-slate-800">
              {segment.customer_count.toLocaleString("en-IN")}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {segment.customer_percentage}% of total customers
            </p>
          </div>
        ))}

      </section>

      {/* Charts */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Customer Distribution */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800">
            Customer Distribution
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Share of customers in each segment
          </p>

          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="customer_count"
                  nameKey="segment_name"
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={105}
                  paddingAngle={4}
                  stroke="none"
                />

                <Tooltip
                  formatter={(value) =>
                    `${Number(value).toLocaleString("en-IN")} customers`
                  }
                />

                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Average Monetary Value */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800">
            Average Customer Value
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Average monetary contribution by segment
          </p>

          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 15, right: 15, left: 10, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />

                <XAxis
                  dataKey="segment_name"
                  tick={{ fontSize: 11 }}
                  interval={0}
                />

                <YAxis
                  tickFormatter={(value) => `£${value}`}
                  tick={{ fontSize: 11 }}
                />

                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                />

                <Bar
                  dataKey="average_monetary"
                  name="Average Monetary"
                  radius={[6, 6, 0, 0]}
                  fill="#378CDD"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </section>

      {/* RFM Comparison Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="p-6">
          <h3 className="text-lg font-bold text-slate-800">
            RFM Segment Comparison
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Compare customer behaviour across the three clusters.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-6 py-4">Segment</th>
                <th className="px-6 py-4">Customers</th>
                <th className="px-6 py-4">Avg. Recency</th>
                <th className="px-6 py-4">Avg. Frequency</th>
                <th className="px-6 py-4">Avg. Monetary</th>
                <th className="px-6 py-4">Median Monetary</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {segments.map((segment) => (
                <tr key={segment.Cluster} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-700">
                    {segment.segment_name}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {segment.customer_count.toLocaleString("en-IN")}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {segment.avg_recency} days
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {segment.avg_frequency}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {formatCurrency(segment.average_monetary)}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {formatCurrency(segment.median_monetary)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  )
}

export default Segments
