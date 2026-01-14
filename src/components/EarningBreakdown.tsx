import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUpRightDots, faMotorcycle, faHandHoldingDollar } from '@fortawesome/free-solid-svg-icons'
import { useApp } from '../context/AppContext'

export default function EarningBreakdown() {
  const { orders } = useApp()

  // Calculate from real data
  const foodSales = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, order) => sum + order.amount, 0)

  const deliveryFees = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, order) => sum + (order.deliveryFee || 0), 0)

  const tips = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, order) => sum + (order.tip || 0), 0)

  const totalRevenue = foodSales + deliveryFees + tips

  const earnings = [
    {
      name: 'Food Sales',
      amount: foodSales.toLocaleString(),
      icon: faArrowUpRightDots,
      iconType: 'fontawesome',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      name: 'Delivery Fees',
      amount: deliveryFees.toLocaleString(),
      icon: faMotorcycle,
      iconType: 'fontawesome',
      color: 'bg-orange-100 text-orange-600',
    },
    {
      name: 'Tips',
      amount: tips.toLocaleString(),
      icon: faHandHoldingDollar,
      iconType: 'fontawesome',
      color: 'bg-green-100 text-green-600',
    },
  ]

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col h-full">
      <h2 className="text-xl font-bold text-gray-900 mb-6 flex-shrink-0 px-6 pt-6">Earning Breakdown</h2>
      <div className="space-y-4 flex-1 px-6 pb-6">
        {earnings.map((earning, index) => {
          const Icon = earning.icon
          return (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg bg-white"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${earning.color}`}>
                  <FontAwesomeIcon icon={Icon as any} className="w-5 h-5" />
                </div>
                <span style={{ fontSize: '20px', fontWeight: 500, color: '#1A1A1A' }}>
                  {earning.name}
                </span>
              </div>
              <span style={{ fontSize: '20px', fontWeight: 500, color: '#1A1A1A' }}>
                {earning.amount}
              </span>
            </div>
          )
        })}
        <div className="pt-4 border-t border-gray-200 mt-auto">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-gray-900">Total Revenue</span>
            <span className="text-lg font-bold text-gray-900">{totalRevenue.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
