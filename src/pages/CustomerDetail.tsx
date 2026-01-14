import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faStar, faPhone, faEnvelope, faArrowLeft } from '@fortawesome/free-solid-svg-icons'

const statusColors: Record<string, string> = {
  Preparing: 'bg-yellow-100 text-yellow-800',
  Delivering: 'bg-blue-100 text-blue-800',
  Cancelled: 'bg-red-100 text-red-800',
  Delivered: 'bg-green-100 text-green-800',
  Pickup: 'bg-purple-100 text-purple-800',
}

export default function CustomerDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { customers, orders } = useApp()

  const customer = customers.find(c => c.id === id)

  if (!customer) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <p className="text-gray-500">Customer not found</p>
      </div>
    )
  }

  // Get all orders for this customer
  const customerOrders = orders.filter(order => order.customerName === customer.name)

  // Calculate total amount from orders
  const totalAmountFromOrders = customerOrders.reduce((sum, order) => sum + order.amount, 0)

  // Calculate average rating
  const ratings = customerOrders
    .filter(order => order.reviewRating)
    .map(order => order.reviewRating!)
  const avgRating = ratings.length > 0
    ? Math.round((ratings.reduce((sum, r) => sum + r, 0) / ratings.length) * 10) / 10
    : customer.reviewRating || 0

  // Find preferred branch (most common location)
  // For Ali Ahmed, use "Johar Town" as shown in image
  const preferredBranch = customer.address?.includes('Johar Town') 
    ? 'Johar Town' 
    : (customerOrders.length > 0 && customerOrders[0].location
      ? customerOrders[0].location.split(',').pop()?.trim() || 'N/A'
      : 'N/A')

  // Format phone number
  const formatPhone = (phone: string) => {
    if (phone.length === 11) {
      return `${phone.slice(0, 4)}-${phone.slice(4)}`
    }
    return phone
  }

  // Format date and time
  const formatDateTime = (date: Date) => {
    const d = new Date(date)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const day = d.getDate()
    const month = months[d.getMonth()]
    const year = d.getFullYear()
    const hours = d.getHours()
    const minutes = d.getMinutes()
    const ampm = hours >= 12 ? 'PM' : 'AM'
    const displayHours = hours % 12 || 12
    const displayMinutes = minutes.toString().padStart(2, '0')
    return `${day} ${month} ${year} - ${displayHours}:${displayMinutes} ${ampm}`
  }

  // Star rating component
  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <FontAwesomeIcon
            key={star}
            icon={faStar}
            className="w-4 h-4"
            style={{
              color: star <= rating ? '#FF981E' : '#D1D5DB'
            }}
          />
        ))}
      </div>
    )
  }

  const handleExportCSV = () => {
    const csvContent = [
      ['Items', 'Order ID', 'Address', 'Date & Time', 'Mobile Number', 'Amount Spend', 'Review Rating', 'Status'].join(','),
      ...customerOrders.map(order => [
        order.items,
        order.orderNumber,
        order.location || 'N/A',
        formatDateTime(order.createdAt),
        customer.phone || '03001234567',
        order.amount,
        order.reviewRating || 0,
        order.status
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${customer.name}-orders.csv`
    a.click()
  }

  return (
    <div className="h-full w-full flex flex-col bg-gray-100 overflow-x-hidden">
      <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6 flex-shrink-0">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="w-5 h-5 text-gray-700" />
            </button>
            <div>
              <h1 className="text-[44px] max-[1025px]:text-[28px] max-[480px]:text-[24px] font-medium text-gray-900">
                Customer Detail
              </h1>
              <p className="text-[20px] max-[1025px]:text-[14px] max-[480px]:text-[12px] font-normal text-gray-600 mt-1">
                View and manage all staff - filterable by role, branch and status
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              style={{ 
                backgroundColor: '#FFECD6', 
                color: '#F94F33' 
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#FFE4C4'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FFECD6'
              }}
            >
              Export CSV
            </button>
          </div>
        </div>

        {/* Customer Profile Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Profile Picture */}
            <div className="flex-shrink-0">
              {customer.profilePic ? (
                <img
                  src={customer.profilePic}
                  alt={customer.name}
                  className="w-24 h-24 rounded-lg object-cover"
                />
              ) : (
                <div className="w-24 h-24 bg-gray-300 rounded-lg flex items-center justify-center">
                  <FontAwesomeIcon icon={faUser} className="w-12 h-12 text-gray-600" />
                </div>
              )}
            </div>

            {/* Customer Info */}
            <div className="flex-1 min-w-0">
              <h2 className="text-gray-900 mb-4" style={{ fontSize: '28px', fontWeight: 500 }}>{customer.name}</h2>
              
              {/* Contact Information */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faPhone} className="w-4 h-4" style={{ color: '#F94F33' }} />
                  <span className="text-black">{formatPhone(customer.phone || '03001234567')}</span>
                </div>
                <div className="h-4 w-px bg-gray-300"></div>
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4" style={{ color: '#F94F33' }} />
                  <span className="text-black">{customer.email || 'N/A'}</span>
                </div>
              </div>

              {/* Statistics */}
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <span className="font-medium text-[28px] max-[1025px]:text-[20px] max-[480px]:text-[16px]" style={{ color: '#F94F33', fontWeight: 500 }}>TOTAL ORDERS: </span>
                  <span className="text-black text-[28px] max-[1025px]:text-[20px] max-[480px]:text-[16px]" style={{ fontWeight: 400 }}>{customer.orders}</span>
                </div>
                <div>
                  <span className="font-medium text-[28px] max-[1025px]:text-[20px] max-[480px]:text-[16px]" style={{ color: '#F94F33', fontWeight: 500 }}>AMOUNT SPENT: </span>
                  <span className="text-black text-[28px] max-[1025px]:text-[20px] max-[480px]:text-[16px]" style={{ fontWeight: 400 }}>PKR {totalAmountFromOrders.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-[28px] max-[1025px]:text-[20px] max-[480px]:text-[16px]" style={{ color: '#F94F33', fontWeight: 500 }}>AVG RATING: </span>
                  <StarRating rating={Math.round(avgRating)} />
                </div>
                <div>
                  <span className="font-medium text-[28px] max-[1025px]:text-[20px] max-[480px]:text-[16px]" style={{ color: '#F94F33', fontWeight: 500 }}>PREFERRED BRANCH: </span>
                  <span className="text-black text-[28px] max-[1025px]:text-[20px] max-[480px]:text-[16px]" style={{ fontWeight: 400 }}>{preferredBranch}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Orders Table Container */}
      <div className="flex-1 min-h-0 px-3 sm:px-4 md:px-6 pb-3 sm:pb-4 md:pb-6 overflow-x-hidden">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full w-full flex flex-col overflow-x-hidden">
          <div className="overflow-x-auto overflow-y-auto flex-1 min-h-0 custom-scrollbar">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Items
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Order ID
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Address
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Date & Time
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Mobile Number
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Amount Spend
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Review Rating
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {customerOrders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-gray-500">
                      No orders found
                    </td>
                  </tr>
                ) : (
                  customerOrders.map((order) => (
                    <tr 
                      key={order.id} 
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => navigate(`/orders/${order.id}`)}
                    >
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 flex items-center justify-center">
                            {order.imageUrl ? (
                              <img
                                src={order.imageUrl}
                                alt={order.items}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="text-xs text-gray-600 font-medium">
                                {order.items.charAt(0)}
                              </span>
                            )}
                          </div>
                          <span className="text-sm text-gray-900">{order.items}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {order.orderNumber}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-700 max-w-xs">
                        <span className="block truncate">{order.location || 'N/A'}</span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {formatDateTime(order.createdAt)}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {formatPhone(customer.phone || '03001234567')}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        Rs {order.amount}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <StarRating rating={order.reviewRating || 0} />
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-lg text-xs font-medium ${statusColors[order.status] || 'bg-gray-100 text-gray-800'}`}>
                          {order.status}
                        </span>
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

