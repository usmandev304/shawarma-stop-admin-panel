import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Star } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUpRightDots, faMotorcycle, faShoppingCart } from '@fortawesome/free-solid-svg-icons'
import DateFilter from '../components/DateFilter'
import { useApp } from '../context/AppContext'

interface FoodItem {
  id: string
  name: string
  category: string
  price: number
  status: 'Available' | 'Unavailable'
  dateTime: string
  image?: string
  description?: string
  mainComponents?: Array<{ name: string; price?: number }>
  spicyElements?: string[]
  additionalFlavor?: Array<{ name: string; price: number }>
  optionalAddOns?: Array<{ name: string; price: number }>
}

export default function FoodDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { orders } = useApp()
  const [screenWidth, setScreenWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Load food item from localStorage
  const [foodItem, setFoodItem] = useState<FoodItem | null>(null)

  useEffect(() => {
    if (!id) return
    
    const loadFoodItem = (): FoodItem | null => {
      const stored = localStorage.getItem('foodItems')
      if (stored) {
        try {
          const items: FoodItem[] = JSON.parse(stored)
          const item = items.find(item => item.id === id)
          return item || null
        } catch {
          return null
        }
      }
      return null
    }

    const loaded = loadFoodItem()
    setFoodItem(loaded)
    
    // Listen for storage changes (when item is updated from edit page)
    const handleStorageChange = () => {
      const reloaded = loadFoodItem()
      if (reloaded) {
        setFoodItem(reloaded)
      }
    }
    
    // Check for updates periodically (in case of same-tab updates)
    const interval = setInterval(handleStorageChange, 500)
    
    return () => clearInterval(interval)
  }, [id])

  // Default food item data if not found
  const defaultFoodItem: FoodItem = {
    id: id || '1',
    name: 'Burger Jumboo Special with Spicy',
    category: 'Shawarma',
    price: 610,
    status: 'Available',
    dateTime: '05 Dec 2025 - 7:25 PM',
    image: '',
    description: 'Indulge in our Burger Jumboo Special — a double-layered, extra-juicy masterpiece topped with crisp lettuce, melted cheese, and fresh veggies, finished with our bold spicy sauce that adds just the right amount of heat.',
    mainComponents: [
      { name: 'Jumbo sesame burger bun' },
      { name: 'Double beef patty' },
      { name: 'Melted cheddar cheese' },
      { name: 'Fresh lettuce' },
      { name: 'Tomato slices' },
      { name: 'Onion rings' }
    ],
    spicyElements: [
      'Spicy mayo sauce',
      'Hot chili sauce',
      'Jalapeño slices',
      'Crushed red chili flakes'
    ],
    additionalFlavor: [
      { name: 'Pickles', price: 50 },
      { name: 'Pickles', price: 50 },
      { name: 'Pickles', price: 50 },
      { name: 'Pickles', price: 50 }
    ],
    optionalAddOns: [
      { name: 'Extra cheese', price: 50 },
      { name: 'Extra spicy sauce', price: 50 },
      { name: 'Fried egg', price: 50 },
      { name: 'Crispy onions', price: 50 }
    ]
  }

  const displayFoodItem: FoodItem = foodItem || defaultFoodItem

  // Calculate order statistics for this product
  const productOrders = orders.filter(order => 
    order.items.toLowerCase().includes(displayFoodItem.name.toLowerCase())
  )
  const totalOrders = productOrders.length || 10250
  const deliveredOrders = productOrders.filter(o => o.status === 'Delivered').length || 387
  const canceledOrders = productOrders.filter(o => o.status === 'Cancelled').length || 120

  // Mock reviews data - same as shown in image
  const reviews = [
    {
      id: '1',
      customerName: 'Arslan Ali',
      rating: 4.5,
      reviewText: `I absolutely love the cozy ambiance and friendly staff at this coffee shop. The 'Berry Bliss' coffee is my favorite! Perfect spot to unwind and enjoy a cup of happiness 🎉🎉`,
      timeAgo: '5 days ago',
      profilePic: ''
    },
    {
      id: '2',
      customerName: 'Arslan Ali',
      rating: 4.5,
      reviewText: `I absolutely love the cozy ambiance and friendly staff at this coffee shop. The 'Berry Bliss' coffee is my favorite! Perfect spot to unwind and enjoy a cup of happiness 🎉🎉`,
      timeAgo: '5 days ago',
      profilePic: ''
    },
    {
      id: '3',
      customerName: 'Arslan Ali',
      rating: 4.5,
      reviewText: `I absolutely love the cozy ambiance and friendly staff at this coffee shop. The 'Berry Bliss' coffee is my favorite! Perfect spot to unwind and enjoy a cup of happiness 🎉🎉`,
      timeAgo: '5 days ago',
      profilePic: ''
    }
  ]


  function renderStars(rating: number) {
    const fullStars = Math.floor(rating)
    const emptyStars = 5 - fullStars
    const starSizePx = screenWidth <= 1540 ? '15px' : '24px'

    return (
      <div className="flex items-center gap-0.5 flex-shrink-0">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={i} style={{ fill: '#FF981E', color: '#FF981E', width: starSizePx, height: starSizePx }} />
        ))}
        {[...Array(emptyStars)].map((_, i) => (
          <Star 
            key={i} 
            style={{ 
              fill: 'none', 
              stroke: '#FF981E', 
              strokeWidth: '2',
              color: '#FF981E', 
              width: starSizePx, 
              height: starSizePx 
            }} 
          />
        ))}
      </div>
    )
  }

  const getResponsiveFontSize = (desktopSize: string) => {
    const size = parseFloat(desktopSize)
    if (screenWidth <= 480) return `${size * 0.6}px`
    if (screenWidth <= 1025) return `${size * 0.7}px` // Small laptops use tablet sizes
    return desktopSize
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-gray-100">
      <div 
        className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6 menu-scrollbar" 
        style={{ maxHeight: 'calc(100vh - 80px)', overflowY: 'auto', overflowX: 'hidden' }}
      >
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/menu')}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-700" />
            </button>
            <div>
              <h1 
                className="font-medium text-gray-900"
                style={{ fontSize: getResponsiveFontSize('44px') }}
              >
                Food Detail
              </h1>
              <p 
                className="mt-1"
                style={{ 
                  fontSize: getResponsiveFontSize('20px'), 
                  fontWeight: 400, 
                  color: '#979797',
                  display: 'block',
                  lineHeight: '1.5'
                }}
              >
                You will add the detail information on this page.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <DateFilter />
          </div>
        </div>

        {/* Main Content - Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - Food Details (2/3 width) */}
          <div className="lg:col-span-2">
            {/* All Left Side Sections in One Container */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 space-y-6">
              {/* Menu Detail Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 
                    style={{ fontSize: getResponsiveFontSize('32px'), fontWeight: 500, color: '#1A1A1A' }}
                  >
                    Menu Detail
                  </h2>
                  <button
                    onClick={() => navigate(`/menu/${id}/edit`)}
                    className="px-4 py-2 text-white rounded-lg transition-colors text-center whitespace-nowrap"
                    style={{ 
                      backgroundColor: '#F94F33', 
                      fontSize: getResponsiveFontSize('16px'), 
                      fontWeight: 500 
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#E03E2A'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#F94F33'
                    }}
                  >
                    Edit
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 mb-6">
                {/* Food Image */}
                <div className="flex-shrink-0">
                  <div 
                    className="rounded-lg bg-gray-200 flex items-center justify-center overflow-hidden"
                    style={{ width: '200px', height: '200px' }}
                  >
                    {displayFoodItem.image ? (
                      <img src={displayFoodItem.image} alt={displayFoodItem.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-6xl">🍔</span>
                    )}
                  </div>
                </div>

                {/* Food Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: displayFoodItem.status === 'Available' ? '#F94F33' : '#9CA3AF' }}
                    />
                    <span 
                      style={{ 
                        fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 1025 ? '16px' : '20px', 
                        fontWeight: 400, 
                        color: displayFoodItem.status === 'Available' ? '#F94F33' : '#9CA3AF' 
                      }}
                    >
                      {displayFoodItem.status}
                    </span>
                  </div>
                  <h3 
                    className="mb-2"
                    style={{ 
                      fontSize: screenWidth <= 480 ? '20px' : screenWidth <= 1025 ? '24px' : '30px', 
                      fontWeight: 500, 
                      color: '#1A1A1A' 
                    }}
                  >
                    {displayFoodItem.name}
                  </h3>
                  <div className="mb-2">
                    <span style={{ 
                      fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 1025 ? '16px' : '20px', 
                      fontWeight: 400, 
                      color: '#7D7D7D' 
                    }}>
                      Category: Food/{' '}
                    </span>
                    <span style={{ 
                      color: '#F94F33', 
                      fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 1025 ? '16px' : '20px', 
                      fontWeight: 400 
                    }}>
                      {displayFoodItem.category}
                    </span>
                  </div>
                  <p 
                    style={{ 
                      fontSize: screenWidth <= 480 ? '20px' : screenWidth <= 1025 ? '24px' : '30px', 
                      fontWeight: 500, 
                      color: '#F94F33' 
                    }}
                  >
                    PKR {displayFoodItem.price.toLocaleString()}
                  </p>
                </div>
              </div>
              </div>
              
              {/* Horizontal Line Separator after Menu Detail */}
              <div className="border-t border-gray-200 my-6"></div>

              {/* Descriptions Section */}
              <div>
                <h2 
                  className="mb-4"
                  style={{ 
                    fontSize: screenWidth <= 480 ? '18px' : screenWidth <= 1025 ? '20px' : '24px', 
                    fontWeight: 600, 
                    color: '#1A1A1A' 
                  }}
                >
                  Descriptions
                </h2>
                <p 
                  style={{ 
                    fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 1025 ? '16px' : '18px', 
                    fontWeight: 400, 
                    color: '#1A1A1A', 
                    lineHeight: '1.6' 
                  }}
                >
                  {displayFoodItem.description}
                </p>
              </div>

              {/* Main Components Section */}
              {displayFoodItem.mainComponents && displayFoodItem.mainComponents.length > 0 && (
                <div>
                <h2 
                  className="mb-4"
                  style={{ 
                    fontSize: screenWidth <= 480 ? '16px' : screenWidth <= 768 ? '16px' : screenWidth <= 1025 ? '16px' : screenWidth <= 1540 ? '18px' : '24px', 
                    fontWeight: 600, 
                    color: '#1A1A1A' 
                  }}
                >
                  Main Components
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {displayFoodItem.mainComponents.map((component, index) => (
                    <div 
                      key={index}
                      className="bg-white border border-gray-200 rounded-lg p-3"
                    >
                      <p style={{ 
                        fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 768 ? '14px' : screenWidth <= 1025 ? '14px' : screenWidth <= 1540 ? '16px' : '20px', 
                        fontWeight: 400, 
                        color: '#1A1A1A' 
                      }}>
                        {component.name}
                      </p>
                    </div>
                  ))}
                </div>
                </div>
              )}

              {/* Spicy Elements Section */}
              {displayFoodItem.spicyElements && displayFoodItem.spicyElements.length > 0 && (
                <div>
                <h2 
                  className="mb-4"
                  style={{ 
                    fontSize: screenWidth <= 480 ? '16px' : screenWidth <= 768 ? '16px' : screenWidth <= 1025 ? '16px' : screenWidth <= 1540 ? '18px' : '24px', 
                    fontWeight: 600, 
                    color: '#1A1A1A' 
                  }}
                >
                  Spicy Elements
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {displayFoodItem.spicyElements.map((element, index) => (
                    <div 
                      key={index}
                      className="bg-white border border-gray-200 rounded-lg p-3"
                    >
                      <p style={{ 
                        fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 768 ? '14px' : screenWidth <= 1025 ? '14px' : screenWidth <= 1540 ? '16px' : '20px', 
                        fontWeight: 400, 
                        color: '#1A1A1A' 
                      }}>
                        {element}
                      </p>
                    </div>
                  ))}
                </div>
                </div>
              )}

              {/* Additional Flavor Section */}
              {displayFoodItem.additionalFlavor && displayFoodItem.additionalFlavor.length > 0 && (
                <div>
                <h2 
                  className="mb-4"
                  style={{ 
                    fontSize: screenWidth <= 480 ? '16px' : screenWidth <= 768 ? '16px' : screenWidth <= 1025 ? '16px' : screenWidth <= 1540 ? '18px' : '24px', 
                    fontWeight: 600, 
                    color: '#1A1A1A' 
                  }}
                >
                  Additional Flavor
                </h2>
                <div className={`grid gap-3 ${screenWidth <= 480 ? 'grid-cols-2' : 'grid-cols-4'}`}>
                  {displayFoodItem.additionalFlavor.map((flavor, index) => (
                    <React.Fragment key={index}>
                      <div className="bg-white border border-gray-200 rounded-lg p-3">
                        <p style={{ 
                          fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 768 ? '14px' : screenWidth <= 1025 ? '14px' : screenWidth <= 1540 ? '16px' : '20px', 
                          fontWeight: 400, 
                          color: '#1A1A1A' 
                        }}>
                          {flavor.name}
                        </p>
                      </div>
                      <div className="bg-white border border-gray-200 rounded-lg p-3">
                        <p style={{ 
                          fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 768 ? '14px' : screenWidth <= 1025 ? '14px' : screenWidth <= 1540 ? '16px' : '20px', 
                          fontWeight: 400, 
                          color: '#1A1A1A',
                          textAlign: 'center'
                        }}>
                          RS {flavor.price}
                        </p>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                </div>
              )}

              {/* Optional Add-Ons Section */}
              {displayFoodItem.optionalAddOns && displayFoodItem.optionalAddOns.length > 0 && (
                <div>
                <h2 
                  className="mb-4"
                  style={{ 
                    fontSize: screenWidth <= 480 ? '16px' : screenWidth <= 768 ? '16px' : screenWidth <= 1025 ? '16px' : screenWidth <= 1540 ? '18px' : '24px', 
                    fontWeight: 600, 
                    color: '#1A1A1A' 
                  }}
                >
                  Optional Add-Ons
                </h2>
                <div className={`grid gap-3 ${screenWidth <= 480 ? 'grid-cols-2' : 'grid-cols-4'}`}>
                  {displayFoodItem.optionalAddOns.map((addon, index) => (
                    <React.Fragment key={index}>
                      <div className="bg-white border border-gray-200 rounded-lg p-3">
                        <p style={{ 
                          fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 768 ? '14px' : screenWidth <= 1025 ? '14px' : screenWidth <= 1540 ? '16px' : '20px', 
                          fontWeight: 400, 
                          color: '#1A1A1A' 
                        }}>
                          {addon.name}
                        </p>
                      </div>
                      <div className="bg-white border border-gray-200 rounded-lg p-3">
                        <p style={{ 
                          fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 768 ? '14px' : screenWidth <= 1025 ? '14px' : screenWidth <= 1540 ? '16px' : '20px', 
                          fontWeight: 400, 
                          color: '#1A1A1A',
                          textAlign: 'center'
                        }}>
                          RS {addon.price}
                        </p>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Statistics and Reviews (1/3 width) */}
          <div className="lg:col-span-1 space-y-6">
            {/* All orders of this product Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
              <h2 
                className="mb-4"
                style={{ 
                  fontSize: screenWidth <= 480 ? '16px' : screenWidth <= 1025 ? '18px' : screenWidth <= 1540 ? '22px' : '30px', 
                  fontWeight: 500, 
                  color: '#1A1A1A' 
                }}
              >
                All orders of this product
              </h2>
              
              <div className="space-y-4">
                {/* Total Orders */}
                <div className="flex items-center gap-3">
                  <div 
                    className="flex-shrink-0 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: '#E0F2FE', width: '48px', height: '48px' }}
                  >
                    <FontAwesomeIcon icon={faArrowUpRightDots} className="w-5 h-5" style={{ color: '#2563EB' }} />
                  </div>
                  <div className="flex-1">
                    <p style={{ 
                      fontSize: screenWidth <= 1540 ? '16px' : '20px', 
                      fontWeight: 500, 
                      color: '#1A1A1A' 
                    }}>
                      Total Orders
                    </p>
                  </div>
                  <p style={{ 
                    fontSize: screenWidth <= 1540 ? '16px' : '20px', 
                    fontWeight: 500, 
                    color: '#1A1A1A' 
                  }}>
                    {totalOrders.toLocaleString()}
                  </p>
                </div>

                {/* Order Delivered */}
                <div className="flex items-center gap-3">
                  <div 
                    className="flex-shrink-0 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: '#FEDCD6', width: '48px', height: '48px' }}
                  >
                    <FontAwesomeIcon icon={faMotorcycle} className="w-5 h-5" style={{ color: '#F94F33' }} />
                  </div>
                  <div className="flex-1">
                    <p style={{ 
                      fontSize: screenWidth <= 1540 ? '16px' : '20px', 
                      fontWeight: 500, 
                      color: '#1A1A1A' 
                    }}>
                      Order Delivered
                    </p>
                  </div>
                  <p style={{ 
                    fontSize: screenWidth <= 1540 ? '16px' : '20px', 
                    fontWeight: 500, 
                    color: '#1A1A1A' 
                  }}>
                    {deliveredOrders.toLocaleString()}
                  </p>
                </div>

                {/* Cancel Orders */}
                <div className="flex items-center gap-3">
                  <div 
                    className="flex-shrink-0 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: '#D1FAE5', width: '48px', height: '48px' }}
                  >
                    <FontAwesomeIcon icon={faShoppingCart} className="w-5 h-5" style={{ color: '#10B981' }} />
                  </div>
                  <div className="flex-1">
                    <p style={{ 
                      fontSize: screenWidth <= 1540 ? '16px' : '20px', 
                      fontWeight: 500, 
                      color: '#1A1A1A' 
                    }}>
                      Cancel Orders
                    </p>
                  </div>
                  <p style={{ 
                    fontSize: screenWidth <= 1540 ? '16px' : '20px', 
                    fontWeight: 500, 
                    color: '#1A1A1A' 
                  }}>
                    {canceledOrders.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Reviews & Ratings Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 overflow-hidden">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <h2 
                  style={{ 
                    fontSize: screenWidth <= 1540 ? '22px' : '30px', 
                    fontWeight: 500, 
                    color: '#1A1A1A' 
                  }}
                >
                  Reviews & Ratings
                </h2>
                <button 
                  onClick={() => navigate('/reviews')}
                  className="text-red-600 hover:text-red-700 flex-shrink-0"
                  style={{ 
                    fontSize: screenWidth <= 1540 ? '14px' : '16px', 
                    fontWeight: 400 
                  }}
                >
                  View All
                </button>
              </div>

              <div className="space-y-4 overflow-hidden">
                {reviews.length > 0 ? (
                  reviews.slice(0, 3).map((review) => (
                    <div key={review.id} className="pb-4 border-b border-gray-200 last:border-0 overflow-hidden">
                      <div className="flex flex-col gap-3 sm:gap-4">
                        {/* Top Row: Profile Picture, Name, Time, Stars */}
                        <div 
                          className="flex gap-3 sm:gap-4 review-item-container"
                          style={{ 
                            alignItems: screenWidth <= 480 ? 'flex-start' : 'center',
                            alignContent: screenWidth <= 480 ? 'flex-start' : 'center'
                          }}
                        >
                          {/* Profile Picture */}
                          <div className="flex-shrink-0">
                            <div 
                              className="bg-gray-300 rounded-full flex items-center justify-center" 
                              style={{ 
                                width: screenWidth <= 1540 ? '54px' : '64px', 
                                height: screenWidth <= 1540 ? '54px' : '64px' 
                              }}
                            >
                              <span className="text-2xl">👤</span>
                            </div>
                          </div>
                          
                          {/* Name, Time, Stars */}
                          <div className="flex-1 min-w-0 overflow-hidden">
                            <div 
                              className={`flex gap-2 ${screenWidth <= 480 ? 'flex-col' : 'flex-wrap'}`}
                              style={{ 
                                alignItems: screenWidth <= 480 ? 'flex-start' : 'center',
                                alignContent: screenWidth <= 480 ? 'flex-start' : 'center'
                              }}
                            >
                              <div className="flex-1 min-w-0">
                                <div className="mb-1" style={{ 
                                  fontSize: screenWidth <= 1540 ? '15px' : '24px', 
                                  fontWeight: 600, 
                                  color: '#1A1A1A' 
                                }}>
                                  {review.customerName}
                                </div>
                                <div style={{ 
                                  fontSize: screenWidth <= 1540 ? '14px' : '16px', 
                                  fontWeight: 400, 
                                  color: '#545454' 
                                }}>
                                  {review.timeAgo}
                                </div>
                              </div>
                              <div 
                                className={`flex-shrink-0 ${screenWidth <= 480 ? 'block w-full mt-2' : ''}`}
                                style={{ marginRight: screenWidth <= 480 ? '0' : '15px' }}
                              >
                                {renderStars(review.rating)}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Review Text - Below Profile Picture */}
                        <div style={{ paddingLeft: '0', marginLeft: '0' }}>
                          <p style={{ 
                            fontSize: screenWidth <= 480 ? '12px' : screenWidth <= 1025 ? '14px' : screenWidth <= 1440 ? '15px' : '16px', 
                            fontWeight: 400, 
                            color: '#1A1A1A', 
                            lineHeight: '1.5',
                            wordWrap: 'break-word',
                            overflowWrap: 'break-word',
                            marginLeft: '0',
                            paddingLeft: '0'
                          }}>
                            {review.reviewText}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 400, color: '#979797', textAlign: 'center', padding: '20px' }}>
                    No reviews yet
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

