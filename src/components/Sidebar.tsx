import React from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { 
  X
} from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSignOutAlt, faUsers, faWallet, faUserCheck, faAward, faMasksTheater, faUtensils } from '@fortawesome/free-solid-svg-icons'

interface SidebarProps {
  onClose?: () => void
}

// Custom Dashboard Icon - 2x2 grid of 4 squares (no outer border)
const DashboardIcon = ({ className }: { className?: string }) => {
  const isActive = className?.includes('text-white')
  return (
    <svg 
      viewBox="0 0 20 20" 
      fill="currentColor" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Top-left square - dark */}
      <rect 
        x="2" 
        y="2" 
        width="7" 
        height="7" 
        rx="1" 
        fill={isActive ? "currentColor" : "currentColor"}
        opacity={isActive ? "1" : "0.9"}
      />
      {/* Top-right square - light grey (highlighted) */}
      <rect 
        x="11" 
        y="2" 
        width="7" 
        height="7" 
        rx="1" 
        fill={isActive ? "currentColor" : "currentColor"}
        opacity={isActive ? "0.4" : "0.3"}
      />
      {/* Bottom-left square - dark */}
      <rect 
        x="2" 
        y="11" 
        width="7" 
        height="7" 
        rx="1" 
        fill={isActive ? "currentColor" : "currentColor"}
        opacity={isActive ? "1" : "0.9"}
      />
      {/* Bottom-right square - dark */}
      <rect 
        x="11" 
        y="11" 
        width="7" 
        height="7" 
        rx="1" 
        fill={isActive ? "currentColor" : "currentColor"}
        opacity={isActive ? "1" : "0.9"}
      />
    </svg>
  )
}


// Custom Staff Management Icon - White box with black border and black smiley face
const StaffManagementIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 20 20" 
    fill="none" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Rounded square box (squircle) - white fill with black border */}
    <rect 
      x="2" 
      y="2" 
      width="16" 
      height="16" 
      rx="3" 
      fill="#ffffff"
      stroke="#000000"
      strokeWidth="1.5"
    />
    {/* Left eye - dot - black */}
    <circle 
      cx="7.5" 
      cy="8" 
      r="1.2" 
      fill="#000000"
    />
    {/* Right eye - dot - black */}
    <circle 
      cx="12.5" 
      cy="8" 
      r="1.2" 
      fill="#000000"
    />
    {/* Mouth - upward curved line (smile) - black */}
    <path 
      d="M 6.5 11.5 Q 10 13.5 13.5 11.5" 
      stroke="#000000"
      strokeWidth="1.5" 
      strokeLinecap="round"
      fill="none"
    />
  </svg>
)

// Custom Settings Icon - Rounded square with 2 vertical sliders
const SettingsIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 20 20" 
    fill="none" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Rounded square box */}
    <rect 
      x="2" 
      y="2" 
      width="16" 
      height="16" 
      rx="2" 
      stroke="currentColor" 
      strokeWidth="1.8" 
      fill="none"
    />
    {/* Left vertical slider track */}
    <line 
      x1="7" 
      y1="6" 
      x2="7" 
      y2="14" 
      stroke="currentColor" 
      strokeWidth="1.8" 
      strokeLinecap="round"
    />
    {/* Left slider knob (upper position) */}
    <circle 
      cx="7" 
      cy="7.5" 
      r="2" 
      fill="currentColor"
    />
    {/* Right vertical slider track */}
    <line 
      x1="13" 
      y1="6" 
      x2="13" 
      y2="14" 
      stroke="currentColor" 
      strokeWidth="1.8" 
      strokeLinecap="round"
    />
    {/* Right slider knob (lower position) */}
    <circle 
      cx="13" 
      cy="12.5" 
      r="2" 
      fill="currentColor"
    />
  </svg>
)

