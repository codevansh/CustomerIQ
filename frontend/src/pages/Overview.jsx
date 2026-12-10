import { useState, useEffect } from 'react'
import { getOverview, getRevenue, getSegments } from '../services/api'

import StatCard from "../components/Statcard"

import SegmentChart from '../charts/SegmentChart'
import RevenueChart from "../charts/RevenueChart"

const Overview = () => {
  const [loading, setLoading] = useState(true)
  const [overview, setOverview] = useState(null)
  const [error, setError] = useState(null)

  const [segments, setSegments] = useState([])
  const [revenue, setRevenue] = useState([])

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const [overviewData, segmentData, revenueData] = await Promise.all([
          getOverview(),
          getSegments(),
          getRevenue(),
        ])
        setOverview(overviewData)
        setSegments(segmentData)
        setRevenue(revenueData)
      } catch (error) {
        setError("Unable to load dashboard data")
      } finally {
        setLoading(false)
      }
    }
    fetchOverview()
  }, [])
  if (loading) {
    return <p>Loading Dashboard</p>
  }
  if (error) {
    return <p>{error}</p>
  }

  return (
    <div className="space-y-7 p-8">
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          Dashboard Overview
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Here's a snapshot of your customer base and business performance.
        </p>
      </div>
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">

        <StatCard
          title="Total Customers"
          value={overview.total_customers.toLocaleString("en-IN")}
          subtitle="Unique customers"
          icon="users" />

        <StatCard
          title="Total Revenue"
          value={`£${(overview.total_revenue / 1000000).toFixed(2)}M`}
          subtitle="Total purchase revenue"
          icon="pound-sterling" />

        <StatCard
          title="Average Recency"
          value={`${overview.average_recency} days`}
          subtitle="Days since last purchase"
          icon="calendar" />

        <StatCard
          title="Average Frequency"
          value={overview.average_frequency}
          subtitle="Average invoices per customer"
          icon="repeat" />

        <StatCard
          title="Customer Segments"
          value={overview.total_segments}
          subtitle="Identified customer groups"
          icon="layers" />
      </section>
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SegmentChart data={segments} />
        <RevenueChart data={revenue} />
      </section>
    </div>
  )
}

export default Overview