import Link from 'next/link'

interface OrderCardProps {
  id: string
  customerName: string
  items: string
  total: string
  status: string
  time: string
}

export function OrderCard({ id, customerName, items, total, status, time }: OrderCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DELIVERED':
        return 'bg-green-100 text-green-800'
      case 'OUT_FOR_DELIVERY':
        return 'bg-blue-100 text-blue-800'
      case 'READY_FOR_PICKUP':
        return 'bg-purple-100 text-purple-800'
      case 'PREPARING':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="p-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-gray-900">{customerName}</h4>
            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(status)}`}>
              {status.replace('_', ' ')}
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-1">{items}</p>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">{time}</span>
            <span className="text-sm font-medium text-gray-900">{total}</span>
          </div>
        </div>
      </div>
      <div className="mt-3 flex space-x-2">
        <Link
          href={`/dashboard/restaurant/orders/${id}`}
          className="text-sm text-orange-600 hover:text-orange-500 font-medium"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}
