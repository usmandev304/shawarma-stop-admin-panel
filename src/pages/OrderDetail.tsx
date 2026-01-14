import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faMapMarkerAlt, faStar } from '@fortawesome/free-solid-svg-icons'

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { orders } = useApp()

  const order = orders.find(o => o.id === id)

  if (!order) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <p className="text-gray-500">Order not found</p>
      </div>
    )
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

  // Parse items string into array (assuming format like "Beef Shawarma Wrap, Pita Bread, Garlic Sauce")
  const parseItems = (itemsString: string) => {
    return itemsString.split(',').map(item => item.trim())
  }

  // Mock item prices - in real app, this would come from order data
  const getItemPrice = (item: string) => {
    const prices: Record<string, number> = {
      // Main products
      'Beef Shawarma Wrap': 1000,
      'Hummus with Shawarma Chicken': 750,
      'Chicken Fatayer': 450,
      'Masala Fries': 320,
      'Saudi Broast (Quarter)': 550,
      // Ingredients/Add-ons
      'Base Price': 1000,
      'Pita Bread': 500,
      'Garlic Sauce': 100,
      'Sprill 350ml': 120,
      'Spril 350ml': 120,
      'Extra Cheese': 150,
      'Extra Meat': 300,
      'Tahini Sauce': 80,
      'Hot Sauce': 50,
      'Pickles': 40,
      'French Fries': 200,
      'Onion Rings': 180,
      'Coleslaw': 90,
      'Hummus': 120,
      'Fattoush Salad': 150,
    }
    return prices[item] || 0
  }

  const orderItems = parseItems(order.items)
  // Calculate subtotal: base price (first item) + all other ingredients
  const basePrice = getItemPrice(orderItems[0])
  const ingredientsTotal = orderItems.slice(1).reduce((sum, item) => sum + getItemPrice(item), 0)
  const subtotal = basePrice + ingredientsTotal
  const deliveryFee = order.deliveryFee || 100
  const platformFee = 7.99
  const incLGST = 108.41
  const totalPayment = subtotal + deliveryFee + platformFee + incLGST

  // Mock data for addresses
  const fromAddress = 'Building # 157, DHA Phase 4 Sector CCA Dha Phase 4, Lahore, 52000'
  const toAddress = order.location || 'House 144-F, Street 10, Phase 4, DHA Lahore'

  // Mock note
  const note = 'Make this wrap very spicy — maximum spice level.'

  // Star rating component
  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div className="flex gap-1">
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

  // Handle download order details as Excel/CSV
  const handleDownload = () => {
    // Create CSV content
    const csvRows = []
    
    // Header
    csvRows.push(['ORDER DETAILS'])
    csvRows.push([])
    
    // Order Information
    csvRows.push(['Order Number', order.orderNumber])
    csvRows.push(['Date & Time', formatDateTime(order.createdAt)])
    csvRows.push(['Status', order.status])
    csvRows.push(['Customer', order.customerName])
    csvRows.push(['Mobile', '0300-1234567'])
    csvRows.push([])
    
    // Delivery Addresses
    csvRows.push(['DELIVERY ADDRESSES'])
    csvRows.push(['From', 'Shawarma Stop'])
    csvRows.push(['From Address', fromAddress])
    csvRows.push(['To', 'Home'])
    csvRows.push(['To Address', toAddress])
    csvRows.push([])
    
    // Order Items
    csvRows.push(['ORDER ITEMS'])
    csvRows.push(['Item', 'Price (Rs)'])
    csvRows.push(['Base Price', basePrice.toLocaleString()])
    orderItems.slice(1).forEach(item => {
      csvRows.push([item, getItemPrice(item).toLocaleString()])
    })
    csvRows.push([])
    
    // Payment Details
    csvRows.push(['PAYMENT DETAILS'])
    csvRows.push(['Subtotal', subtotal.toLocaleString()])
    csvRows.push(['Delivery Fee', deliveryFee.toLocaleString()])
    csvRows.push(['Platform Fee', platformFee.toFixed(2)])
    csvRows.push(['Incl.GST', incLGST.toFixed(2)])
    csvRows.push(['Total Payment', totalPayment.toFixed(1)])
    csvRows.push([])
    
    // Note
    csvRows.push(['NOTE'])
    csvRows.push([note])
    csvRows.push([])
    
    // Rating
    csvRows.push(['RATING'])
    csvRows.push([order.reviewRating ? '★'.repeat(order.reviewRating) + '☆'.repeat(5 - order.reviewRating) : 'No rating'])
    
    // Convert to CSV string
    const csvContent = csvRows.map(row => 
      row.map(cell => {
        // Escape commas and quotes in cells
        if (typeof cell === 'string' && (cell.includes(',') || cell.includes('"') || cell.includes('\n'))) {
          return `"${cell.replace(/"/g, '""')}"`
        }
        return cell || ''
      }).join(',')
    ).join('\n')
    
    // Add BOM for Excel UTF-8 support
    const BOM = '\uFEFF'
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Order-${order.orderNumber}-${formatDateTime(order.createdAt).replace(/[^a-zA-Z0-9]/g, '-')}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="h-full w-full flex flex-col bg-gray-100 overflow-x-hidden">
      <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6 flex-shrink-0">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="w-5 h-5 text-gray-700" />
            </button>
            <div>
              <h1 className="text-[44px] max-[1025px]:text-[28px] max-[480px]:text-[24px] font-medium text-gray-900">{order.items.split(',')[0]}</h1>
              <p className="text-[20px] max-[1025px]:text-[14px] max-[480px]:text-[12px] font-normal text-gray-600 mt-1">
                All order details are listed below.
              </p>
            </div>
          </div>
          <button
            onClick={handleDownload}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
            style={{ fontSize: '18px' }}
          >
            Download
          </button>
        </div>

        {/* All Sections in One White Block */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
          {/* Delivery Address Cards */}
          <div className="bg-gray-100 rounded-lg p-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* From Address */}
              <div className="flex-1">
                <h3 className="mb-3" style={{ fontSize: '20px', fontWeight: 500, color: '#545454' }}>Your order delivered from</h3>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ 
                    backgroundColor: '#FF6B35', 
                    border: '2px solid #FFB8A3',
                    boxShadow: '0 0 0 2px #FFB8A3'
                  }}>
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 mb-1" style={{ fontSize: '18px', fontWeight: 600 }}>Shawarma Stop</p>
                    <p style={{ fontSize: '16px', fontWeight: 400, color: '#545454' }}>{fromAddress}</p>
                  </div>
                </div>
              </div>

              {/* Vertical Separator Line */}
              <div className="hidden md:block w-px bg-gray-300 mx-4"></div>

              {/* To Address */}
              <div className="flex-1">
                <h3 className="mb-3" style={{ fontSize: '20px', fontWeight: 500, color: '#545454' }}>Your order delivered Too</h3>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ 
                    backgroundColor: '#FF6B35', 
                    border: '2px solid #FFB8A3',
                    boxShadow: '0 0 0 2px #FFB8A3'
                  }}>
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 mb-1" style={{ fontSize: '18px', fontWeight: 600 }}>Home</p>
                    <p style={{ fontSize: '16px', fontWeight: 400, color: '#545454' }}>{toAddress}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Detail Section */}
          <div>
            <h2 className="text-gray-900 mb-4" style={{ fontSize: '24px', fontWeight: 500 }}>Order Detail</h2>
            <div className="flex flex-col md:flex-row gap-6">
              {/* Food Image */}
              <div className="flex-shrink-0">
                {order.imageUrl ? (
                  <img
                    src={order.imageUrl}
                    alt={order.items}
                    className="w-full md:w-64 h-64 rounded-lg object-cover"
                  />
                ) : (
                  <div className="w-full md:w-64 h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-400">No Image</span>
                  </div>
                )}
              </div>

              {/* Itemized List */}
              <div className="flex-1">
                {/* Product Name */}
                <p className="mb-4" style={{ fontSize: '20px', fontWeight: 500 }}>{orderItems[0]}</p>
                
                {/* Ingredients with Prices */}
                <div className="space-y-3 mb-4">
                  {/* Base Price */}
                  <div className="flex justify-between items-center">
                    <span style={{ fontSize: '16px', fontWeight: 400, color: '#515151' }}>Base Price</span>
                    <span style={{ fontSize: '16px', fontWeight: 400, color: '#515151' }}>Rs {getItemPrice(orderItems[0]).toLocaleString()}</span>
                  </div>
                  {/* Other Ingredients */}
                  {orderItems.slice(1).map((item, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span style={{ fontSize: '16px', fontWeight: 400, color: '#515151' }}>{item}</span>
                      <span style={{ fontSize: '16px', fontWeight: 400, color: '#515151' }}>Rs {getItemPrice(item).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                
                {/* Subtotal */}
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span style={{ fontSize: '20px', fontWeight: 500, color: 'black' }}>Subtotal</span>
                    <span style={{ fontSize: '20px', fontWeight: 500, color: 'black' }}>Rs {subtotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Note Section */}
          <div>
            <h2 className="text-gray-900 mb-3" style={{ fontSize: '24px', fontWeight: 500 }}>Note</h2>
            <div className="bg-gray-100 rounded-lg p-4">
              <p style={{ fontSize: '16px', fontWeight: 400, color: '#1A1A1A' }}>{note}</p>
            </div>
          </div>

          {/* Payment Details Section */}
          <div>
            <h2 className="text-gray-900 mb-4" style={{ fontSize: '24px', fontWeight: 500 }}>Payment Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span style={{ fontSize: '16px', fontWeight: 400, color: '#515151' }}>Subtotal</span>
                <span style={{ fontSize: '16px', fontWeight: 500, color: '#1A1A1A' }}>Rs {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span style={{ fontSize: '16px', fontWeight: 400, color: '#515151' }}>Delivery Fee</span>
                <span style={{ fontSize: '16px', fontWeight: 500, color: '#1A1A1A' }}>Rs {deliveryFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span style={{ fontSize: '16px', fontWeight: 400, color: '#515151' }}>Platform Fee</span>
                <span style={{ fontSize: '16px', fontWeight: 500, color: '#1A1A1A' }}>Rs {platformFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span style={{ fontSize: '16px', fontWeight: 400, color: '#515151' }}>Incl.GST</span>
                <span style={{ fontSize: '16px', fontWeight: 500, color: '#1A1A1A' }}>Rs {incLGST.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-900" style={{ fontSize: '20px', fontWeight: 500 }}>Total Payment</span>
                  <span className="text-gray-900" style={{ fontSize: '20px', fontWeight: 500 }}>Rs {totalPayment.toFixed(1)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Other Details Section */}
          <div>
            <h2 className="text-gray-900 mb-4" style={{ fontSize: '24px', fontWeight: 500 }}>Other Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span style={{ fontSize: '16px', fontWeight: 400, color: '#515151' }}>Order Number</span>
                <span style={{ fontSize: '16px', fontWeight: 500, color: '#1A1A1A' }}>{order.orderNumber}</span>
              </div>
              <div className="flex justify-between items-center">
                <span style={{ fontSize: '16px', fontWeight: 400, color: '#515151' }}>Rating</span>
                <div style={{ fontSize: '16px', fontWeight: 500, color: '#1A1A1A' }}>
                  <StarRating rating={order.reviewRating || 0} />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span style={{ fontSize: '16px', fontWeight: 400, color: '#515151' }}>Date and Time</span>
                <span style={{ fontSize: '16px', fontWeight: 500, color: '#1A1A1A' }}>{formatDateTime(order.createdAt)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span style={{ fontSize: '16px', fontWeight: 400, color: '#515151' }}>Mobile Number</span>
                <span style={{ fontSize: '16px', fontWeight: 500, color: '#1A1A1A' }}>0300-1234567</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

