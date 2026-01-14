import { Bell, Menu, ShoppingCart, Search } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

interface HeaderProps {
  onMenuClick?: () => void
}

export default function Header({ onMenuClick }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const navigate = useNavigate()
  const { orders, customers, staff } = useApp()

  // Dummy notifications (replace later with real data).
  // When this array is empty, the "No notifications" UI will be shown.
  const notifications = [
    {
      id: 1,
      title: 'Order Out for Delivery!',
      message:
        'Thanks for ordering! Your delicious meal is being prepared and will be on its way soon.',
      timeAgo: '2 minutes ago'
    },
    {
      id: 2,
      title: 'Your Order is Confirmed!',
      message:
        'Thanks for ordering! Your delicious meal is being prepared and will be on its way soon.',
      timeAgo: '2 hours ago'
    },
    {
      id: 3,
      title: 'Order Out for Delivery!',
      message:
        'Thanks for ordering! Your delicious meal is being prepared and will be on its way soon.',
      timeAgo: '1 day ago'
    }
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) return

    // Search across all data
    const query = searchQuery.toLowerCase().trim()
    
    // Search in orders
    const matchingOrders = orders.filter(order => 
      order.customerName.toLowerCase().includes(query) ||
      order.orderNumber.toLowerCase().includes(query) ||
      order.items.toLowerCase().includes(query) ||
      order.location?.toLowerCase().includes(query) ||
      '03001234567'.includes(query)
    )

    // Search in customers
    const matchingCustomers = customers.filter(customer =>
      customer.name.toLowerCase().includes(query) ||
      customer.phone?.toLowerCase().includes(query) ||
      customer.email?.toLowerCase().includes(query) ||
      customer.address?.toLowerCase().includes(query)
    )

    // Search in staff
    const matchingStaff = staff.filter(member =>
      member.name.toLowerCase().includes(query) ||
      member.phone?.toLowerCase().includes(query) ||
      member.email?.toLowerCase().includes(query) ||
      member.location.toLowerCase().includes(query) ||
      member.role.toLowerCase().includes(query)
    )

    // Navigate to appropriate page based on results
    if (matchingOrders.length > 0) {
      navigate('/orders')
      // Store search results in sessionStorage for filtering
      sessionStorage.setItem('searchQuery', query)
      sessionStorage.setItem('searchType', 'orders')
    } else if (matchingCustomers.length > 0) {
      navigate('/customers')
      sessionStorage.setItem('searchQuery', query)
      sessionStorage.setItem('searchType', 'customers')
    } else if (matchingStaff.length > 0) {
      navigate('/staff')
      sessionStorage.setItem('searchQuery', query)
      sessionStorage.setItem('searchType', 'staff')
    }
  }

  return (
    <header className="bg-white h-16 flex items-center justify-between px-4 sm:px-6 border-b border-gray-200">
      {/* Mobile Menu Button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 hover:bg-gray-200 rounded-lg transition-colors"
      >
        <Menu className="w-6 h-6 text-gray-600" />
      </button>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex-1 max-w-md mx-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, phone or branch"
            className="w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent text-gray-700 placeholder-gray-400"
          />
        </div>
      </form>

      <div className="flex items-center gap-2 sm:gap-4 relative">
        {/* Shopping Cart Icon - Blue */}
        <button className="p-2 bg-blue-100 rounded-lg transition-colors hover:bg-blue-200">
          <ShoppingCart className="w-5 h-5" style={{ color: '#2563EB' }} />
        </button>
        {/* Notification Bell Icon - Orange (original style) */}
        <button
          className="p-2 bg-orange-100 rounded-lg transition-colors hover:bg-orange-200 relative"
          onClick={() => setShowNotifications((prev) => !prev)}
        >
          <Bell className="w-5 h-5" style={{ color: '#EA580C' }} />
        </button>

        {/* Notifications Popup */}
        {showNotifications && (
          <div className="absolute right-2 xs:right-0 top-12 w-[280px] sm:w-[340px] md:w-[360px] bg-white shadow-lg rounded-2xl border border-gray-100 z-50">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-8 text-center">
                <img
                  src="/big bell.png"
                  alt="No notifications"
                  className="notification-empty-image"
                />
                <h3 className="notification-empty-title mt-4 mb-2">
                  No notifications
                </h3>
                <p className="notification-empty-text">
                  You don&apos;t have any notifications yet.
                </p>
              </div>
            ) : (
              <>
                <div className="max-h-[300px] overflow-y-auto px-3 sm:px-4 pt-3 sm:pt-4 pb-2 custom-scrollbar">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className="flex gap-3 pb-4 last:pb-3"
                    >
                      <div
                        className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: '#F4F7F2' }}
                      >
                        <Bell className="w-5 h-5" style={{ color: '#F94F33' }} />
                      </div>
                      <div className="flex-1">
                        <div
                          className="mb-1 leading-snug"
                          style={{
                            fontSize: '15px',
                            fontWeight: 600,
                            fontFamily:
                              'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                            color: '#1A1A1A'
                          }}
                        >
                          {notification.title}
                        </div>
                        <p
                          className="mb-1 leading-snug"
                          style={{
                            fontSize: '14px',
                            fontWeight: 400,
                            fontFamily:
                              'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                            color: '#7B7B7B'
                          }}
                        >
                          {notification.message}
                        </p>
                        <div
                          style={{
                            fontSize: '12px',
                            fontWeight: 600,
                            fontFamily:
                              'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                            color: '#7B7B7B'
                          }}
                        >
                          {notification.timeAgo}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  className="w-full text-center py-3"
                  style={{
                    fontSize: '14px',
                    fontWeight: 400,
                    fontFamily:
                      'Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                    color: '#F94F33',
                    textDecoration: 'underline'
                  }}
                  onClick={() => {
                    setShowNotifications(false)
                    navigate('/notifications')
                  }}
                >
                  View all notifications
                </button>
              </>
            )}
          </div>
        )}
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-gray-700 font-medium text-sm sm:text-base hidden sm:inline">
            Danish Farooq
          </span>
          <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
            <img
              src="https://i.pravatar.cc/150?img=12"
              alt="Danish Farooq"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback to default avatar if image fails to load
                const target = e.target as HTMLImageElement
                target.style.display = 'none'
                target.parentElement?.classList.add('bg-gray-300')
              }}
            />
          </div>
        </div>
      </div>
    </header>
  )
}
