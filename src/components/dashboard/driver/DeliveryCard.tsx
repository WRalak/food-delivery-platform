import { Button } from '@/components/ui/Button'

interface DeliveryCardProps {
  id: string
  restaurant: string
  customerAddress: string
  distance: string
  estimatedTime: string
  earnings: string
  priority: 'high' | 'medium' | 'low'
}

export function DeliveryCard({ 
  id, 
  restaurant, 
  customerAddress, 
  distance, 
  estimatedTime, 
  earnings, 
  priority 
}: DeliveryCardProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="p-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h4 className="text-sm font-medium text-gray-900">{restaurant}</h4>
          <p className="text-sm text-gray-600">{customerAddress}</p>
        </div>
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(priority)}`}>
          {priority} priority
        </span>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mb-3">
        <div>
          <p className="text-xs text-gray-500">Distance</p>
          <p className="text-sm font-medium text-gray-900">{distance}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Est. Time</p>
          <p className="text-sm font-medium text-gray-900">{estimatedTime}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Earnings</p>
          <p className="text-sm font-medium text-green-600">{earnings}</p>
        </div>
      </div>
      
      <div className="flex space-x-2">
        <Button size="sm" className="flex-1">
          Accept Delivery
        </Button>
        <Button variant="outline" size="sm">
          View Details
        </Button>
      </div>
    </div>
  )
}
