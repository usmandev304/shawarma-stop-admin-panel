import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { ChevronDown, ArrowLeft } from 'lucide-react'

export default function Transactions() {
  const { orders } = useApp()
  const navigate = useNavigate()
  const [dateFilter, setDateFilter] = useState('This Week')
  const [branchFilter, setBranchFilter] = useState('All Branches')
  const [paymentFilter, setPaymentFilter] = useState('All Payment Method')
  const [showDateDropdown, setShowDateDropdown] = useState(false)
  const [showBranchDropdown, setShowBranchDropdown] = useState(false)
  const [showPaymentDropdown, setShowPaymentDropdown] = useState(false)

  // Get all transactions (all orders)
  const allTransactions = orders
    .slice()
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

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

  // Get payment method (mock - you can add this to Order interface)
  const getPaymentMethod = (orderId: string) => {
    const methods = ['Card (VISA)', 'Card (Master)', 'Cash', 'Meezan Bank Transfer', 'Allied Bank Transfer']
    return methods[parseInt(orderId) % methods.length]
  }

  // Get branch from location
  const getBranch = (location?: string) => {
    if (!location) return 'DHA Phase 04'
    if (location.includes('Johar')) return 'Johar Town'
    if (location.includes('PIA Road')) return 'PIA Road'
    if (location.includes('Lake City')) return 'Lake City'
    if (location.includes('City Tower')) return 'City Tower'
    return 'DHA Phase 04'
  }

  const handleExportCSV = () => {
    const csvContent = [
      ['Order ID', 'Item', 'Date & Time', 'Customer Name', 'Branch', 'Phone Number', 'Method', 'Status', 'Amount'].join(','),
      ...allTransactions.map(order => [
        order.orderNumber,
        order.items,
        formatDateTime(order.createdAt),
        order.customerName,
        getBranch(order.location),
        '03001234567',
        getPaymentMethod(order.id),
        order.status === 'Cancelled' ? 'Refund' : 'Completed',
        order.status === 'Cancelled' ? `-${order.amount}` : order.amount
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'transactions.csv'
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
              <ArrowLeft className="text-gray-700" style={{ width: '50px', height: '32.15px' }} />
            </button>
            <div>
              <h1 className="text-[44px] max-[1025px]:text-[28px] max-[480px]:text-[24px] font-medium text-gray-900">
                Transactions
              </h1>
              <p className="text-[20px] max-[1025px]:text-[14px] max-[480px]:text-[12px] font-normal text-gray-600 mt-1">
                View all transactions, payouts and refunds - customize insights using flexible filters.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              style={{ fontSize: '18px' }}
            >
              Download Report
            </button>
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 text-white rounded-lg transition-colors font-medium text-center"
              style={{ backgroundColor: '#F94F33', fontSize: '18px' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#E03E2A'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#F94F33'
              }}
            >
              Export CSV
            </button>
          </div>
        </div>

        {/* Filter Section */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Date Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowDateDropdown(!showDateDropdown)
                setShowBranchDropdown(false)
                setShowPaymentDropdown(false)
              }}
              className="flex items-center justify-between gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg font-medium text-blck hover:bg-gray-50 transition-colors min-w-[140px]"
              style={{ fontSize: '20px' }}
            >
              <span>{dateFilter}</span>
              <ChevronDown className="w-4 h-4 flex-shrink-0" />
            </button>
            {showDateDropdown && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowDateDropdown(false)}
                ></div>
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-20 min-w-[140px]">
                  {['All', 'Today', 'This Week', 'This Month', 'Custom Range'].map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setDateFilter(option)
                        setShowDateDropdown(false)
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg transition-colors"
                      style={{ fontSize: '16px' }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Branch Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowBranchDropdown(!showBranchDropdown)
                setShowDateDropdown(false)
                setShowPaymentDropdown(false)
              }}
              className="flex items-center justify-between gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg font-medium text-black hover:bg-gray-50 transition-colors min-w-[140px]"
              style={{ fontSize: '20px' }}
            >
              <span>{branchFilter}</span>
              <ChevronDown className="w-4 h-4 flex-shrink-0" />
            </button>
            {showBranchDropdown && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowBranchDropdown(false)}
                ></div>
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-20 min-w-[140px]">
                  {['All Branches', 'DHA Phase 04', 'Lake City'].map((branch) => (
                    <button
                      key={branch}
                      onClick={() => {
                        setBranchFilter(branch)
                        setShowBranchDropdown(false)
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg transition-colors"
                      style={{ fontSize: '16px' }}
                    >
                      {branch}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Payment Method Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowPaymentDropdown(!showPaymentDropdown)
                setShowDateDropdown(false)
                setShowBranchDropdown(false)
              }}
              className="flex items-center justify-between gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg font-medium text-black hover:bg-gray-50 transition-colors min-w-[140px]"
              style={{ fontSize: '20px' }}
            >
              <span>{paymentFilter}</span>
              <ChevronDown className="w-4 h-4 flex-shrink-0" />
            </button>
            {showPaymentDropdown && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowPaymentDropdown(false)}
                ></div>
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-20 min-w-[140px]">
                  {['All Payment Method', 'Cash', 'Card', 'Bank Transfer'].map((method) => (
                    <button
                      key={method}
                      onClick={() => {
                        setPaymentFilter(method)
                        setShowPaymentDropdown(false)
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg transition-colors"
                      style={{ fontSize: '16px' }}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* All Transactions Table */}
      <div className="flex-1 min-h-0 px-3 sm:px-4 md:px-6 pb-3 sm:pb-4 md:pb-6 overflow-x-hidden">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full w-full flex flex-col overflow-x-hidden">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-gray-900" style={{ fontSize: '32px', fontWeight: 500 }}>All Transactions</h2>
              <p className="mt-1" style={{ fontSize: '16px', fontWeight: 400, color: '#979797' }}>All payments from our all branches.</p>
            </div>
            <button
              className="px-4 py-2 bg-white border border-gray-300 font-medium rounded-lg hover:bg-gray-50 transition-colors"
              style={{ color: '#F94F33', fontSize: '18px' }}
            >
              View All
            </button>
          </div>
          <div className="overflow-x-auto overflow-y-auto flex-1 min-h-0 custom-scrollbar">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Order ID
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Item
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Date & Time
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Customer Name
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Branch
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Phone Number
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Method
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Status
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {allTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-4 py-8 text-center text-gray-500">
                      No transactions found
                    </td>
                  </tr>
                ) : (
                  allTransactions.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4 whitespace-nowrap text-gray-700" style={{ fontSize: '18px' }}>
                        {order.orderNumber}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-gray-700" style={{ fontSize: '18px' }}>
                        {order.items}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-gray-700" style={{ fontSize: '18px' }}>
                        {formatDateTime(order.createdAt)}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-gray-700" style={{ fontSize: '18px' }}>
                        {order.customerName}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-gray-700" style={{ fontSize: '18px' }}>
                        {getBranch(order.location)}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-gray-700" style={{ fontSize: '18px' }}>
                        03001234567
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-gray-700" style={{ fontSize: '18px' }}>
                        {getPaymentMethod(order.id)}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 rounded-lg text-xs font-medium ${
                            order.status === 'Cancelled'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-green-100 text-green-800'
                          }`}
                        >
                          {order.status === 'Cancelled' ? 'Refund' : 'Completed'}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap font-medium text-gray-900" style={{ fontSize: '18px' }}>
                        {order.status === 'Cancelled' ? '-' : ''}PKR {order.amount.toLocaleString()}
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

