import { useState } from 'react'
import { useApp, Order } from '../context/AppContext'
import DateFilter from '../components/DateFilter'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faUtensils, 
  faBowlFood, 
  faDrumstickBite,
  faCheese,
  faBreadSlice,
  faLeaf
} from '@fortawesome/free-solid-svg-icons'

const statusColors: Record<string, string> = {
  Preparing: 'bg-yellow-100 text-yellow-800',
  Delivering: 'bg-blue-100 text-blue-800',
  Cancelled: 'bg-red-100 text-red-800',
  Delivered: 'bg-green-100 text-green-800',
  Pickup: 'bg-purple-100 text-purple-800',
}

// Map items to icons - using available FontAwesome icons
const itemIcons: Record<string, any> = {
  'Shawarma': faUtensils,
  'Hummus': faBowlFood,
  'Fattoush Salad': faLeaf,
  'Masala Fries': faDrumstickBite,
  'Cheezy Fries': faCheese,
  'Turkish Wrap': faBreadSlice,
}

export default function Orders() {
  const { orders, updateOrderStatus } = useApp()
  const [activeTab, setActiveTab] = useState('All')
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({})

  const tabs = ['All', 'Preparing', 'Pickup', 'Delivering', 'Cancelled', 'Delivered']

  // Get search query from sessionStorage
  const searchQuery = sessionStorage.getItem('searchQuery') || ''
  const searchType = sessionStorage.getItem('searchType') || ''

  let filteredOrders = orders

  // Apply search filter if coming from search
  if (searchQuery && searchType === 'orders') {
    const query = searchQuery.toLowerCase()
    filteredOrders = filteredOrders.filter(order => 
      order.customerName.toLowerCase().includes(query) ||
      order.orderNumber.toLowerCase().includes(query) ||
      order.items.toLowerCase().includes(query) ||
      order.location?.toLowerCase().includes(query) ||
      '03001234567'.includes(query)
    )
    // Clear search after applying
    sessionStorage.removeItem('searchQuery')
    sessionStorage.removeItem('searchType')
  }

  // Apply tab filter
  if (activeTab !== 'All') {
    filteredOrders = filteredOrders.filter((order) => order.status === activeTab)
  }

  const formatAmount = (amount: number) => {
    return `Rs. ${amount.toLocaleString()}`
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  }

  const getItemIcon = (itemName: string) => {
    const icon = itemIcons[itemName]
    if (!icon) {
      return <FontAwesomeIcon icon={faUtensils} className="w-5 h-5 text-gray-600" />
    }
    return <FontAwesomeIcon icon={icon} className="w-5 h-5 text-gray-600" />
  }

  return (
    <div className="flex flex-col bg-gray-100 overflow-x-hidden">
      <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6 flex-shrink-0">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
          <div>
            <h1 className="text-[44px] max-[1025px]:text-[28px] max-[480px]:text-[24px] font-medium text-gray-900">Orders</h1>
            <p className="text-[20px] max-[1025px]:text-[14px] max-[480px]:text-[12px] font-normal text-gray-600 mt-1">
              All type of orders we have here
            </p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <DateFilter />
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 sm:p-4">
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 sm:px-4 py-2 rounded-lg text-[12px] transition-colors whitespace-nowrap text-center ${
                activeTab === tab
                  ? 'text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              style={activeTab === tab ? { backgroundColor: '#F94F33', fontWeight: 500 } : { fontWeight: 500 }}
            >
              {tab}
            </button>
          ))}
        </div>
        </div>
      </div>

      {/* Orders Table Container */}
      <div className="flex-1 min-h-0 px-3 sm:px-4 md:px-6 pb-3 sm:pb-4 md:pb-6 overflow-x-hidden">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full flex flex-col overflow-x-hidden">
          <div className="overflow-x-auto overflow-y-auto flex-1 custom-scrollbar" style={{ maxHeight: '400px' }}>
            <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 sm:px-4 md:px-6 py-3 text-left tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Items
                </th>
                <th className="px-3 sm:px-4 md:px-6 py-3 text-left tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Status
                </th>
                <th className="px-3 sm:px-4 md:px-6 py-3 text-left tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Order Number
                </th>
                <th className="px-3 sm:px-4 md:px-6 py-3 text-left tracking-wider text-black hidden md:table-cell" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Customer Name
                </th>
                <th className="px-3 sm:px-4 md:px-6 py-3 text-left tracking-wider text-black hidden lg:table-cell" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Date
                </th>
                <th className="px-3 sm:px-4 md:px-6 py-3 text-left tracking-wider text-black hidden lg:table-cell" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Time
                </th>
                <th className="px-3 sm:px-4 md:px-6 py-3 text-left tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Amount
                </th>
                <th className="px-3 sm:px-4 md:px-6 py-3 text-left tracking-wider text-black hidden lg:table-cell" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Location
                </th>
                <th className="px-3 sm:px-4 md:px-6 py-3 text-left tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-gray-500">
                    No orders found
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 flex items-center justify-center">
                          {order.imageUrl && !imageErrors[order.id] ? (
                            <img 
                              src={order.imageUrl} 
                              alt={order.items}
                              className="w-full h-full object-cover"
                              onError={() => {
                                setImageErrors(prev => ({ ...prev, [order.id]: true }))
                              }}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              {getItemIcon(order.items)}
                            </div>
                          )}
                        </div>
                        <span className="text-xs sm:text-sm" style={{ color: '#1A1A1A' }}>{order.items}</span>
                      </div>
                    </td>
                    <td className="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                        className={`px-2 py-1 rounded text-xs font-medium border-none outline-none cursor-pointer appearance-none ${statusColors[order.status]}`}
                        style={{ backgroundImage: 'none', color: '#1A1A1A' }}
                      >
                        <option value="Preparing">Preparing</option>
                        <option value="Pickup">Pickup</option>
                        <option value="Delivering">Delivering</option>
                        <option value="Cancelled">Cancelled</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                    <td className="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap text-xs sm:text-sm" style={{ color: '#1A1A1A' }}>
                      {order.orderNumber}
                    </td>
                    <td className="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap text-xs sm:text-sm hidden md:table-cell" style={{ color: '#1A1A1A' }}>
                      {order.customerName}
                    </td>
                    <td className="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap text-xs sm:text-sm hidden lg:table-cell" style={{ color: '#1A1A1A' }}>
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap text-xs sm:text-sm hidden lg:table-cell" style={{ color: '#1A1A1A' }}>
                      {formatTime(order.createdAt)}
                    </td>
                    <td className="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap text-xs sm:text-sm font-medium" style={{ color: '#1A1A1A' }}>
                      {formatAmount(order.amount)}
                    </td>
                    <td className="px-3 sm:px-4 md:px-6 py-4 text-xs sm:text-sm hidden lg:table-cell max-w-xs" style={{ color: '#1A1A1A' }}>
                      <span className="block truncate">{order.location || 'N/A'}</span>
                    </td>
                    <td className="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
                      <button
                        className={`px-2 sm:px-4 py-1 rounded text-xs font-medium transition-colors text-center ${
                          order.status === 'Pickup'
                            ? 'text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                        style={order.status === 'Pickup' ? { backgroundColor: '#F94F33' } : {}}
                        onMouseEnter={(e) => {
                          if (order.status === 'Pickup') {
                            e.currentTarget.style.backgroundColor = '#E03E2A'
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (order.status === 'Pickup') {
                            e.currentTarget.style.backgroundColor = '#F94F33'
                          }
                        }}
                      >
                        <span className="hidden sm:inline">Send Request</span>
                        <span className="sm:hidden">Send</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          </div>
        </div>
      </div>
    </div>
  )
}

