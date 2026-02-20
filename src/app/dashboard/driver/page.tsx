import { DeliveryCard } from '@/components/dashboard/driver/DeliveryCard'
import { EarningsSummary } from '@/components/dashboard/driver/EarningsSummary'

export default function DriverDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Driver Dashboard</h1>
        <p className="mt-2 text-gray-600">Manage your deliveries and earnings</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <EarningsSummary
          title="Today's Earnings"
          value="$125.50"
          change="+15%"
          changeType="increase"
        />
        <EarningsSummary
          title="Deliveries Today"
          value="12"
          change="+2"
          changeType="increase"
        />
        <EarningsSummary
          title="Avg. Delivery Time"
          value="25 min"
          change="-5%"
          changeType="increase"
        />
        <EarningsSummary
          title="Rating"
          value="4.8"
          change="+0.1"
          changeType="increase"
        />
      </div>

      {/* Available Deliveries */}
      <div className="bg-white rounded-lg shadow mb-8">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Available Deliveries</h3>
        </div>
        <div className="divide-y divide-gray-200">
          <DeliveryCard
            id="1"
            restaurant="Pizza Palace"
            customerAddress="123 Main St"
            distance="2.5 km"
            estimatedTime="15 min"
            earnings="$8.50"
            priority="high"
          />
          <DeliveryCard
            id="2"
            restaurant="Burger Barn"
            customerAddress="456 Oak Ave"
            distance="1.8 km"
            estimatedTime="12 min"
            earnings="$6.75"
            priority="medium"
          />
          <DeliveryCard
            id="3"
            restaurant="Sushi Station"
            customerAddress="789 Elm St"
            distance="3.2 km"
            estimatedTime="18 min"
            earnings="$10.25"
            priority="low"
          />
        </div>
      </div>
    </div>
  )
}
