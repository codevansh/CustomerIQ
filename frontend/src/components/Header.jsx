import { useEffect, useState } from "react"
import { Bell, Search, X, Users, AlertCircle } from "lucide-react"
import { getSegments } from "../services/api"

function Header({ activePage, onCustomerSearch }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchId, setSearchId] = useState("")
  const [searchError, setSearchError] = useState("")

  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [segments, setSegments] = useState([])
  const [notificationError, setNotificationError] = useState("")

  useEffect(() => {
    const fetchSegments = async () => {
      try {
        const data = await getSegments()
        setSegments(data)
      } catch (error) {
        setNotificationError("Unable to load business insights.")
      }
    }

    fetchSegments()
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()

    if (!searchId.trim()) {
      setSearchError("Please enter a Customer ID.")
      return
    }

    setSearchError("")
    setSearchOpen(false)
    setNotificationsOpen(false)
    onCustomerSearch(searchId.trim())
  }

  const highValue = segments.find((item) => item.Cluster === 0)
  const atRisk = segments.find((item) => item.Cluster === 1)
  const regular = segments.find((item) => item.Cluster === 2)

  const notifications = [
    highValue && {
      title: "High-value customer segment",
      message: `${highValue.customer_count.toLocaleString("en-IN")} customers belong to this segment.`,
      icon: Users,
      color: "text-[#F48067]",
      background: "bg-[#FFF0EB]",
    },
    atRisk && {
      title: "At-risk customers",
      message: `${atRisk.customer_count.toLocaleString("en-IN")} customers may need re-engagement.`,
      icon: AlertCircle,
      color: "text-[#378CDD]",
      background: "bg-[#EAF3FC]",
    },
    regular && {
      title: "Growth opportunity",
      message: `${regular.customer_count.toLocaleString("en-IN")} regular customers are potential cross-selling targets.`,
      icon: Users,
      color: "text-[#55A987]",
      background: "bg-[#EAF5EF]",
    },
  ].filter(Boolean)

  return (
    <header className="relative z-30 flex min-h-22 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6 md:px-8">
      {/* Page information */}
      <div className="min-w-0">
        <h1 className="truncate text-xl font-bold text-slate-800 sm:text-2xl">
          {activePage}
        </h1>

        <p className="mt-1 hidden text-sm text-slate-500 sm:block">
          Customer Intelligence & Segmentation System
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">

        <div className="relative">
          <button
            onClick={() => {
              setSearchOpen(!searchOpen)
              setNotificationsOpen(false)
              setSearchError("")
            }}
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-coral"
            aria-label="Search customers"
            title="Search customers">
            <Search size={20} />
          </button>

          {searchOpen && (
            <div className="absolute right-0 top-12 z-50 w-[min(320px,calc(100vw-2rem))] rounded-xl border border-slate-200 bg-white p-4 shadow-xl">

              <div className="mb-3 flex items-center justify-between">

                <h3 className="font-semibold text-slate-800">
                  Search Customer
                </h3>

                <button
                  onClick={() => setSearchOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                  aria-label="Close search">
                  <X size={17} />
                </button>
              </div>

              <form onSubmit={handleSearch} className="space-y-3">
                <input
                  type="number"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  placeholder="Enter Customer ID"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15" />

                {searchError && (
                  <p className="text-xs text-red-500">{searchError}</p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600">
                  Find Customer
                </button>
              </form>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => {
              setNotificationsOpen(!notificationsOpen)
              setSearchOpen(false)
            }}
            className="relative rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-coral"
            aria-label="View business notifications"
            title="Business insights">
            <Bell size={20} />

            {notifications.length > 0 && (
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-coral" />
            )}
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 top-12 z-50 w-[min(340px,calc(100vw-2rem))] rounded-xl border border-slate-200 bg-white p-4 shadow-xl">

              <div className="mb-4 flex items-center justify-between">

                <h3 className="font-semibold text-slate-800">
                  Business Insights
                </h3>

                <button
                  onClick={() => setNotificationsOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                  aria-label="Close notifications">
                  <X size={17} />
                </button>
              </div>

              {notificationError ? (
                <p className="text-sm text-red-500">{notificationError}</p>
              ) : notifications.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No business insights available.
                </p>
              ) : (
                <div className="space-y-3">
                  {notifications.map((item) => {
                    const Icon = item.icon

                    return (
                      <div
                        key={item.title}
                        className="flex gap-3 rounded-xl bg-slate-50 p-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.background} ${item.color}`}>
                          <Icon size={18} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-700">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-slate-500">
                            {item.message}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-mint font-semibold text-slate-700 sm:h-10 sm:w-10">
          C
        </div>
      </div>
    </header>
  )
}

export default Header
