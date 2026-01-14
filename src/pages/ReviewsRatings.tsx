import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { ChevronDown, Star, Download } from 'lucide-react'
import { User } from 'lucide-react'

interface Review {
  id: string
  customerName: string
  rating: number
  reviewText: string
  timeAgo: string
  branch: string
  profilePic?: string
}

export default function ReviewsRatings() {
  const { orders } = useApp()
  const [branchFilter, setBranchFilter] = useState('All branches')
  const [ratingFilter, setRatingFilter] = useState('All ratings')
  const [timeFilter, setTimeFilter] = useState('Last 7 Days')
  const [showBranchDropdown, setShowBranchDropdown] = useState(false)
  const [showRatingDropdown, setShowRatingDropdown] = useState(false)
  const [showTimeDropdown, setShowTimeDropdown] = useState(false)
  const [screenWidth, setScreenWidth] = useState(window.innerWidth)

  useEffect(() => {
    const checkScreenSize = () => {
      setScreenWidth(window.innerWidth)
    }
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  useEffect(() => {
    // Add animation keyframes and scrollbar styling
    const style = document.createElement('style')
    style.id = 'reviewsRatingsStyles'
    style.textContent = `
      @keyframes slideInLeft {
        from {
          transform: scaleX(0);
          transform-origin: left center;
        }
        to {
          transform: scaleX(1);
          transform-origin: left center;
        }
      }
      @keyframes slideUp {
        from {
          transform: translateY(100%);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }
    `
    if (!document.getElementById('reviewsRatingsStyles')) {
      document.head.appendChild(style)
    }
    return () => {
      const existingStyle = document.getElementById('reviewsRatingsStyles')
      if (existingStyle) {
        document.head.removeChild(existingStyle)
      }
    }
  }, [])

  // Get unique branches
  const branches = Array.from(new Set(orders.map(o => o.location).filter(Boolean)))

  // Create reviews from orders with ratings
  const reviews: Review[] = orders
    .filter(o => o.reviewRating)
    .map(order => ({
      id: order.id,
      customerName: order.customerName,
      rating: order.reviewRating || 0,
      reviewText: `Great experience! The ${order.items} was delicious and delivered on time. Highly recommend! 🥰🤩`,
      timeAgo: getTimeAgo(order.createdAt),
      branch: order.location || 'Unknown',
    }))

  // Filter reviews
  let filteredReviews = reviews
  if (branchFilter !== 'All branches') {
    filteredReviews = filteredReviews.filter(r => r.branch === branchFilter)
  }
  if (ratingFilter !== 'All ratings') {
    const rating = parseInt(ratingFilter)
    filteredReviews = filteredReviews.filter(r => Math.floor(r.rating) === rating)
  }

  // Calculate overall stats
  const totalReviews = reviews.length
  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0

  // Star distribution
  const starDistribution = [5, 4, 3, 2, 1].map(star => ({
    stars: star,
    count: reviews.filter(r => Math.floor(r.rating) === star).length,
  }))

  // Branch names (not full addresses)
  const branchNames = ['DHA Phase 04', 'Lake City', 'PIA Road']
  
  // Branch ratings
  const branchRatings = branchNames.map(branch => {
    // Match reviews by checking if location contains branch name or use a mapping
    const branchReviews = reviews.filter(r => {
      if (!r.branch) return false
      return r.branch.includes(branch) || 
             (branch === 'DHA Phase 04' && r.branch.includes('DHA')) ||
             (branch === 'Lake City' && r.branch.includes('Lake')) ||
             (branch === 'PIA Road' && r.branch.includes('PIA'))
    })
    const avgRating = branchReviews.length > 0
      ? branchReviews.reduce((sum, r) => sum + r.rating, 0) / branchReviews.length
      : 0
    return {
      branch,
      rating: avgRating || 4.7, // Default ratings for demo
      count: branchReviews.length || (branch === 'DHA Phase 04' ? 48 : branch === 'Lake City' ? 39 : 39),
    }
  })

  const branchColors: Record<string, string> = {
    'DHA Phase 04': 'bg-green-500',
    'Lake City': 'bg-blue-500',
    'PIA Road': 'bg-orange-500',
  }

  function getTimeAgo(date: Date): string {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return '1 day ago'
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
    return `${Math.floor(diffDays / 30)} months ago`
  }

  function renderStars(rating: number) {
    const fullStars = Math.floor(rating)
    const emptyStars = 5 - fullStars
    const starSizePx = '28.78px'

    return (
      <div className="flex items-center gap-0.5">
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

  const handleExportCSV = () => {
    // Prepare CSV data with all reviews and ratings information
    const csvHeaders = [
      'Customer Name',
      'Rating',
      'Review Text',
      'Branch',
      'Time Ago',
      'Review ID'
    ]

    // Convert reviews to CSV rows
    const csvRows = filteredReviews.map(review => [
      review.customerName || 'N/A',
      review.rating.toString(),
      review.reviewText.replace(/"/g, '""'), // Escape quotes in CSV
      review.branch || 'Unknown',
      review.timeAgo || 'N/A',
      review.id || 'N/A'
    ])

    // Combine headers and rows
    const csvContent = [
      csvHeaders.join(','),
      ...csvRows.map(row => 
        row.map(cell => `"${cell}"`).join(',')
      )
    ].join('\n')

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `reviews-and-ratings-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="h-full flex flex-col bg-gray-100 overflow-x-hidden">
      <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6 flex-shrink-0">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-0">
          <div>
            <h1 className="text-[44px] max-[1025px]:text-[28px] max-[480px]:text-[24px] font-medium text-gray-900">Review & Ratings</h1>
            <p className="text-[20px] max-[1025px]:text-[14px] max-[480px]:text-[12px] font-normal text-gray-600 mt-1">
              Track branch wise performance, sentiment and recent feedback from your customers
            </p>
          </div>
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 text-center"
            style={{ 
              backgroundColor: '#F94F33',
              fontSize: '18px',
              fontWeight: 400
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#E03E2A'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#F94F33'
            }}
          >
            <Download className="w-4 h-4 max-[1025px]:w-2.5 max-[1025px]:h-2.5" />
            <span className="text-[18px] max-[1025px]:text-[12px]" style={{ fontWeight: 400 }}>Export CSV</span>
          </button>
        </div>

        {/* Main Content - Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - All Reviews (2/3 width) */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 flex flex-col h-full">
            <div className="mb-6">
              <h2 className="text-gray-900 mb-1" style={{ fontSize: '32px', fontWeight: 500 }}>All Reviews</h2>
              <p className="text-gray-600" style={{ fontSize: '16px', fontWeight: 400, color: '#979797' }}>
                Showing latest review across all branches. Use filter to refine.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3 mb-6 justify-center max-[500px]:block">
              {/* Branch Filter */}
              <div className="relative flex-1 min-w-0 max-w-none [1441px]:min-w-[200px] [1441px]:max-w-[300px]">
                <button
                  onClick={() => {
                    setShowBranchDropdown(!showBranchDropdown)
                    setShowRatingDropdown(false)
                    setShowTimeDropdown(false)
                  }}
                  className="flex items-center justify-between gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg w-full hover:bg-gray-50 transition-colors text-[20px] max-[1170px]:text-[15px]"
                  style={{ fontWeight: 400 }}
                >
                  <span className="truncate flex-1 min-w-0 text-left">{branchFilter}</span>
                  <ChevronDown className="w-4 h-4 flex-shrink-0" />
                </button>
                {showBranchDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                    <button
                      onClick={() => {
                        setBranchFilter('All branches')
                        setShowBranchDropdown(false)
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 text-[20px] max-[1170px]:text-base"
                      style={{ fontWeight: 400 }}
                    >
                      All branches
                    </button>
                    {branches.map(branch => (
                      <button
                        key={branch}
                        onClick={() => {
                          if (branch) {
                            setBranchFilter(branch)
                            setShowBranchDropdown(false)
                          }
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-[20px] max-[1170px]:text-[15px]"
                        style={{ fontWeight: 400 }}
                      >
                        {branch}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Rating Filter */}
              <div className="relative flex-1 min-w-0 max-w-none [1441px]:min-w-[200px] [1441px]:max-w-[300px] max-[500px]:mt-3 [501px]:mt-0">
                <button
                  onClick={() => {
                    setShowRatingDropdown(!showRatingDropdown)
                    setShowBranchDropdown(false)
                    setShowTimeDropdown(false)
                  }}
                  className="flex items-center justify-between gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg w-full hover:bg-gray-50 transition-colors text-[20px] max-[1170px]:text-[15px]"
                  style={{ fontWeight: 400 }}
                >
                  <span className="truncate flex-1 min-w-0 text-left">{ratingFilter}</span>
                  <ChevronDown className="w-4 h-4 flex-shrink-0" />
                </button>
                {showRatingDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                    {['All ratings', '5', '4', '3', '2', '1'].map(rating => (
                      <button
                        key={rating}
                        onClick={() => {
                          setRatingFilter(rating)
                          setShowRatingDropdown(false)
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-[20px] max-[1170px]:text-[15px]"
                        style={{ fontWeight: 400 }}
                      >
                        {rating === 'All ratings' ? rating : `${rating} stars`}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Time Filter */}
              <div className="relative flex-1 min-w-0 max-w-none [1441px]:min-w-[200px] [1441px]:max-w-[300px] max-[500px]:mt-3 [501px]:mt-0">
                <button
                  onClick={() => {
                    setShowTimeDropdown(!showTimeDropdown)
                    setShowBranchDropdown(false)
                    setShowRatingDropdown(false)
                  }}
                  className="flex items-center justify-between gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg w-full hover:bg-gray-50 transition-colors text-[20px] max-[1170px]:text-[15px]"
                  style={{ fontWeight: 400 }}
                >
                  <span className="truncate flex-1 min-w-0 text-left">{timeFilter}</span>
                  <ChevronDown className="w-4 h-4 flex-shrink-0" />
                </button>
                {showTimeDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                    {['Last 7 Days', 'Last 30 Days', 'Last 3 Months', 'All Time'].map(time => (
                      <button
                        key={time}
                        onClick={() => {
                          setTimeFilter(time)
                          setShowTimeDropdown(false)
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-[20px] max-[1170px]:text-[15px]"
                        style={{ fontWeight: 400 }}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Reviews List - Scrollable */}
            <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar" style={{ maxHeight: '600px' }}>
              {filteredReviews.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center h-full py-12">
                  <img
                    src="/customers.png"
                    alt="No reviews"
                    className="w-[120px] h-[112px] sm:w-[200px] sm:h-[186px] object-contain mb-6"
                  />
                  <h3
                    className="text-[20px] sm:text-[30px] font-medium mb-2"
                    style={{ fontFamily: 'Gabarito, sans-serif', color: '#1A1A1A', fontWeight: 500 }}
                  >
                    No Reviews Available
                  </h3>
                  <p
                    className="text-[16px] sm:text-[20px] font-normal max-w-md mx-auto"
                    style={{ fontFamily: 'Gabarito, sans-serif', color: '#979797', fontWeight: 400 }}
                  >
                    We operate across three branches. Reviews will appear once feedback is received.
                  </p>
                </div>
              ) : (
                filteredReviews.map(review => (
                  <div key={review.id} className="pb-4 border-b border-gray-200 last:border-0">
                    <div className="flex flex-col gap-3 sm:gap-4">
                      {/* Top Row: Profile Picture, Name, Time, Stars */}
                      <div className="flex gap-4 items-center">
                        {/* Profile Picture */}
                        <div className="flex-shrink-0">
                          {review.profilePic ? (
                            <img
                              src={review.profilePic}
                              alt={review.customerName}
                              className="rounded-full object-cover w-[90.44px] h-[90.44px] max-[1025px]:w-[60px] max-[1025px]:h-[60px] max-[480px]:w-[50px] max-[480px]:h-[50px]"
                            />
                          ) : (
                            <div className="bg-gray-300 rounded-full flex items-center justify-center w-[90.44px] h-[90.44px] max-[1025px]:w-[60px] max-[1025px]:h-[60px] max-[480px]:w-[50px] max-[480px]:h-[50px]">
                              <User className="w-6 h-6 max-[1025px]:w-4 max-[1025px]:h-4 max-[480px]:w-3 max-[480px]:h-3 text-gray-600" />
                            </div>
                          )}
                        </div>
                        
                        {/* Name, Date, and Stars */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start gap-2 flex-wrap">
                            <div className="flex-1 min-w-0">
                              {/* Title Text - Upper */}
                              <div className="mb-1 text-[32.89px] max-[1025px]:text-[20px] max-[480px]:text-[18px]" style={{ fontWeight: 600 }}>
                                {review.customerName}
                              </div>
                              {/* Para Text - Below title */}
                              <div className="text-[24.67px] max-[1025px]:text-[16px] max-[480px]:text-[14px]" style={{ fontWeight: 400, color: '#545454' }}>
                                {review.timeAgo}
                              </div>
                            </div>
                            {/* Stars - Right side */}
                            <div className="flex-shrink-0" style={{ marginRight: '15px' }}>
                              {renderStars(review.rating)}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Review Text - Below Profile Picture, starting from left edge */}
                      <div style={{ paddingLeft: '0', marginLeft: '0' }}>
                        <p className="leading-relaxed text-[32.89px] max-[1025px]:text-[20px] max-[480px]:text-[18px]" style={{ fontWeight: 400, color: '#1A1A1A', marginLeft: '0', paddingLeft: '0' }}>
                          {review.reviewText}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Column - Overview (1/3 width) */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-sm border border-gray-200 pt-4 sm:pt-6 px-4 sm:px-6 pb-0 flex flex-col">
            <div className="mb-6">
              <h2 className="text-gray-900 mb-1" style={{ fontSize: '28px', fontWeight: 500 }}>Overview</h2>
              <p className="text-gray-600" style={{ fontSize: '16px', fontWeight: 400 }}>
                Global sentiment across all branches
              </p>
            </div>

            {/* Overall Rating */}
            <div className="mb-6 text-left">
              <div className="text-gray-900 mb-2" style={{ fontSize: '51.67px', fontWeight: 600 }}>
                {averageRating.toFixed(1)}
              </div>
              <div className="flex justify-start mb-2">
                {renderStars(averageRating)}
              </div>
              <p className="text-gray-600" style={{ fontSize: '20px', fontWeight: 400 }}>
                Based on {totalReviews} verified reviews
              </p>
            </div>

            {/* Star Distribution */}
            <div className="mb-6">
              <div className="space-y-2">
                {starDistribution.map(({ stars, count }) => {
                  const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0
                  return (
                    <div key={stars} className="flex items-center gap-2">
                      <span className="text-gray-600" style={{ fontSize: '22.87px', fontWeight: 400, color: '#4A4A4A' }}>{stars}★</span>
                      <div className="flex-1 h-2.5 bg-gray-200 rounded-full overflow-hidden relative">
                        <div
                          className="h-full rounded-full"
                          style={{ 
                            width: `${percentage}%`,
                            backgroundColor: '#F94F33',
                            animation: 'slideInLeft 1s ease-out',
                            transformOrigin: 'left center'
                          }}
                        />
                      </div>
                      <span className="text-gray-600 text-right font-medium" style={{ fontSize: '20px', fontWeight: 400, color: '#979797' }}>{count}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Branch Ratings */}
            <div className="rounded-lg pt-3 px-3 pb-2 mb-0" style={{ backgroundColor: '#F8F8F8' }}>
              <div className="space-y-3">
                {branchRatings.map(({ branch, rating, count }) => (
                  <div key={branch} className="flex items-center justify-between [1024px]:block max-[1170px]:block [1171px]:flex max-[1023px]:flex">
                    <div className="flex items-center gap-2 [1024px]:mb-2 max-[1170px]:mb-2 [1171px]:mb-0 max-[1023px]:mb-0">
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${branchColors[branch] || 'bg-gray-500'}`} />
                      <span 
                        className="text-sm font-medium text-gray-900" 
                        style={
                          screenWidth > 1440 
                            ? { fontSize: '16px', fontWeight: 500 }
                            : screenWidth > 1024
                            ? { fontSize: '14px', fontWeight: 500 }
                            : screenWidth > 768
                            ? { fontSize: '13px', fontWeight: 500 }
                            : { fontSize: '12px', fontWeight: 500 }
                        }
                      >
                        {branch}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 [1024px]:mb-2 max-[1170px]:mb-2 [1171px]:mb-0 max-[1023px]:mb-0">
                      <span 
                        className="text-sm font-semibold text-gray-900"
                        style={
                          screenWidth > 1440 
                            ? { fontSize: '20px', fontWeight: 400 }
                            : screenWidth > 1024
                            ? { fontSize: '14px', fontWeight: 600 }
                            : screenWidth > 768
                            ? { fontSize: '13px', fontWeight: 600 }
                            : { fontSize: '12px', fontWeight: 600 }
                        }
                      >
                        {rating.toFixed(1)}
                      </span>
                      <Star className="w-4 h-4" style={{ fill: '#FF981E', color: '#FF981E' }} />
                    </div>
                    <div>
                      <span 
                        className="text-xs text-gray-500"
                        style={
                          screenWidth > 1440 
                            ? { fontSize: '20px', fontWeight: 400 }
                            : screenWidth > 1024
                            ? { fontSize: '12px', fontWeight: 400 }
                            : screenWidth > 768
                            ? { fontSize: '11px', fontWeight: 400 }
                            : { fontSize: '10px', fontWeight: 400 }
                        }
                      >
                        {count} reviews
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

