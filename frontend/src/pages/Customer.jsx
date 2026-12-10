import { useState, useEffect } from "react"
import { Search, UserRound, CalendarDays, Repeat, PoundSterling, Target } from "lucide-react"
import { getCustomer } from "../services/api"

function CustomerExplorer({ initialCustomerId }) {
  const [customerId, setCustomerId] = useState("")
  const [customer, setCustomer] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const fetchCustomer = async (id) => {
    try {
      setLoading(true)
      setError("")
      setCustomer(null)

      const data = await getCustomer(id)
      setCustomer(data)
    } catch (err) {
      setError(
        err.response?.status === 404
          ? "Customer not found. Please check the Customer ID."
          : "Unable to fetch customer details. Please try again."
      )
      {
        loading && (
          <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-700">
            Fetching customer profile...
          </div>
        )
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (initialCustomerId) {
      setCustomerId(String(initialCustomerId))
      fetchCustomer(String(initialCustomerId))
    }
  }, [initialCustomerId])

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!customerId.trim()) {
      setError("Please enter a Customer ID")
      return
    }
    await fetchCustomer(customerId.trim())
  }

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
      maximumFractionDigits: 2,
    }).format(value)

  return (
    <div className="space-y-7 p-6 md:p-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Customer Explorer
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Search and explore individual customer profiles and their RFM metrics.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row">

        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

          <input
            type="number"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            placeholder="Enter Customer ID (e.g. 12346)"
            className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue focus:ring-2 focus:ring-blue/15" />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-blue px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? "Searching..." : "Search Customer"}
        </button>
      </form>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {!customer && !loading && !error && (
        <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">

          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue">
            <UserRound size={30} />
          </div>

          <h2 className="font-semibold text-slate-700">
            Find a Customer
          </h2>

          <p className="mt-2 max-w-sm text-sm text-slate-400">
            Enter a Customer ID above to view their profile, RFM metrics, and recommended strategy.
          </p>
        </div>
      )}

      {customer && (
        <>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0EB] text-coral">
                  <UserRound size={27} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Customer Profile</p>
                  <h2 className="text-xl font-bold text-slate-800">
                    Customer #{customer.customer_id}
                  </h2>
                </div>
              </div>

              <span className="w-fit rounded-full bg-[#EAF3FC] px-4 py-2 text-sm font-semibold text-blue">
                {customer.segment_name}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <MetricCard
              title="Recency"
              value={`${customer.recency} days`}
              description="Days since last purchase"
              icon={CalendarDays}
              color="text-[#F48067]"
              background="bg-[#FFF0EB]" />

            <MetricCard
              title="Frequency"
              value={customer.frequency}
              description="Number of unique invoices"
              icon={Repeat}
              color="text-[#378CDD]"
              background="bg-[#EAF3FC]" />

            <MetricCard
              title="Monetary"
              value={formatCurrency(customer.monetary)}
              description="Total customer spending"
              icon={PoundSterling}
              color="text-[#55A987]"
              background="bg-[#EAF5EF]" />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF5E5] text-[#E9A43C]">
                <Target size={22} />
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">
                  Recommended Strategy
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Suggested business action for this customer segment
                </p>
              </div>
            </div>

            <p className="mt-5 rounded-xl bg-slate-50 p-4 text-sm font-medium text-slate-700">
              {customer.recommended_strategy}
            </p>
          </div>
        </>
      )}
    </div>
  )
}

function MetricCard({ title, value, description, icon: Icon, color, background }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${background} ${color}`}>
          <Icon size={21} />
        </div>
      </div>

      <h3 className="mt-5 text-2xl font-bold text-slate-800">
        {value}
      </h3>
      <p className="mt-2 text-xs text-slate-400">{description}</p>
    </div>
  )
}

export default CustomerExplorer
