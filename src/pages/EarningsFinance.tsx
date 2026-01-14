import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { ChevronDown } from 'lucide-react'
import EarningsOverview from '../components/EarningsOverview'

export default function EarningsFinance() {
  const { orders } = useApp()
  const navigate = useNavigate()
  const [dateFilter, setDateFilter] = useState('This Week')
  const [branchFilter, setBranchFilter] = useState('All Branches')
  const [paymentFilter, setPaymentFilter] = useState('All Payment Method')
  const [showDateDropdown, setShowDateDropdown] = useState(false)
  const [showBranchDropdown, setShowBranchDropdown] = useState(false)
  const [showPaymentDropdown, setShowPaymentDropdown] = useState(false)

  // Calculate metrics
  const totalRevenue = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, order) => sum + order.amount + (order.deliveryFee || 0) + (order.tip || 0), 0)

  const todayRevenue = orders
    .filter(o => {
      const today = new Date()
      const orderDate = new Date(o.createdAt)
      return (
        orderDate.getDate() === today.getDate() &&
        orderDate.getMonth() === today.getMonth() &&
        orderDate.getFullYear() === today.getFullYear() &&
        o.status !== 'Cancelled'
      )
    })
    .reduce((sum, order) => sum + order.amount + (order.deliveryFee || 0) + (order.tip || 0), 0)

  const refunds = 8950 // Mock data

  // Sample earnings data for the week (Mock data - will be replaced with backend data)
  const earningsData = [
    { day: 'Monday', earning: 85000, refund: 28000 },      // High earning, moderate refund (~1/3)
    { day: 'Tuesday', earning: 55000, refund: 8000 },      // Moderate earning, low refund
    { day: 'Wednesday', earning: 35000, refund: 15000 },   // Lowest earning, moderate refund (~1/2)
    { day: 'Thursday', earning: 80000, refund: 55000 },    // High earning, highest refund (~2/3)
    { day: 'Friday', earning: 90000, refund: 30000 },       // High earning, moderate refund (~1/3)
    { day: 'Saturday', earning: 120000, refund: 30000 },   // Highest earning, moderate refund (~1/4)
    { day: 'Sunday', earning: 85000, refund: 42000 },      // High earning, tall refund (~1/2)
  ]

  // Get recent transactions (last 10 orders)
  const recentTransactions = orders
    .slice()
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10)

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
      ...recentTransactions.map(order => [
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
    a.download = 'earnings-finance.csv'
    a.click()
  }

  return (
    <div className="w-full flex flex-col bg-gray-100 overflow-x-hidden">
      <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6 flex-shrink-0">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
          <div>
            <h1 className="text-[44px] max-[1025px]:text-[28px] max-[480px]:text-[24px] font-medium text-gray-900">
              Earnings & Finance
            </h1>
            <p className="text-[20px] max-[1025px]:text-[14px] max-[480px]:text-[12px] font-normal text-gray-600 mt-1">
              View revenue, payouts and refunds - filterable by date range, branch and payment method.
            </p>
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
        <div className="flex flex-wrap items-center gap-3 justify-start max-[500px]:block">
          {/* Date Filter */}
          <div className="relative max-[500px]:mt-3 [501px]:mt-0">
            <button
              onClick={() => {
                setShowDateDropdown(!showDateDropdown)
                setShowBranchDropdown(false)
                setShowPaymentDropdown(false)
              }}
              className="flex items-center justify-between gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors min-w-[140px]"
              style={{ fontSize: '20px', fontWeight: 400 }}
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
          <div className="relative max-[500px]:mt-3 [501px]:mt-0">
            <button
              onClick={() => {
                setShowBranchDropdown(!showBranchDropdown)
                setShowDateDropdown(false)
                setShowPaymentDropdown(false)
              }}
              className="flex items-center justify-between gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors min-w-[140px]"
              style={{ fontSize: '20px', fontWeight: 400 }}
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
          <div className="relative max-[500px]:mt-3 [501px]:mt-0">
            <button
              onClick={() => {
                setShowPaymentDropdown(!showPaymentDropdown)
                setShowDateDropdown(false)
                setShowBranchDropdown(false)
              }}
              className="flex items-center justify-between gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors min-w-[140px]"
              style={{ fontSize: '20px', fontWeight: 400 }}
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

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Total Revenue Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="mb-2" style={{ fontSize: '20px', fontWeight: 400, color: '#979797' }}>Total Revenue (This Month)</h3>
            <p className="mb-1 text-black" style={{ fontSize: '34px', fontWeight: 600 }}>PKR {totalRevenue.toLocaleString()}</p>
            <span className="inline-block px-3 py-1 rounded-lg" style={{ backgroundColor: '#D1FAE5', color: '#065F46', fontSize: '16.8px', fontWeight: 550 }}>+18.4% vs last month</span>
          </div>

          {/* Today Revenue Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="mb-2" style={{ fontSize: '20px', fontWeight: 400, color: '#979797' }}>Today Revenue</h3>
            <p className="mb-1 text-black" style={{ fontSize: '34px', fontWeight: 600 }}>PKR {todayRevenue.toLocaleString()}</p>
            <span className="inline-block px-3 py-1 rounded-lg" style={{ backgroundColor: '#D1FAE5', color: '#065F46', fontSize: '16.8px', fontWeight: 550 }}>+18.4% vs last month</span>
          </div>

          {/* Refund & Adjustments Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="mb-2" style={{ fontSize: '20px', fontWeight: 400, color: '#979797' }}>Refund & Adjustments</h3>
            <p className="mb-1 text-black" style={{ fontSize: '34px', fontWeight: 600 }}>PKR {refunds.toLocaleString()}</p>
            <span className="inline-block px-3 py-1 rounded-lg" style={{ backgroundColor: '#FEE2E2', color: '#991B1B', fontSize: '16.8px', fontWeight: 550 }}>-1.4% vs last Week</span>
          </div>
        </div>
      </div>

      {/* Earnings Overview Chart */}
      <div className="px-3 sm:px-4 md:px-6 pb-3 sm:pb-4 md:pb-6 flex-shrink-0">
        <EarningsOverview data={earningsData} />
      </div>

      {/* Recent Transactions Table */}
      <div className="flex-1 min-h-0 px-3 sm:px-4 md:px-6 pb-3 sm:pb-4 md:pb-6 overflow-x-hidden">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full w-full flex flex-col overflow-x-hidden">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-gray-900" style={{ fontSize: '32px', fontWeight: 500 }}>Recent Transactions</h2>
              <p className="mt-1" style={{ fontSize: '16px', fontWeight: 400, color: '#979797' }}>Last 10 payments from our customers</p>
            </div>
            <button
              onClick={() => navigate('/transactions')}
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
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Order ID
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Item
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Date & Time
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Customer Name
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Branch
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Phone Number
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Method
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Status
                  </th>
                  <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-4 py-12">
                      <div className="flex flex-col items-center justify-center text-center h-full">
                        <img
                          src="/recent transaction.png"
                          alt="No recent transactions"
                          className="w-[282px] h-[186px] object-contain mb-6 mx-auto max-[1540px]:w-[240px] max-[1540px]:h-[158px] max-[1366px]:w-[220px] max-[1366px]:h-[145px] max-[1025px]:w-[200px] max-[1025px]:h-[132px] max-[768px]:w-[180px] max-[768px]:h-[120px] max-[480px]:w-[160px] max-[480px]:h-[106px]"
                        />
                        <h3
                          className="text-[20px] sm:text-[30px] font-medium mb-2"
                          style={{ fontFamily: 'Gabarito, sans-serif', color: '#1A1A1A', fontWeight: 500 }}
                        >
                          No Recent Transaction
                        </h3>
                        <p
                          className="text-[16px] sm:text-[20px] font-normal max-w-md mx-auto"
                          style={{ fontFamily: 'Gabarito, sans-serif', color: '#979797', fontWeight: 400 }}
                        >
                          You don't have any recent transactions to display right now. New activity will appear here.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  recentTransactions.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {order.orderNumber}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {order.items}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {formatDateTime(order.createdAt)}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {order.customerName}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {getBranch(order.location)}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        03001234567
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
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
                      <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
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

