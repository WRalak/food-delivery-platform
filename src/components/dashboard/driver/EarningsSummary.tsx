interface StatsCardProps {
  title: string
  value: string
  change: string
  changeType: 'increase' | 'decrease'
}

export function EarningsSummary({ title, value, change, changeType }: StatsCardProps) {
  const changeColor = changeType === 'increase' ? 'text-green-600' : 'text-red-600'
  const changeIcon = changeType === 'increase' ? '↑' : '↓'

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            </div>
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
              <dd className="flex items-baseline">
                <div className="text-2xl font-semibold text-gray-900">{value}</div>
                <div className={`ml-2 flex items-baseline text-sm font-semibold ${changeColor}`}>
                  {changeIcon}
                  <span className="sr-only">{changeType === 'increase' ? 'Increased' : 'Decreased'} by</span>
                  {change}
                </div>
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}
