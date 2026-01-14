import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ChevronDown } from 'lucide-react'
import loginImage from '/login.png'

export default function Login() {
  const navigate = useNavigate()
  
  // Redirect if already authenticated
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
    if (isAuthenticated) {
      navigate('/')
    }
  }, [navigate])
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const roles = ['Admin Owner', 'Manager', 'Cashier']
  const displayRole = role || 'Members Role'

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Check credentials
    if (email === 'testing@gmail.com' && password === '123456789') {
      // Store authentication state
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('userEmail', email)
      localStorage.setItem('userRole', role)
      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true')
      }
      // Trigger custom storage event for same-tab detection
      window.dispatchEvent(new Event('customStorage'))
      // Navigate to admin panel
      navigate('/')
    } else {
      alert('Invalid credentials. Please use testing@gmail.com / 123456789')
    }
  }

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side - Login Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-12 py-8">
        <div className="w-full max-w-md">
          {/* Welcome back title */}
          <h1
            className="mb-2 login-title"
            style={{
              fontFamily: 'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
              fontSize: '48px',
              fontWeight: 400,
              color: '#1A1A1A',
              lineHeight: '1.2'
            }}
          >
            Welcome back
          </h1>

          {/* Subtitle */}
          <p
            className="mb-8 login-subtitle"
            style={{
              fontFamily: 'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
              fontSize: '18px',
              fontWeight: 400,
              color: '#979797'
            }}
          >
            Please enter your contact details to connect.
          </p>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block mb-2 login-label"
                style={{
                  fontFamily: 'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#1A1A1A'
                }}
              >
                Email address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 login-input"
                placeholder="name@compagny.com"
                style={{
                  fontFamily: 'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                  fontSize: '16px',
                  fontWeight: 400,
                  color: email ? '#1A1A1A' : '#979797'
                }}
                required
              />
            </div>

            {/* Role Dropdown */}
            <div className="relative z-30">
              <label
                htmlFor="role"
                className="block mb-2 login-label"
                style={{
                  fontFamily: 'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#1A1A1A'
                }}
              >
                Select Role
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 flex items-center justify-between bg-white login-input"
                  style={{
                    fontFamily: 'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                    color: '#979797'
                  }}
                >
                  <span style={{ color: role ? '#1A1A1A' : '#979797' }}>{displayRole}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} style={{ color: '#979797' }} />
                </button>
                {isDropdownOpen && (
                  <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
                    {roles.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => {
                          setRole(r)
                          setIsDropdownOpen(false)
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg login-dropdown-item"
                        style={{
                          fontFamily: 'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                          fontSize: '16px',
                          fontWeight: 400,
                          color: '#979797'
                        }}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block mb-2 login-label"
                style={{
                  fontFamily: 'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#1A1A1A'
                }}
              >
                Password
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="password"
                  value={showPassword ? password : '*'.repeat(password.length)}
                  onKeyDown={(e) => {
                    if (!showPassword) {
                      const input = e.target as HTMLInputElement
                      const cursorPos = input.selectionStart || 0
                      
                      if (e.key === 'Backspace') {
                        if (cursorPos > 0) {
                          const beforeCursor = password.slice(0, cursorPos - 1)
                          const afterCursor = password.slice(cursorPos)
                          setPassword(beforeCursor + afterCursor)
                        }
                        e.preventDefault()
                      } else if (e.key === 'Delete') {
                        if (cursorPos < password.length) {
                          const beforeCursor = password.slice(0, cursorPos)
                          const afterCursor = password.slice(cursorPos + 1)
                          setPassword(beforeCursor + afterCursor)
                        }
                        e.preventDefault()
                      } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
                        // Regular character input
                        const beforeCursor = password.slice(0, cursorPos)
                        const afterCursor = password.slice(cursorPos)
                        setPassword(beforeCursor + e.key + afterCursor)
                        e.preventDefault()
                        // Move cursor forward
                        setTimeout(() => {
                          input.setSelectionRange(cursorPos + 1, cursorPos + 1)
                        }, 0)
                      }
                    }
                  }}
                  onChange={(e) => {
                    if (showPassword) {
                      setPassword(e.target.value)
                    }
                  }}
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 login-input"
                  style={{
                    fontFamily: 'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                    color: password ? '#1A1A1A' : '#979797',
                    letterSpacing: showPassword ? 'normal' : '2px'
                  }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800"
                  style={{ color: '#979797' }}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me and Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="mr-2 w-4 h-4"
                />
                <span
                  className="login-remember-text"
                  style={{
                    fontFamily: 'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                    color: '#1A1A1A'
                  }}
                >
                  Remember me
                </span>
              </label>
              <button
                type="button"
                className="hover:underline login-forgot-text"
                style={{
                  fontFamily: 'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#F94F33'
                }}
              >
                Forgot password
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-lg text-white hover:opacity-90 transition-opacity login-button"
              style={{
                backgroundColor: '#F94F33',
                fontFamily: 'Raleway, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                fontSize: '16px',
                fontWeight: 600
              }}
            >
              Log in
            </button>

            {/* Sign Up Link */}
            <div className="text-center mt-4">
              <span
                className="login-signup-text"
                style={{
                  fontFamily: 'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                  fontSize: '16px',
                  fontWeight: 400,
                  color: '#1A1A1A'
                }}
              >
                Don't have an account?{' '}
              </span>
              <button
                type="button"
                onClick={() => navigate('/signup')}
                className="hover:underline login-signup-link"
                style={{
                  fontFamily: 'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#1A1A1A'
                }}
              >
                Sign up here
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src={loginImage}
          alt="Shawarma Stop"
          className="h-full w-full object-cover"
          style={{ borderRadius: '20px' }}
        />
      </div>

      {/* Click outside to close dropdown */}
      {isDropdownOpen && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => setIsDropdownOpen(false)}
        />
      )}
    </div>
  )
}

