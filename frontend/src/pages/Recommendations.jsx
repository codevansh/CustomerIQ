
import { useEffect, useState } from "react"
import {
  Target,
  HeartHandshake,
  RefreshCcw,
  ShoppingBag,
  Users,
  Lightbulb,
} from "lucide-react"

import { getRecommendations } from "../services/api"

const segmentStyles = {
  0: {
    icon: HeartHandshake,
    color: "text-[#F48067]",
    background: "bg-[#FFF0EB]",
    border: "border-[#F48067]/20",
  },
  1: {
    icon: RefreshCcw,
    color: "text-[#378CDD]",
    background: "bg-[#EAF3FC]",
    border: "border-[#378CDD]/20",
  },
  2: {
    icon: ShoppingBag,
    color: "text-[#55A987]",
    background: "bg-[#EAF5EF]",
    border: "border-[#B5DECC]",
  },
}

function Recommendations() {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true)
        const data = await getRecommendations()
        setRecommendations(data)
        setError("")
      } catch (err) {
        setError("Unable to load recommendations. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    fetchRecommendations()
  }, [])

  const totalCustomers = recommendations.reduce(
    (sum, item) => sum + Number(item.customer_count || 0),
    0
  )

  if (loading) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">
        Loading recommendations...
      </div>
    )
  }

  if (error) {
    return (
      <div className="m-8 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
        {error}
      </div>
    )
  }

  return (
    <div className="space-y-7 p-6 md:p-8">

      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Recommendations
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Business strategies designed for each customer segment.
        </p>
      </div>

      {/* Summary */}
      <div className="rounded-2xl bg-linear-to-r from-blue to-[#65A9E9] p-6 text-white shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
            <Target size={29} />
          </div>

          <div>
            <p className="text-sm text-white/80">
              Customers Covered by Recommendations
            </p>
            <h2 className="mt-1 text-3xl font-bold">
              {totalCustomers.toLocaleString("en-IN")}
            </h2>
          </div>
        </div>

        <p className="mt-4 text-sm text-white/85">
          Three customer segments with distinct business strategies.
        </p>
      </div>

      {/* Recommendation cards */}
      <div>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-800">
            Segment-wise Strategies
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Recommended actions based on customer behaviour.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          {recommendations.map((item) => {
            const style = segmentStyles[item.cluster] || segmentStyles[0]
            const Icon = style.icon

            return (
              <div
                key={item.cluster}
                className={`flex flex-col rounded-2xl border ${style.border} bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md`}
              >
                {/* Segment header */}
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${style.background} ${style.color}`}
                  >
                    <Icon size={24} />
                  </div>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                    Cluster {item.cluster}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-800">
                  {item.segment_name}
                </h3>

                {/* Target audience */}
                <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                  <Users size={20} className="text-slate-400" />

                  <div>
                    <p className="text-xs text-slate-500">
                      Target Customers
                    </p>
                    <p className="font-bold text-slate-800">
                      {Number(item.customer_count).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                {/* Strategy */}
                <div className="mt-6">
                  <div className="flex items-center gap-2">
                    <Target size={17} className={style.color} />
                    <p className="text-sm font-semibold text-slate-700">
                      Recommended Strategy
                    </p>
                  </div>

                  <p className="mt-2 text-sm font-medium leading-6 text-slate-800">
                    {item.strategy}
                  </p>
                </div>

                {/* Objective */}
                <div className="mt-auto pt-6">
                  <div className="rounded-xl bg-[#FFF8ED] p-4">
                    <div className="flex items-center gap-2">
                      <Lightbulb size={17} className="text-[#E9A43C]" />
                      <p className="text-sm font-semibold text-slate-700">
                        Business Objective
                      </p>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.objective}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Recommendations
