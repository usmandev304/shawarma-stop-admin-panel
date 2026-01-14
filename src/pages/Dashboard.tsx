import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faFilePen, 
  faMotorcycle, 
  faClipboard,
  faXmark,
  faWallet 
} from '@fortawesome/free-solid-svg-icons'
import SummaryCard from '../components/SummaryCard'
import ActiveOrders from '../components/ActiveOrders'
import EarningBreakdown from '../components/EarningBreakdown'
import StaffList from '../components/StaffList'
import TopCustomers from '../components/TopCustomers'
import { useApp } from '../context/AppContext'
import AddOrderModal from '../components/AddOrderModal'
import DateFilter from '../components/DateFilter'

export default function Dashboard() {
  const { orders } = useApp()
  const [showAddOrder, setShowAddOrder] = useState(false)

  // Calculate statistics from real data
  const totalOrders = orders.length
  const totalDelivery = orders.filter(o => o.status === 'Delivered' || o.status === 'Delivering').length
  const canceledOrders = orders.filter(o => o.status === 'Cancelled').length
  const totalRevenue = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, order) => sum + order.amount + (order.deliveryFee || 0) + (order.tip || 0), 0)

  // Calculate percentage change (mock - you can implement real calculation)
  const calculateChange = (current: number) => {
    // Mock calculation - replace with real previous period data
    const previous = current * 0.96
    const change = ((current - previous) / previous) * 100
    return `${change > 0 ? '+' : ''}${change.toFixed(0)}% (30days)`
  }

  return (
    <>
      <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6 bg-gray-100">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
          <div>
            <h1 className="text-[44px] max-[1025px]:text-[28px] max-[480px]:text-[24px] font-medium text-gray-900">Dashboard</h1>
            <p className="text-[20px] max-[1025px]:text-[14px] max-[480px]:text-[12px] font-normal text-gray-600 mt-1">
              Hello, Danish welcome to Shawarma Stop Admin
            </p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <DateFilter />
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[5px] [1441px]:gap-6">
          <SummaryCard
            title="Total Orders"
            value={totalOrders}
            change={calculateChange(totalOrders)}
            changeType="positive"
            icon={<FontAwesomeIcon icon={faFilePen} className="w-10 h-10 max-[1440px]:w-8 max-[1440px]:h-8" style={{ color: '#2563EB' }} />}
            iconColor="bg-blue-100"
          />
          <SummaryCard
            title="Total Delivery"
            value={totalDelivery}
            change={calculateChange(totalDelivery)}
            changeType="negative"
            icon={<FontAwesomeIcon icon={faMotorcycle} className="w-10 h-10 max-[1440px]:w-8 max-[1440px]:h-8" style={{ color: '#EA580C' }} />}
            iconColor="bg-orange-100"
          />
          <SummaryCard
            title="Canceled Orders"
            value={canceledOrders}
            change={calculateChange(canceledOrders)}
            changeType="negative"
            icon={
              <div className="relative flex items-center justify-center">
                <FontAwesomeIcon 
                  icon={faClipboard} 
                  className="w-10 h-10 max-[1440px]:w-8 max-[1440px]:h-8" 
                  style={{ color: '#D97706' }} 
                />
                <FontAwesomeIcon 
                  icon={faXmark} 
                  className="absolute w-4 h-4 max-[1440px]:w-3 max-[1440px]:h-3" 
                  style={{ 
                    color: '#FEF3C7',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)'
                  }} 
                />
              </div>
            }
            iconColor="bg-yellow-100"
          />
          <SummaryCard
            title="Total Revenue"
            value={`Rs. ${totalRevenue.toLocaleString()}`}
            change={calculateChange(totalRevenue)}
            changeType="positive"
            icon={<FontAwesomeIcon icon={faWallet} className="w-10 h-10 max-[1440px]:w-8 max-[1440px]:h-8" style={{ color: '#15803D' }} />}
            iconColor="bg-green-100"
          />
        </div>

        {/* First Row: Active Orders + Shawarma Stop Staff - Equal Height */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6" style={{ gridAutoRows: '1fr' }}>
          {/* Left Column - Active Orders (2/3 width) */}
          <div className="lg:col-span-2">
            <ActiveOrders />
          </div>

          {/* Right Column - Shawarma Stop Staff (1/3 width) */}
          <div className="lg:col-span-1">
            <StaffList />
          </div>
        </div>

        {/* Second Row: Earning Breakdown + Top Loyal Customers - Equal Height */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 md:gap-6" style={{ gridAutoRows: '1fr' }}>
          {/* Left Column - Earning Breakdown */}
          <div>
            <EarningBreakdown />
          </div>

          {/* Right Column - Top Loyal Customers */}
          <div>
            <TopCustomers />
          </div>
        </div>
      </div>

      {showAddOrder && <AddOrderModal onClose={() => setShowAddOrder(false)} />}
    </>
  )
}
