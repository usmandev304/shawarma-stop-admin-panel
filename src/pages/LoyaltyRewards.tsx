import { useState, useEffect } from 'react'
import { X, Search } from 'lucide-react'
import DateFilter from '../components/DateFilter'

interface Customer {
  id: string
  name: string
  phoneNumber: string
  branch: string
  visits: number
  stamps: number
  maxStamps: number
  status: 'Collecting Stamps' | 'Reward Unlocked' | 'Reward Claimed' | 'Delivered' | 'Inactive'
  profilePic?: string
}

interface ProgramSettings {
  isActive: boolean
  visitsForOneStamp: number
  stampsForReward: number
  rewardName: string
  rewardDescription: string
}

export default function LoyaltyRewards() {
  const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024)
  const [programSettings, setProgramSettings] = useState<ProgramSettings>({
    isActive: true,
    visitsForOneStamp: 1,
    stampsForReward: 6,
    rewardName: '1 Free Shawarma',
    rewardDescription: 'Short text under reward unlock'
  })
  const [selectedTab, setSelectedTab] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [showFilter, setShowFilter] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>('')
  const [newCustomer, setNewCustomer] = useState({
    name: '',
    phoneNumber: '',
    branch: '',
    visits: 0,
    profilePic: ''
  })

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    // Add animation keyframes for progress bars
    const style = document.createElement('style')
    style.id = 'loyaltyRewardsStyles'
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
    `
    if (!document.getElementById('loyaltyRewardsStyles')) {
      document.head.appendChild(style)
    }
    return () => {
      const existingStyle = document.getElementById('loyaltyRewardsStyles')
      if (existingStyle) {
        document.head.removeChild(existingStyle)
      }
    }
  }, [])

  // Load customers from localStorage or use default
  const loadCustomers = (): Customer[] => {
    const stored = localStorage.getItem('loyaltyCustomers')
    if (stored) {
      try {
        return JSON.parse(stored)
      } catch {
        return getDefaultCustomers()
      }
    }
    return getDefaultCustomers()
  }

  const getDefaultCustomers = (): Customer[] => [
    {
      id: '1',
      name: 'Ali Ahmed',
      phoneNumber: '03001234567',
      branch: 'PIA Road',
      visits: 4,
      stamps: 4,
      maxStamps: 6,
      status: 'Collecting Stamps',
      profilePic: ''
    },
    {
      id: '2',
      name: 'Ayesha Noor',
      phoneNumber: '03001234568',
      branch: 'Lake City',
      visits: 3,
      stamps: 3,
      maxStamps: 6,
      status: 'Collecting Stamps',
      profilePic: ''
    },
    {
      id: '3',
      name: 'Hamza Malik',
      phoneNumber: '03001234569',
      branch: 'DHA Phase 4',
      visits: 0,
      stamps: 0,
      maxStamps: 6,
      status: 'Inactive',
      profilePic: ''
    },
    {
      id: '4',
      name: 'Mariam Ahmed',
      phoneNumber: '03001234570',
      branch: 'Lake City',
      visits: 6,
      stamps: 6,
      maxStamps: 6,
      status: 'Reward Claimed',
      profilePic: ''
    },
    {
      id: '5',
      name: 'Hassan Qureshi',
      phoneNumber: '03001234571',
      branch: 'PIA Road',
      visits: 6,
      stamps: 6,
      maxStamps: 6,
      status: 'Reward Unlocked',
      profilePic: ''
    },
    {
      id: '6',
      name: 'Sana Javed',
      phoneNumber: '03001234572',
      branch: 'PIA Road',
      visits: 0,
      stamps: 0,
      maxStamps: 6,
      status: 'Inactive',
      profilePic: ''
    },
    {
      id: '7',
      name: 'Sana Javed',
      phoneNumber: '03001234573',
      branch: 'DHA Phase 4',
      visits: 3,
      stamps: 3,
      maxStamps: 6,
      status: 'Collecting Stamps',
      profilePic: ''
    }
  ]

  const [customers, setCustomers] = useState<Customer[]>(loadCustomers)

  // Save to localStorage whenever customers change
  useEffect(() => {
    localStorage.setItem('loyaltyCustomers', JSON.stringify(customers))
  }, [customers])

  const getResponsiveFontSize = (desktopSize: string) => {
    const size = parseFloat(desktopSize)
    if (screenWidth <= 480) return `${size * 0.6}px`
    if (screenWidth <= 1025) return `${size * 0.7}px`
    return desktopSize
  }

  const handleSaveProgramSettings = () => {
    localStorage.setItem('loyaltyProgramSettings', JSON.stringify(programSettings))
    alert('Program settings saved successfully!')
  }

  const handleAddVisit = (customerId: string) => {
    setCustomers(prev => prev.map(customer => {
      if (customer.id === customerId) {
        const newVisits = customer.visits + 1
        const newStamps = Math.floor(newVisits / programSettings.visitsForOneStamp)
        let newStatus = customer.status
        
        if (newStamps >= customer.maxStamps && customer.status === 'Collecting Stamps') {
          newStatus = 'Reward Unlocked'
        } else if (newStamps < customer.maxStamps && customer.status === 'Inactive') {
          newStatus = 'Collecting Stamps'
        }
        
        return {
          ...customer,
          visits: newVisits,
          stamps: Math.min(newStamps, customer.maxStamps),
          status: newStatus
        }
      }
      return customer
    }))
  }

  const handleResetStamps = (customerId: string) => {
    setCustomers(prev => prev.map(customer => {
      if (customer.id === customerId) {
        return {
          ...customer,
          visits: 0,
          stamps: 0,
          status: 'Inactive'
        }
      }
      return customer
    }))
  }

  const handleMarkAsClaim = (customerId: string) => {
    setCustomers(prev => prev.map(customer => {
      if (customer.id === customerId) {
        return {
          ...customer,
          status: 'Reward Claimed'
        }
      }
      return customer
    }))
  }

  const handleAddCustomer = () => {
    if (!newCustomer.name || !newCustomer.phoneNumber || !newCustomer.branch) {
      alert('Please fill in all required fields')
      return
    }

    const visits = newCustomer.visits || 0
    const stamps = Math.floor(visits / programSettings.visitsForOneStamp)

    const customer: Customer = {
      id: Date.now().toString(),
      name: newCustomer.name,
      phoneNumber: newCustomer.phoneNumber,
      branch: newCustomer.branch,
      visits: visits,
      stamps: Math.min(stamps, programSettings.stampsForReward),
      maxStamps: programSettings.stampsForReward,
      status: visits > 0 ? 'Collecting Stamps' : 'Inactive',
      profilePic: newCustomer.profilePic || ''
    }

    setCustomers(prev => [...prev, customer])
    setNewCustomer({ name: '', phoneNumber: '', branch: '', visits: 0, profilePic: '' })
    setShowAddCustomerModal(false)
  }

  const filteredCustomers = customers.filter(customer => {
    const matchesTab = selectedTab === 'All' || customer.status === selectedTab
    const matchesSearch = searchQuery === '' || 
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phoneNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.branch.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === '' || customer.status === filterStatus
    return matchesTab && matchesSearch && matchesFilter
  })

  const rewardUnlockedCount = customers.filter(c => c.status === 'Reward Unlocked' || c.status === 'Reward Claimed' || c.status === 'Delivered').length
  const activeMembersCount = customers.filter(c => c.status !== 'Inactive').length
  const rewardsClaimedCount = customers.filter(c => c.status === 'Delivered').length

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Collecting Stamps':
        return { bg: '#F94F333B', text: '#F94F33' }
      case 'Reward Unlocked':
        return { bg: '#FFE7AA', text: '#D97706' }
      case 'Reward Claimed':
        return { bg: '#C4FFC7', text: '#059669' }
      case 'Delivered':
        return { bg: '#C4FFC7', text: '#059669' }
      case 'Inactive':
        return { bg: '#DAC5FF', text: '#7C3AED' }
      default:
        return { bg: '#DAC5FF', text: '#7C3AED' }
    }
  }

  const getActionButton = (customer: Customer) => {
    const buttonStyle = {
      fontSize: '12px',
      fontWeight: 500,
      padding: '6px 12px',
      borderRadius: '4px',
      whiteSpace: 'nowrap' as const
    }
    
    switch (customer.status) {
      case 'Reward Claimed':
        return (
          <button
            onClick={() => handleResetStamps(customer.id)}
            className="text-white transition-colors"
            style={{ ...buttonStyle, backgroundColor: '#2D6530' }}
          >
            Reset Stamps
          </button>
        )
      case 'Reward Unlocked':
        return (
          <button
            onClick={() => handleMarkAsClaim(customer.id)}
            className="text-white transition-colors"
            style={{ ...buttonStyle, backgroundColor: '#F94F33' }}
          >
            Mark as claim
          </button>
        )
      default:
        return (
          <button
            onClick={() => handleAddVisit(customer.id)}
            className="text-gray-700 transition-colors hover:bg-gray-300"
            style={{ ...buttonStyle, backgroundColor: '#EBEBEB' }}
          >
            Add Visit
          </button>
        )
    }
  }

  return (
    <div className="w-full flex flex-col bg-gray-100">
      <div 
        className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6"
      >
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 
              className="font-medium text-gray-900"
              style={{ fontSize: getResponsiveFontSize('44px') }}
            >
              Loyalty & Rewards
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
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <DateFilter />
          </div>
        </div>

        {/* Program Settings and Overview - Side by Side on Desktop */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
          {/* Program Settings Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
              <div className="flex-1">
                <h2 
                  style={{ 
                    fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '20px' : '24px') : '30px', 
                    fontWeight: 600, 
                    color: '#1A1A1A',
                    marginBottom: '8px'
                  }}
                >
                  Program Settings
                </h2>
                <p 
                  style={{ 
                    fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                    fontWeight: 400, 
                    color: '#979797' 
                  }}
                >
                  Define how many visits = 1 stamps and how many stamps unlock the free reward.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                <input
                  type="checkbox"
                  checked={programSettings.isActive}
                  onChange={(e) => setProgramSettings({ ...programSettings, isActive: e.target.checked })}
                  className="sr-only peer"
                />
                <div 
                  className="w-14 h-7 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#F94F33] bg-gray-300"
                ></div>
              </label>
            </div>

            <div className="space-y-4">
              {/* Visit for 1 Stamp Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label 
                    className="block mb-2"
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                      fontWeight: 500, 
                      color: '#1A1A1A' 
                    }}
                  >
                    Visit for 1 Stamp
                  </label>
                  <input
                    type="number"
                    value={programSettings.visitsForOneStamp === 0 ? '' : programSettings.visitsForOneStamp}
                    onChange={(e) => {
                      const raw = e.target.value
                      const parsed = raw === '' ? 0 : parseInt(raw, 10)
                      setProgramSettings({ ...programSettings, visitsForOneStamp: Number.isNaN(parsed) ? 0 : parsed })
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                      fontWeight: 400 
                    }}
                  />
                  <p 
                    className="mt-1"
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '12px' : '14px') : '20px', 
                      fontWeight: 400, 
                      color: '#979797' 
                    }}
                  >
                    Matches text: "On {programSettings.visitsForOneStamp} {programSettings.visitsForOneStamp === 1 ? 'visit' : 'visits'} you will get one stamp"
                  </p>
                </div>
                <div>
                  <label 
                    className="block mb-2"
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                      fontWeight: 500, 
                      color: '#1A1A1A' 
                    }}
                  >
                    Visit for 1 Stamp
                  </label>
                  <input
                    type="number"
                    value={programSettings.stampsForReward === 0 ? '' : programSettings.stampsForReward}
                    onChange={(e) => {
                      const raw = e.target.value
                      const parsed = raw === '' ? 0 : parseInt(raw, 10)
                      setProgramSettings({ ...programSettings, stampsForReward: Number.isNaN(parsed) ? 0 : parsed })
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                      fontWeight: 400 
                    }}
                  />
                  <p 
                    className="mt-1"
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '12px' : '14px') : '20px', 
                      fontWeight: 400, 
                      color: '#979797' 
                    }}
                  >
                    Matches progress bar with {programSettings.stampsForReward} steps in mobile.
                  </p>
                </div>
              </div>

              {/* Reward Name and Description - Side by Side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label 
                    className="block mb-2"
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                      fontWeight: 500, 
                      color: '#1A1A1A' 
                    }}
                  >
                    Reward Name
                  </label>
                  <input
                    type="text"
                    value={programSettings.rewardName}
                    onChange={(e) => setProgramSettings({ ...programSettings, rewardName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                      fontWeight: 400 
                    }}
                  />
                </div>
                <div>
                  <label 
                    className="block mb-2"
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                      fontWeight: 500, 
                      color: '#1A1A1A' 
                    }}
                  >
                    Reward Description
                  </label>
                  <input
                    type="text"
                    value={programSettings.rewardDescription}
                    onChange={(e) => setProgramSettings({ ...programSettings, rewardDescription: e.target.value })}
                    placeholder="Short text under reward unlock"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                      fontWeight: 400 
                    }}
                  />
                </div>
              </div>

              {/* Save Button */}
              <button
                onClick={handleSaveProgramSettings}
                className="px-6 py-3 text-white rounded-lg transition-colors w-full sm:w-auto"
                style={{ 
                  backgroundColor: '#FF5C2B', 
                  fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '18px',
                  fontWeight: 400
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#E03E2A'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#FF5C2B'
                }}
              >
                Save Program Settings
              </button>
            </div>
          </div>

          {/* Loyalty & Reward Overview Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 flex-1">
            <h2 
              style={{ 
                fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '20px' : '24px') : '30px', 
                fontWeight: 600, 
                color: '#1A1A1A',
                marginBottom: '24px'
              }}
            >
              Loyalty & Reward Overview
            </h2>
            image.pngimage.png
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
            {/* Reward Unlocked Card 1 */}
            <div 
              className="rounded-lg p-6 text-white relative overflow-visible"
              style={{
                backgroundColor: '#1E1E1E',
                minHeight: '200px',
                borderRadius: '20px',
                borderLeft: '5px solid #29C5EE'
              }}
            >
              {/* Content Layer */}
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <h3 
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '12px' : '14px') : '16px', 
                      fontWeight: 400, 
                      marginBottom: '16px',
                      color: '#FFFFFF'
                    }}
                  >
                    Customer in Progress
                  </h3>
                  <div style={{ position: 'relative', width: screenWidth >= 1540 ? 40 : 30, height: screenWidth >= 1540 ? 40 : 30 }}>
                    <div style={{
                      position: 'absolute',
                      left: '60%',
                      top: '40%',
                      transform: 'translate(-50%, -50%)',
                      width: screenWidth >= 1540 ? 180 : (screenWidth >= 1025 ? 140 : 120),
                      height: screenWidth >= 1540 ? 180 : (screenWidth >= 1025 ? 140 : 120),
                      borderRadius: '50%',
                      background: '#29C5EE26',
                      filter: screenWidth >= 1540 ? 'blur(77.64px)' : 'blur(60px)',
                      zIndex: 0,
                      pointerEvents: 'none'
                    }} />
                    <div style={{
                      position: 'relative',
                      zIndex: 1,
                      width: screenWidth >= 1540 ? 40 : 30,
                      height: screenWidth >= 1540 ? 40 : 30,
                      borderRadius: '50%',
                      background: '#FFFFFF1A',
                      backdropFilter: 'blur(8px)',
                      boxShadow: '0 0 97.05px rgba(0,0,0,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <img src="/send.png" alt="send" style={{ width: '50%', height: '50%', objectFit: 'contain' }} />
                    </div>
                  </div>
                </div>
              <div 
                style={{ 
                  fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '28px' : '32px') : '40px', 
                  fontWeight: 500, 
                  marginBottom: '16px' 
                }}
              >
                {rewardUnlockedCount}
              </div>
              <button
                className="px-4 py-2 rounded-lg font-medium"
                style={{ 
                  backgroundColor: '#282828',
                  color: '#FFFFFF',
                  fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '12px' : '14px') : '16px',
                  fontWeight: 400
                }}
              >
                Not yet claim
              </button>
            </div>
          </div>

            {/* Reward Unlocked Card 2 */}
            <div 
              className="rounded-lg p-6 text-white relative overflow-visible"
              style={{
                minHeight: '200px',
                backgroundColor: '#1E1E1E',
                borderRadius: '20px',
                borderLeft: '5px solid #CF1A2C'
              }}
            >
              {/* Content Layer */}
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <h3 
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '12px' : '14px') : '16px', 
                      fontWeight: 400, 
                      marginBottom: '16px',
                      color: '#FFFFFF'
                    }}
                  >
                    Reward Unlocked
                  </h3>
                  <div style={{ position: 'relative', width: screenWidth >= 1540 ? 40 : 30, height: screenWidth >= 1540 ? 40 : 30 }}>
                    <div style={{
                      position: 'absolute',
                      left: '60%',
                      top: '40%',
                      transform: 'translate(-50%, -50%)',
                      width: screenWidth >= 1540 ? 96 : 72,
                      height: screenWidth >= 1540 ? 96 : 72,
                      borderRadius: '50%',
                      background: '#CF1A2C26',
                      filter: 'blur(77.64px)',
                      zIndex: 0,
                      pointerEvents: 'none'
                    }} />
                    <div style={{
                      position: 'relative',
                      zIndex: 1,
                      width: screenWidth >= 1540 ? 40 : 30,
                      height: screenWidth >= 1540 ? 40 : 30,
                      borderRadius: '50%',
                      background: '#FFFFFF1A',
                      backdropFilter: 'blur(8px)',
                      boxShadow: '0 0 97.05px rgba(0,0,0,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <img src="/send.png" alt="send" style={{ width: '50%', height: '50%', objectFit: 'contain' }} />
                    </div>
                  </div>
                </div>
                <div 
                  style={{ 
                    fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '28px' : '32px') : '40px', 
                    fontWeight: 500, 
                    marginBottom: '16px' 
                  }}
                >
                  {activeMembersCount}
                </div>
                <button
                  className="px-4 py-2 rounded-lg font-medium"
                  style={{ 
                    backgroundColor: '#282828',
                    color: '#FFFFFF',
                    fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '12px' : '14px') : '16px',
                    fontWeight: 400
                  }}
                >
                  Not yet claim
                </button>
              </div>
            </div>

            {/* Loyalty & Rewards claimed Card */}
            <div 
              className="rounded-lg p-6 text-white sm:col-span-2 lg:col-span-1 xl:col-span-2 relative overflow-visible"
              style={{
                minHeight: '200px',
                backgroundColor: '#1E1E1E',
                borderRadius: '20px',
                borderLeft: '5px solid #29C5EE'
              }}
            >
              {/* Content Layer */}
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <h3 
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                      fontWeight: 400, 
                      marginBottom: '16px' 
                    }}
                  >
                    Loyalty & Rewards claimed
                  </h3>
                  <div style={{ position: 'relative', width: screenWidth >= 1540 ? 64 : 40, height: screenWidth >= 1540 ? 64 : 40 }}>
                    <div style={{
                      position: 'absolute',
                      left: '60%',
                      top: '40%',
                      transform: 'translate(-50%, -50%)',
                      width: screenWidth >= 1540 ? 96 : 72,
                      height: screenWidth >= 1540 ? 96 : 72,
                      borderRadius: '50%',
                      background: '#EAB04D33',
                      filter: 'blur(77.64px)',
                      zIndex: 0,
                      pointerEvents: 'none'
                    }} />
                    <div style={{
                      position: 'relative',
                      zIndex: 1,
                      width: screenWidth >= 1540 ? 64 : 40,
                      height: screenWidth >= 1540 ? 64 : 40,
                      borderRadius: '50%',
                      background: '#FFFFFF1A',
                      backdropFilter: 'blur(8px)',
                      boxShadow: '0 0 97.05px rgba(0,0,0,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <img src="/send.png" alt="send" style={{ width: '50%', height: '50%', objectFit: 'contain' }} />
                    </div>
                  </div>
                </div>
                <div className="flex items-baseline gap-2 mb-4">
                  <div 
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '28px' : '32px') : '44px', 
                      fontWeight: 500 
                    }}
                  >
                    {rewardsClaimedCount}
                  </div>
                  <div 
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '16px' : '18px') : '24px', 
                      fontWeight: 400 
                    }}
                  >
                    /People
                  </div>
                </div>
                <button
                  className="px-4 py-2 rounded-lg font-medium"
                  style={{ 
                    backgroundColor: '#282828',
                    color: '#FFFFFF',
                    fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '12px' : '13px') : '14px',
                    fontWeight: 400,
                    display: 'inline-block'
                  }}
                >
                  Free Shawarma Given
                </button>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customers Section - Full Width */}
      <div className="flex-1 min-h-0 px-3 sm:px-4 md:px-6 pb-3 sm:pb-4 md:pb-6 overflow-x-hidden">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full w-full flex flex-col overflow-x-hidden">
          <div className="p-4 sm:p-6 flex-shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <div>
              <h2 
                style={{ 
                  fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '20px' : '24px') : '30px', 
                  fontWeight: 600, 
                  color: '#1A1A1A',
                  marginBottom: '8px'
                }}
              >
                Customers
              </h2>
              <p 
                style={{ 
                  fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                  fontWeight: 400, 
                  color: '#979797' 
                }}
              >
                View and manage stamps, visits and rewards for each customer.
              </p>
            </div>
            <button
              onClick={() => setShowAddCustomerModal(true)}
              className="px-4 py-2 text-white rounded-lg transition-colors whitespace-nowrap"
              style={{ 
                backgroundColor: '#FF5C2B', 
                fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '18px',
                fontWeight: 400
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#E03E2A'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FF5C2B'
              }}
            >
              Add Customer to program
            </button>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-4 border-b border-gray-200 pb-2">
            {['All', 'Collecting Stamps', 'Reward Unlocked', 'Reward Claimed', 'Delivered'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className="px-4 py-2 rounded-lg transition-colors"
                style={{
                  backgroundColor: selectedTab === tab ? '#F94F33' : '#F7F7F7',
                  color: selectedTab === tab ? '#FFFFFF' : '#1A1A1A',
                  fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '10px' : '11px') : '12px',
                  fontWeight: 500
                }}
              >
                {tab}
              </button>
            ))}
            <div className="flex items-center gap-2 ml-auto">
              {/* Combined Search and Filter Button */}
              {showSearch || showFilter ? (
                <div className="flex items-center gap-[1px] bg-white rounded-lg px-3 py-2 border border-gray-300">
                  {/* Search Icon */}
                  <button
                    onClick={() => {
                      setShowSearch(!showSearch)
                      if (showSearch) {
                        setSearchQuery('')
                      } else {
                        setShowFilter(false)
                      }
                    }}
                    className={`p-1 rounded transition-colors ${
                      showSearch ? 'bg-gray-200' : 'hover:bg-gray-200'
                    }`}
                  >
                    <Search className="w-4 h-4 text-gray-600" />
                  </button>
                  
                  {/* Search Input */}
                  {showSearch && (
                    <>
                      <input
                        type="text"
                        placeholder="Search customers..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-transparent border-none outline-none text-sm flex-1 min-w-[150px]"
                        autoFocus
                        style={{ fontSize: screenWidth <= 480 ? '12px' : '14px' }}
                      />
                      <button
                        onClick={() => {
                          setShowSearch(false)
                          setSearchQuery('')
                        }}
                        className="p-1 hover:bg-gray-200 rounded"
                      >
                        <X className="w-4 h-4 text-gray-600" />
                      </button>
                    </>
                  )}
                  
                  {/* Filter Icon */}
                  <button
                    onClick={() => {
                      setShowFilter(!showFilter)
                      if (showFilter) {
                        setFilterStatus('')
                      } else {
                        setShowSearch(false)
                      }
                    }}
                    className={`p-1 rounded transition-colors ${
                      showFilter ? 'bg-gray-200' : 'hover:bg-gray-200'
                    }`}
                  >
                    <svg className="w-4 h-4 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <line x1="7" y1="18" x2="17" y2="18" />
                    </svg>
                  </button>
                  
                  {/* Filter Dropdown */}
                  {showFilter && (
                    <>
                      <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="bg-transparent border-none outline-none"
                        style={{ fontSize: screenWidth <= 480 ? '11px' : '12px' }}
                      >
                        <option value="">All Status</option>
                        <option value="Collecting Stamps">Collecting Stamps</option>
                        <option value="Reward Unlocked">Reward Unlocked</option>
                        <option value="Reward Claimed">Reward Claimed</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setShowSearch(true)}
                  className="flex items-center gap-[1px] bg-white rounded-lg px-3 py-2 border border-gray-300 hover:bg-gray-50 transition-colors"
                >
                  <Search className="w-4 h-4 text-gray-600" />
                  <svg className="w-4 h-4 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <line x1="7" y1="18" x2="17" y2="18" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          </div>

          {/* Customers Table */}
          <div className="overflow-x-auto overflow-y-auto flex-1 min-h-0 custom-scrollbar">
            {filteredCustomers.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center h-full py-12">
                <img
                  src="/loyal customers.png"
                  alt="No loyal customers"
                  className="w-[120px] h-[120px] sm:w-[197px] sm:h-[196px] object-contain mb-6"
                />
                <h3
                  className="text-[20px] sm:text-[30px] font-medium mb-2"
                  style={{ fontFamily: 'Gabarito, sans-serif', color: '#1A1A1A', fontWeight: 500 }}
                >
                  No Loyal Customers
                </h3>
                <p
                  className="text-[16px] sm:text-[20px] font-normal max-w-md mx-auto"
                  style={{ fontFamily: 'Gabarito, sans-serif', color: '#979797', fontWeight: 400 }}
                >
                  No loyal customers yet. Repeat customers will appear here as your restaurant grows.
                </p>
              </div>
            ) : (
            <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left py-3 px-2 sm:px-3 md:px-4 font-medium text-gray-900" style={{ fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                        Customer Name
                      </th>
                      <th className="text-left py-3 px-2 sm:px-3 md:px-4 font-medium text-gray-900" style={{ fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                        Phone Number
                      </th>
                      <th className="text-left py-3 px-2 sm:px-3 md:px-4 font-medium text-gray-900" style={{ fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                        Branch
                      </th>
                      <th className="text-left py-3 px-2 sm:px-3 md:px-4 font-medium text-gray-900" style={{ fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                        Visits
                      </th>
                      <th className="text-left py-3 px-2 sm:px-3 md:px-4 font-medium text-gray-900" style={{ fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                        Stamp
                      </th>
                      <th className="text-left py-3 px-2 sm:px-3 md:px-4 font-medium text-gray-900" style={{ fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                        Progress
                      </th>
                      <th className="text-left py-3 px-2 sm:px-3 md:px-4 font-medium text-gray-900" style={{ fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                        Status
                      </th>
                      <th className="text-left py-3 px-2 sm:px-3 md:px-4 font-medium text-gray-900" style={{ fontSize: '12px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                      {filteredCustomers.map((customer) => (
                        <tr key={customer.id} className="hover:bg-gray-50">
                          <td className="py-3 px-2 sm:px-3 md:px-4 whitespace-nowrap">
                            <div className="flex items-center gap-2 sm:gap-3">
                              {/* Profile Picture Box */}
                              <div 
                                className="flex-shrink-0 rounded-lg overflow-hidden bg-gray-200 flex items-center justify-center"
                                style={{ 
                                  width: screenWidth <= 480 ? '32px' : screenWidth <= 768 ? '36px' : '40px', 
                                  height: screenWidth <= 480 ? '32px' : screenWidth <= 768 ? '36px' : '40px' 
                                }}
                              >
                                {customer.profilePic && customer.profilePic.trim() !== '' ? (
                                  <img 
                                    src={customer.profilePic} 
                                    alt={customer.name}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none'
                                      e.currentTarget.nextElementSibling?.classList.remove('hidden')
                                    }}
                                  />
                                ) : null}
                                <div className={`w-full h-full flex items-center justify-center ${customer.profilePic && customer.profilePic.trim() !== '' ? 'hidden' : ''}`}>
                                  <span 
                                    className="text-gray-500 font-medium"
                                    style={{ 
                                      fontSize: screenWidth <= 480 ? '14px' : '16px' 
                                    }}
                                  >
                                    {customer.name.charAt(0).toUpperCase()}
                                  </span>
                                </div>
                              </div>
                              <span 
                                style={{ 
                                  fontSize: '12px', 
                                  fontWeight: 500, 
                                  color: '#1A1A1A',
                                  whiteSpace: 'nowrap'
                                }}
                              >
                                {customer.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-2 sm:px-3 md:px-4 whitespace-nowrap" style={{ fontSize: '12px', fontWeight: 500, color: '#1A1A1A' }}>
                            {customer.phoneNumber}
                          </td>
                          <td className="py-3 px-2 sm:px-3 md:px-4 whitespace-nowrap" style={{ fontSize: '12px', fontWeight: 500, color: '#1A1A1A' }}>
                            {customer.branch}
                          </td>
                          <td className="py-3 px-2 sm:px-3 md:px-4 whitespace-nowrap text-center" style={{ fontSize: '12px', fontWeight: 500, color: '#1A1A1A' }}>
                            {customer.visits}
                          </td>
                          <td className="py-3 px-2 sm:px-3 md:px-4 whitespace-nowrap">
                            <span
                              className="px-2 sm:px-3 py-1 inline-block"
                              style={{
                                backgroundColor: '#FFFFFF',
                                color: '#F94F33',
                                border: '1px solid #F94F33',
                                borderRadius: '4px',
                                fontSize: '12px',
                                fontWeight: 500,
                                whiteSpace: 'nowrap'
                              }}
                            >
                              {customer.stamps}/{customer.maxStamps} stamps
                            </span>
                          </td>
                          <td className="py-3 px-2 sm:px-3 md:px-4 whitespace-nowrap">
                            <div className="w-20 sm:w-24 md:w-28 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                key={`progress-${customer.id}-${customer.stamps}`}
                                className="h-full rounded-full"
                                style={{
                                  width: `${(customer.stamps / customer.maxStamps) * 100}%`,
                                  backgroundColor: '#F94F33',
                                  animation: 'slideInLeft 1s ease-out',
                                  transformOrigin: 'left center'
                                }}
                              />
                            </div>
                          </td>
                          <td className="py-3 px-2 sm:px-3 md:px-4 whitespace-nowrap">
                            <span
                              className="px-2 sm:px-3 py-1 inline-block"
                              style={{
                                backgroundColor: getStatusColor(customer.status).bg,
                                color: getStatusColor(customer.status).text,
                                borderRadius: '4px',
                                fontSize: '12px',
                                fontWeight: 500,
                                whiteSpace: 'nowrap'
                              }}
                            >
                              {customer.status}
                            </span>
                          </td>
                          <td className="py-3 px-2 sm:px-3 md:px-4 whitespace-nowrap">
                            <div className="flex justify-start">
                              {getActionButton(customer)}
                            </div>
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
            )}
          </div>
        </div>
      </div>

      {/* Add Customer Modal */}
      {showAddCustomerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div 
            className="bg-white rounded-lg shadow-xl overflow-y-auto"
            style={{
              width: screenWidth >= 1540 ? '1200px' : 
                     screenWidth >= 1025 ? `${(screenWidth - 40) * 0.8}px` :
                     screenWidth >= 768 ? '90%' : 
                     screenWidth >= 480 ? '95%' : '98%',
              height: screenWidth >= 1540 ? '597.73px' :
                      screenWidth >= 1025 ? `${(597.73 / 1200) * ((screenWidth - 40) * 0.8)}px` :
                      screenWidth >= 768 ? 'auto' : 'auto',
              maxHeight: screenWidth >= 1540 ? '597.73px' : '90vh',
              maxWidth: screenWidth >= 1540 ? '1200px' : '100%'
            }}
          >
            <div className="p-6 sm:p-8">
              {/* Modal Header */}
              <div className="flex items-start justify-between mb-6 sm:mb-8">
                <div className="flex-1">
                  <h2 
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '24px' : '28px') : '34px', 
                      fontWeight: 700, 
                      color: '#1A1A1A',
                      marginBottom: '8px'
                    }}
                  >
                    Add customer to program
                  </h2>
                  <p 
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '16px' : '20px') : '24px', 
                      fontWeight: 400, 
                      color: '#7D7D7D' 
                    }}
                  >
                    You can update all the detail related to loyalty reward.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowAddCustomerModal(false)
                    setNewCustomer({ name: '', phoneNumber: '', branch: '', visits: 0, profilePic: '' })
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0 ml-4"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>

              {/* Form Fields - 2 per row */}
              <div className="space-y-4 sm:space-y-6">
                {/* Row 1: Customer Name and Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label 
                      className="block mb-2"
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '20px' : '24px') : '32px', 
                        fontWeight: 500, 
                        color: '#1A1A1A' 
                      }}
                    >
                      Customer name
                    </label>
                    <input
                      type="text"
                      value={newCustomer.name}
                      onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                      placeholder="Enter name"
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                        fontWeight: 400,
                        color: '#1A1A1A'
                      }}
                      required
                    />
                    <style>{`
                      input::placeholder {
                        color: #979797 !important;
                        font-weight: 400;
                      }
                    `}</style>
                  </div>

                  <div>
                    <label 
                      className="block mb-2"
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '20px' : '24px') : '32px', 
                        fontWeight: 500, 
                        color: '#1A1A1A' 
                      }}
                    >
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={newCustomer.phoneNumber}
                      onChange={(e) => setNewCustomer({ ...newCustomer, phoneNumber: e.target.value })}
                      placeholder="Enter Phone number"
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                        fontWeight: 400,
                        color: '#1A1A1A'
                      }}
                      required
                    />
                  </div>
                </div>

                {/* Row 2: Branch and Visits */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label 
                      className="block mb-2"
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '20px' : '24px') : '32px', 
                        fontWeight: 500, 
                        color: '#1A1A1A' 
                      }}
                    >
                      Branch
                    </label>
                    <div className="relative">
                      <select
                        value={newCustomer.branch}
                        onChange={(e) => setNewCustomer({ ...newCustomer, branch: e.target.value })}
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none bg-white pr-10"
                        style={{ 
                          fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                          fontWeight: 400,
                          color: newCustomer.branch ? '#1A1A1A' : '#979797'
                        }}
                        required
                      >
                        <option value="" disabled>Select Branch</option>
                        <option value="PIA Road">PIA Road</option>
                        <option value="Lake City">Lake City</option>
                        <option value="DHA Phase 4">DHA Phase 4</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label 
                      className="block mb-2"
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '20px' : '24px') : '32px', 
                        fontWeight: 500, 
                        color: '#1A1A1A' 
                      }}
                    >
                      Visits
                    </label>
                    <input
                      type="number"
                      value={newCustomer.visits}
                      onChange={(e) => setNewCustomer({ ...newCustomer, visits: parseInt(e.target.value) || 0 })}
                      placeholder="Number of visits"
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                        fontWeight: 400,
                        color: '#1A1A1A'
                      }}
                      min="0"
                    />
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 sm:gap-4 mt-6 sm:mt-8">
                <button
                  onClick={() => {
                    setShowAddCustomerModal(false)
                    setNewCustomer({ name: '', phoneNumber: '', branch: '', visits: 0, profilePic: '' })
                  }}
                  className="px-4 sm:px-6 py-2 sm:py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  style={{ 
                    fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '18px', 
                    fontWeight: 400 
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddCustomer}
                  className="px-4 sm:px-6 py-2 sm:py-3 text-white rounded-lg transition-colors"
                  style={{ 
                    backgroundColor: '#F94F33', 
                    fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '18px', 
                    fontWeight: 500 
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#E03E2A'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#F94F33'
                  }}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