// Custom Orders Icon - Rounded square with 2 checkmarks and 2 lines
const OrdersIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 20 20" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Rounded square box */}
    <rect 
      x="2" 
      y="2" 
      width="16" 
      height="16" 
      rx="2" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      fill="none"
    />
    {/* First checkmark (tick) */}
    <path 
      d="M4.5 7.5 L7 10 L10.5 6.5" 
      stroke="currentColor" 
      strokeWidth="1.8" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      fill="none"
    />
    {/* First horizontal line */}
    <line 
      x1="12" 
      y1="8.5" 
      x2="15.5" 
      y2="8.5" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      strokeLinecap="round"
    />
    {/* Second checkmark (tick) */}
    <path 
      d="M4.5 12.5 L7 15 L10.5 11.5" 
      stroke="currentColor" 
      strokeWidth="1.8" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      fill="none"
    />
    {/* Second horizontal line */}
    <line 
      x1="12" 
      y1="13.5" 
      x2="15.5" 
      y2="13.5" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      strokeLinecap="round"
    />
  </svg>
)

const menuItems = [
  { name: 'Dashboard', icon: DashboardIcon, path: '/', iconType: 'custom' },
  { name: 'Orders', icon: OrdersIcon, path: '/orders', iconType: 'custom' },
  { name: 'Customers', icon: faUsers, path: '/customers', iconType: 'fontawesome' },
  { name: 'Staff Management', icon: StaffManagementIcon, path: '/staff', iconType: 'custom' },
  { name: 'Earnings & Finance', icon: faWallet, path: '/earnings', iconType: 'fontawesome' },
  { name: 'Roles and permissions', icon: faUserCheck, path: '/roles', iconType: 'fontawesome' },
  { name: 'Loyalty & Rewards', icon: faAward, path: '/loyalty', iconType: 'fontawesome' },
  { name: 'Reviews & Ratings', icon: faMasksTheater, path: '/reviews', iconType: 'fontawesome' },
  { name: 'Menu Management', icon: faUtensils, path: '/menu', iconType: 'fontawesome' },
  { name: 'Settings', icon: SettingsIcon, path: '/settings', iconType: 'custom' },
]

export default function Sidebar({ onClose }: SidebarProps) {
  const location = useLocation()
  const navigate = useNavigate()

  const handleSignOut = () => {
    // Clear authentication data
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userRole')
    localStorage.removeItem('rememberMe')
    
    // Trigger custom storage event for same-tab detection
    window.dispatchEvent(new Event('customStorage'))
    
    // Navigate to login page
    navigate('/login')
  }
  
  return (
    <div className="w-64 bg-white h-full flex flex-col border-r border-gray-200 overflow-hidden">
      {/* Logo with Close Button for Mobile - No border below */}
      <div className="p-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center">
          <img 
            src="/image 1.webp" 
            alt="Shawarma Stop Logo" 
            className="h-10 w-auto object-contain"
          />
        </div>
        <button
          onClick={onClose}
          className="lg:hidden text-gray-600 hover:text-gray-900 p-1"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation Menu - Scrollable (scrollbar hidden) */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto overflow-x-hidden sidebar-scrollbar min-h-0">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'text-white'
                  : 'text-gray-800 hover:bg-gray-100'
              }`}
              style={isActive ? { backgroundColor: '#F94F33' } : {}}
            >
              {item.iconType === 'custom' ? (
                React.createElement(Icon as React.ComponentType<{ className?: string }>, { 
                  className: `w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-gray-800'}` 
                })
              ) : item.iconType === 'fontawesome' ? (
                <FontAwesomeIcon 
                  icon={Icon as any} 
                  className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-gray-800'}`} 
                />
              ) : (
                React.createElement(Icon as React.ComponentType<{ className?: string }>, { 
                  className: `w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-gray-800'}` 
                })
              )}
              <span className="font-medium" style={{ fontSize: '18px' }}>{item.name}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* Sign Out */}
      <div className="p-4 border-t border-gray-200 flex-shrink-0">
        <button 
          onClick={handleSignOut}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 w-full transition-colors"
        >
          <FontAwesomeIcon 
            icon={faSignOutAlt} 
            className="w-5 h-5 flex-shrink-0"
            style={{ color: '#F94F33' }}
          />
          <span className="font-medium" style={{ fontSize: '18px', color: '#1A1A1A' }}>Signout</span>
        </button>
      </div>
    </div>
  )
}
