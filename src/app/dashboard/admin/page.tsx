import { StatsCard } from '@/components/dashboard/admin/StatsCard'
import { RevenueChart } from '@/components/dashboard/admin/RevenueChart'
import { RecentOrders } from '@/components/dashboard/admin/RecentOrders'

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-2 text-gray-600">Manage your food delivery platform</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Total Revenue"
          value="$12,345"
          change="+12%"
          changeType="increase"
          icon="💰"
        />
        <StatsCard
          title="Active Restaurants"
          value="45"
          change="+3"
          changeType="increase"
          icon="🍽️"
        />
        <StatsCard
          title="Total Orders"
          value="1,234"
          change="+8%"
          changeType="increase"
          icon="📦"
        />
        <StatsCard
          title="Active Users"
          value="5,678"
          change="+15%"
          changeType="increase"
          icon="👥"
        />
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RevenueChart />
        <RecentOrders />
      </div>
    </div>
  )
}
