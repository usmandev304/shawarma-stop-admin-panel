import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { faStar } from '@fortawesome/free-solid-svg-icons'

export default function Customers() {
  const { customers } = useApp()
  const navigate = useNavigate()

  // Get search query from sessionStorage
  const searchQuery = sessionStorage.getItem('searchQuery') || ''
  const searchType = sessionStorage.getItem('searchType') || ''

  // Apply search filter if coming from search
  let filteredCustomers = customers
  if (searchQuery && searchType === 'customers') {
    const query = searchQuery.toLowerCase()
    filteredCustomers = customers.filter(customer =>
      customer.name.toLowerCase().includes(query) ||
      customer.phone?.toLowerCase().includes(query) ||
      customer.email?.toLowerCase().includes(query) ||
      customer.address?.toLowerCase().includes(query)
    )
    // Clear search after applying
    sessionStorage.removeItem('searchQuery')
    sessionStorage.removeItem('searchType')
  }

  const handleExportCSV = () => {
    // CSV export functionality
    const csvContent = [
      ['Name', 'Phone Number', 'Address', 'Orders', 'Amount Spend', 'Email', 'Review Rating'].join(','),
      ...filteredCustomers.map(c => [
        c.name,
        c.phone || '03001234567',
        c.address || 'N/A',
        c.orders,
        c.totalSpent,
        c.email || 'N/A',
        c.reviewRating || 0
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'customers.csv'
    a.click()
  }

  // Star rating component
  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <FontAwesomeIcon
            key={star}
            icon={faStar}
            className={`w-4 h-4 ${
              star <= rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    )
  }

  if (customers.length === 0) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-white p-4 text-center">
        <img
          src="/customers.png"
          alt="No customers yet"
          className="w-[200px] h-auto sm:w-[282px] sm:h-[186px] object-contain mb-6"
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
    <div className="h-full w-full flex flex-col bg-gray-100 overflow-x-hidden">
      <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6 flex-shrink-0">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
          <div>
            <h1 className="text-[44px] max-[1025px]:text-[28px] max-[480px]:text-[24px] font-medium text-gray-900">
              Customers
            </h1>
            <p className="text-[20px] max-[1025px]:text-[14px] max-[480px]:text-[12px] font-normal text-gray-600 mt-1">
              You can see all the customers of shawarma Stop Here
            </p>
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
      </div>

      {/* Customers Table Container */}
      <div className="flex-1 min-h-0 px-3 sm:px-4 md:px-6 pb-3 sm:pb-4 md:pb-6 overflow-x-hidden">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full w-full flex flex-col overflow-x-hidden">
          <div className="overflow-x-auto overflow-y-auto flex-1 min-h-0 custom-scrollbar">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Name
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Phone Number
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Address
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Orders
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Amount Spend
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Email
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Review Rating
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {customers.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-gray-500">
                      No customers found
                    </td>
                  </tr>
                ) : (
                  filteredCustomers.map((customer) => (
                    <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          {customer.profilePic ? (
                            <img
                              src={customer.profilePic}
                              alt={customer.name}
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                          ) : (
                            <div className="w-10 h-10 bg-gray-300 rounded-lg flex items-center justify-center">
                              <FontAwesomeIcon icon={faUser} className="w-5 h-5 text-gray-600" />
                            </div>
                          )}
                          <span className="text-sm font-medium text-gray-900">{customer.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {customer.phone || '03001234567'}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-700 max-w-xs">
                        <span className="block truncate">{customer.address || 'N/A'}</span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {customer.orders}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {customer.totalSpent.toLocaleString()}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {customer.email || 'N/A'}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <StarRating rating={customer.reviewRating || 0} />
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <button
                          onClick={() => navigate(`/customers/${customer.id}`)}
                          className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded text-xs font-medium hover:bg-gray-300 transition-colors"
                        >
                          View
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

