import { StatsCard } from '@/components/dashboard/restaurant/EarningsSummary'
import { OrderCard } from '@/components/dashboard/restaurant/OrderCard'

export default function RestaurantDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Restaurant Dashboard</h1>
        <p className="mt-2 text-gray-600">Manage your restaurant and orders</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Today's Revenue"
          value="$456.78"
          change="+12%"
          changeType="increase"
        />
        <StatsCard
          title="Today's Orders"
          value="23"
          change="+3"
          changeType="increase"
        />
        <StatsCard
          title="Active Orders"
          value="5"
          change="0"
          changeType="increase"
        />
        <StatsCard
          title="Avg. Order Value"
          value="$19.86"
          change="+5%"
          changeType="increase"
        />
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Recent Orders</h3>
        </div>
        <div className="divide-y divide-gray-200">
          <OrderCard
            id="1"
            customerName="John Doe"
            items="2x Pizza, 1x Coke"
            total="$25.99"
            status="PREPARING"
            time="10:30 AM"
          />
          <OrderCard
            id="2"
            customerName="Jane Smith"
            items="1x Burger, 1x Fries"
            total="$18.50"
            status="READY_FOR_PICKUP"
            time="10:45 AM"
          />
          <OrderCard
            id="3"
            customerName="Bob Johnson"
            items="3x Sushi Rolls"
            total="$42.75"
            status="OUT_FOR_DELIVERY"
            time="11:15 AM"
          />
        </div>
      </div>
    </div>
  )
}
