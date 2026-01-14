import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Layout from './components/Layout'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Dashboard from './pages/Dashboard'
import Orders from './pages/Orders'
import StaffManagement from './pages/StaffManagement'
import Customers from './pages/Customers'
import CustomerDetail from './pages/CustomerDetail'
import OrderDetail from './pages/OrderDetail'
import EarningsFinance from './pages/EarningsFinance'
import Transactions from './pages/Transactions'
import ReviewsRatings from './pages/ReviewsRatings'
import RolesPermissions from './pages/RolesPermissions'
import MenuManagement from './pages/MenuManagement'
import FoodDetail from './pages/FoodDetail'
import EditFoodDetail from './pages/EditFoodDetail'
import LoyaltyRewards from './pages/LoyaltyRewards'
import Settings from './pages/Settings'
import Notifications from './pages/Notifications'

function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)

  useEffect(() => {
    const checkAuth = () => {
      const authStatus = localStorage.getItem('isAuthenticated') === 'true'
      setIsAuthenticated(authStatus)
    }
    
    checkAuth()
    
    const handleCustomStorage = () => {
      checkAuth()
    }

    window.addEventListener('customStorage', handleCustomStorage)
    const interval = setInterval(checkAuth, 100)

    return () => {
      window.removeEventListener('customStorage', handleCustomStorage)
      clearInterval(interval)
    }
  }, [])

  if (isAuthenticated === null) {
    return null // Loading state
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Layout>{children}</Layout>
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)

  useEffect(() => {
    const checkAuth = () => {
      const authStatus = localStorage.getItem('isAuthenticated') === 'true'
      setIsAuthenticated(authStatus)
    }
    
    checkAuth()
    
    // Listen for storage changes (cross-tab)
    const handleStorageChange = () => {
      checkAuth()
    }
    
    // Listen for custom storage event (same-tab)
    const handleCustomStorage = () => {
      checkAuth()
    }

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('customStorage', handleCustomStorage)
    
    // Check periodically
    const interval = setInterval(checkAuth, 100)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('customStorage', handleCustomStorage)
      clearInterval(interval)
    }
  }, [])

  try {
    if (isAuthenticated === null) {
      return null // Loading state
    }

    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route
          path="/"
          element={
            <ProtectedLayout>
              <Dashboard />
            </ProtectedLayout>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedLayout>
              <Orders />
            </ProtectedLayout>
          }
        />
        <Route
          path="/staff"
          element={
            <ProtectedLayout>
              <StaffManagement />
            </ProtectedLayout>
          }
        />
        <Route
          path="/customers"
          element={
            <ProtectedLayout>
              <Customers />
            </ProtectedLayout>
          }
        />
        <Route
          path="/customers/:id"
          element={
            <ProtectedLayout>
              <CustomerDetail />
            </ProtectedLayout>
          }
        />
        <Route
          path="/orders/:id"
          element={
            <ProtectedLayout>
              <OrderDetail />
            </ProtectedLayout>
          }
        />
        <Route
          path="/earnings"
          element={
            <ProtectedLayout>
              <EarningsFinance />
            </ProtectedLayout>
          }
        />
        <Route
          path="/transactions"
          element={
            <ProtectedLayout>
              <Transactions />
            </ProtectedLayout>
          }
        />
        <Route
          path="/reviews"
          element={
            <ProtectedLayout>
              <ReviewsRatings />
            </ProtectedLayout>
          }
        />
        <Route
          path="/roles"
          element={
            <ProtectedLayout>
              <RolesPermissions />
            </ProtectedLayout>
          }
        />
        <Route
          path="/menu"
          element={
            <ProtectedLayout>
              <MenuManagement />
            </ProtectedLayout>
          }
        />
        <Route
          path="/menu/:id"
          element={
            <ProtectedLayout>
              <FoodDetail />
            </ProtectedLayout>
          }
        />
        <Route
          path="/menu/:id/edit"
          element={
            <ProtectedLayout>
              <EditFoodDetail />
            </ProtectedLayout>
          }
        />
        <Route
          path="/loyalty"
          element={
            <ProtectedLayout>
              <LoyaltyRewards />
            </ProtectedLayout>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedLayout>
              <Settings />
            </ProtectedLayout>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedLayout>
              <Notifications />
            </ProtectedLayout>
          }
        />
      </Routes>
    )
  } catch (error) {
    console.error('App Error:', error)
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h1>Error Loading App</h1>
        <p>{String(error)}</p>
      </div>
    )
  }
}

export default App
