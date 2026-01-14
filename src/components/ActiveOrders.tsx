import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { useApp, Order } from '../context/AppContext'

const statusColors: Record<string, string> = {
  Preparing: 'bg-yellow-100 text-yellow-800',
  Delivering: 'bg-blue-100 text-blue-800',
  Cancelled: 'bg-red-100 text-red-800',
  Delivered: 'bg-green-100 text-green-800',
  Pickup: 'bg-purple-100 text-purple-800',
}

export default function ActiveOrders() {
  const { orders, updateOrderStatus } = useApp()
  const [activeTab, setActiveTab] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [showFilter, setShowFilter] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>('')
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({})

  const tabs = ['All', 'Preparing', 'Delivering', 'Cancelled', 'Delivered']

  let filteredOrders = orders

  // Apply tab filter
  if (activeTab !== 'All') {
    filteredOrders = filteredOrders.filter((order) => order.status === activeTab)
  }

  // Apply search filter
  if (searchQuery) {
    filteredOrders = filteredOrders.filter(
      (order) =>
        order.items.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  // Apply status filter
  if (filterStatus) {
    filteredOrders = filteredOrders.filter((order) => order.status === filterStatus)
  }

  const formatAmount = (amount: number) => {
    return `Rs. ${amount.toLocaleString()}`
  }

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col h-full items-center justify-center text-center">
        <img
          src="/customers.png"
          alt="No orders yet"
          className="w-[150px] h-auto sm:w-[230px] sm:h-[215px] object-contain mb-6"
        />
        <h2
          className="text-[22px] sm:text-[30px] font-medium mb-2"
          style={{ fontFamily: 'Gabarito, sans-serif', color: '#1A1A1A', fontWeight: 500 }}
        >
          No customers yet.
        </h2>
        <p
          className="text-[16px] sm:text-[20px] font-normal max-w-md mx-auto"
          style={{ fontFamily: 'Gabarito, sans-serif', color: '#979797', fontWeight: 400 }}
        >
          As soon as customers place orders, you’ll see them listed here.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 sm:p-4 md:p-6 flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">Active Orders</h2>
        <a href="#" className="text-red-600 text-xs sm:text-sm font-medium hover:underline">
          View All
        </a>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="flex flex-wrap gap-2 flex-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab)
                setFilterStatus('')
              }}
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
        <div className="flex gap-2">
          {/* Combined Search and Filter Button */}
          {showSearch || showFilter ? (
            <div className="flex items-center gap-[1px] bg-white rounded-lg px-3 py-2 border border-gray-300">
              {/* Search Icon - Always visible */}
              <button
                onClick={() => {
                  setShowSearch(!showSearch)
                  if (showSearch) {
                    setSearchQuery('')
                  } else {
                    setShowFilter(false)
                  }
                }}
                className={`p-1 rounded transition-colors ${
                  showSearch ? 'bg-gray-200' : 'hover:bg-gray-200'
                }`}
              >
                <Search className="w-4 h-4 text-gray-600" />
              </button>
              
              {/* Search Input - shown when search is active */}
              {showSearch && (
                <>
                  <input
                    type="text"
                    placeholder="Search orders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent border-none outline-none text-sm flex-1 min-w-[150px]"
                    autoFocus
                  />
                  <button
                    onClick={() => {
                      setShowSearch(false)
                      setSearchQuery('')
                    }}
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    <X className="w-4 h-4 text-gray-600" />
                  </button>
                </>
              )}
              
              {/* Filter Icon - Always visible (Hamburger Menu Style) */}
              <button
                onClick={() => {
                  setShowFilter(!showFilter)
                  if (showFilter) {
                    setFilterStatus('')
                  } else {
                    setShowSearch(false)
                  }
                }}
                className={`p-1 rounded transition-colors ${
                  showFilter ? 'bg-gray-200' : 'hover:bg-gray-200'
                }`}
              >
                <svg className="w-4 h-4 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <line x1="7" y1="18" x2="17" y2="18" />
                </svg>
              </button>
              
              {/* Filter Dropdown - shown when filter is active */}
              {showFilter && (
                <>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="bg-transparent border-none outline-none text-xs sm:text-sm"
                  >
                    <option value="">All Status</option>
                    <option value="Preparing">Preparing</option>
                    <option value="Delivering">Delivering</option>
                    <option value="Cancelled">Cancelled</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Pickup">Pickup</option>
                  </select>
                  <button
                    onClick={() => {
                      setShowFilter(false)
                      setFilterStatus('')
                    }}
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    <X className="w-4 h-4 text-gray-600" />
                  </button>
                </>
              )}
            </div>
          ) : (
            <button
              onClick={() => setShowSearch(true)}
              className={`flex items-center gap-[1px] px-3 py-2 rounded-lg transition-colors bg-white hover:bg-gray-50 border border-gray-300 ${
                searchQuery || filterStatus ? 'bg-red-100 border border-red-300' : ''
              }`}
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="5" y1="12" x2="19" y2="12" />
                <line x1="7" y1="18" x2="17" y2="18" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Table - Scrollable */}
      <div className="flex-1 overflow-x-auto overflow-y-auto -mx-3 sm:-mx-4 md:-mx-6 sm:mx-0 min-h-0 custom-scrollbar" style={{ maxHeight: '400px' }}>
        <div className="inline-block min-w-full align-middle">
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-left tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Items
                  </th>
                  <th className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-left tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Status
                  </th>
                  <th className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-left text-[10px] sm:text-xs md:text-sm font-semibold text-gray-700 tracking-wider hidden md:table-cell" style={{ whiteSpace: 'nowrap' }}>
                    Customer Name
                  </th>
                  <th className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-left tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Order #
                  </th>
                  <th className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-left text-[10px] sm:text-xs md:text-sm font-semibold text-gray-700 tracking-wider hidden sm:table-cell" style={{ whiteSpace: 'nowrap' }}>
                    Amount
                  </th>
                  <th className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-left tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                      No orders found
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 flex items-center justify-center">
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
                                <span className="text-[8px] sm:text-[10px] text-gray-600 font-medium">
                                  {order.items.charAt(0)}
                                </span>
                              </div>
                            )}
                          </div>
                          <span className="text-[10px] sm:text-xs md:text-sm" style={{ color: '#1A1A1A' }}>{order.items}</span>
                        </div>
                      </td>
                      <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 whitespace-nowrap">
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                          className={`px-1 sm:px-2 py-0.5 sm:py-1 rounded text-[10px] sm:text-xs font-medium border-none outline-none cursor-pointer appearance-none ${statusColors[order.status]}`}
                          style={{ backgroundImage: 'none', color: '#1A1A1A' }}
                        >
                          <option value="Preparing">Preparing</option>
                          <option value="Delivering">Delivering</option>
                          <option value="Cancelled">Cancelled</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Pickup">Pickup</option>
                        </select>
                      </td>
                      <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 whitespace-nowrap text-[10px] sm:text-xs md:text-sm hidden md:table-cell" style={{ color: '#1A1A1A' }}>
                        {order.customerName}
                      </td>
                      <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 whitespace-nowrap text-[10px] sm:text-xs md:text-sm" style={{ color: '#1A1A1A' }}>
                        {order.orderNumber}
                      </td>
                      <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 whitespace-nowrap text-[10px] sm:text-xs md:text-sm font-medium hidden sm:table-cell" style={{ color: '#1A1A1A' }}>
                        {formatAmount(order.amount)}
                      </td>
                      <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 whitespace-nowrap">
                        <button
                          className={`px-1.5 sm:px-2 md:px-4 py-1 rounded text-[10px] sm:text-xs font-medium transition-colors text-center ${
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
