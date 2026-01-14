import { User } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function TopCustomers() {
  const { customers } = useApp()

  // Get all customers sorted by total spent (not limited to 4)
  const sortedCustomers = [...customers]
    .sort((a, b) => b.totalSpent - a.totalSpent)

  // Calculate max height for 4 items (each item ~64px + spacing)
  // 4 items = 4 * 64px + 3 * 12px (spacing) = 256px + 36px = 292px
  const maxHeight = '292px'

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col h-full">
      <h2 className="text-xl font-bold text-gray-900 mb-6 flex-shrink-0">Top Loyal Customers</h2>
      
      {/* Scrollable Customers List - Fixed height for 4 items, scroll if more */}
      <div 
        className="overflow-y-auto space-y-3 flex-shrink-0 custom-scrollbar"
        style={{ maxHeight }}
      >
        {sortedCustomers.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center h-full py-4">
            <img
              src="/loyal customers.png"
              alt="No loyal customers"
              className="w-[80px] h-[80px] sm:w-[120px] sm:h-[120px] object-contain mb-4"
            />
            <h3
              className="text-[18px] sm:text-[22px] font-medium mb-1"
              style={{ fontFamily: 'Gabarito, sans-serif', color: '#1A1A1A', fontWeight: 500 }}
            >
              No Loyal Customers
            </h3>
            <p
              className="text-[14px] sm:text-[16px] font-normal max-w-xs mx-auto"
              style={{ fontFamily: 'Gabarito, sans-serif', color: '#979797', fontWeight: 400 }}
            >
              No loyal customers yet. Repeat customers will appear here as your restaurant grows.
            </p>
          </div>
        ) : (
          sortedCustomers.map((customer) => (
            <div
              key={customer.id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="relative flex-shrink-0">
                {customer.profilePic ? (
                  <img
                    src={customer.profilePic}
                    alt={customer.name}
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 bg-gray-300 rounded-lg flex items-center justify-center">
                    <User className="w-6 h-6 text-gray-600" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{customer.name}</p>
                <p className="text-xs text-gray-500 truncate">
                  {customer.orders} Orders • {customer.membership}
                </p>
              </div>
              <span className="text-sm font-semibold text-gray-900 flex-shrink-0">
                {customer.totalSpent.toLocaleString()}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
