import { useState, useEffect, useRef } from 'react'
import { Camera, ChevronDown, ShoppingBag, Users, ShieldAlert } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBell as faRegularBell } from '@fortawesome/free-regular-svg-icons'
import { faTrash, faPen } from '@fortawesome/free-solid-svg-icons'

interface StoreIdentity {
  restaurantName: string
  phone: string
  contactEmail: string
  address: string
  autoAcceptOrders: boolean
}

interface Branch {
  id: string
  name: string
  address: string
}

interface PasswordSettings {
  newPassword: string
  confirmPassword: string
  smsVerification: boolean
  emailVerification: boolean
}

interface OrderSettings {
  deliveryType: string
  deliveryFee: string
  cancellationWindow: string
  autoAcceptOrders: boolean
}

interface NotificationSettings {
  autoAcceptOrders: boolean
  newOrder: boolean
  orderCancelled: boolean
  orderCompleted: boolean
  newReview: boolean
  lowRating: boolean
  passwordChanged: boolean
  suspiciousActivity: boolean
}

type SettingsSection = 'Admin Profile' | 'Brand Settings' | 'Password Security' | 'Orders Settings' | 'Payments' | 'Notifications'

export default function Settings() {
  const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024)
  const [activeSection, setActiveSection] = useState<SettingsSection>('Admin Profile')
  const [storeIdentity, setStoreIdentity] = useState<StoreIdentity>({
    restaurantName: 'Shawarma Stop',
    phone: 'Shawarma Stop',
    contactEmail: 'Shawarma Stop',
    address: 'Shawarma Stop',
    autoAcceptOrders: true
  })
  const [branches, setBranches] = useState<Branch[]>([
    { id: '1', name: 'PIA Road', address: '148 - E Block' },
    { id: '2', name: 'DHA Phase 4', address: '148 - E Block' }
  ])
  const [newBranchName, setNewBranchName] = useState('')
  const [passwordSettings, setPasswordSettings] = useState<PasswordSettings>({
    newPassword: '',
    confirmPassword: '',
    smsVerification: true,
    emailVerification: true
  })
  const [orderSettings, setOrderSettings] = useState<OrderSettings>({
    deliveryType: '',
    deliveryFee: '',
    cancellationWindow: '',
    autoAcceptOrders: true
  })
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    autoAcceptOrders: true,
    newOrder: true,
    orderCancelled: true,
    orderCompleted: true,
    newReview: true,
    lowRating: false,
    passwordChanged: true,
    suspiciousActivity: true,
  })
  const [profileImage, setProfileImage] = useState<string | null>(null)
  const profileImageInputRef = useRef<HTMLInputElement>(null)
  const [paymentTab, setPaymentTab] = useState<'accounts' | 'summary'>('accounts')
  const [editingBranch, setEditingBranch] = useState<string | null>(null)
  const [editBranchName, setEditBranchName] = useState('')
  const [editBranchAddress, setEditBranchAddress] = useState('')
  const [showAddBankModal, setShowAddBankModal] = useState(false)
  const [showLinkWalletModal, setShowLinkWalletModal] = useState(false)
  const [addedPayments, setAddedPayments] = useState<Array<{ id: string; type: 'bank' | 'wallet'; title: string; subtitle?: string; icon: string; isDefault?: boolean }>>([])
  const [bankHolderName, setBankHolderName] = useState('')
  const [bankAccountNumber, setBankAccountNumber] = useState('')
  const [bankProvider, setBankProvider] = useState('')
  const [bankSetDefault, setBankSetDefault] = useState(false)
  const [walletHolderName, setWalletHolderName] = useState('')
  const [walletNumber, setWalletNumber] = useState('')
  const [walletProvider, setWalletProvider] = useState('')
  const [walletSetDefault, setWalletSetDefault] = useState(false)

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const getResponsiveFontSize = (desktopSize: string) => {
    const size = parseFloat(desktopSize)
    if (screenWidth <= 480) return `${size * 0.6}px`
    if (screenWidth <= 1025) return `${size * 0.7}px`
    return desktopSize
  }

  const handleAddBranch = () => {
    if (newBranchName.trim()) {
      const newBranch: Branch = {
        id: Date.now().toString(),
        name: newBranchName,
        address: '148 - E Block'
      }
      setBranches([...branches, newBranch])
      setNewBranchName('')
      alert('Branch added successfully!')
    }
  }

  const handleEditBranch = (branchId: string) => {
    const branch = branches.find(b => b.id === branchId)
    if (branch) {
      setEditingBranch(branchId)
      setEditBranchName(branch.name)
      setEditBranchAddress(branch.address)
    }
  }

  const handleSaveBranch = () => {
    if (editingBranch && editBranchName.trim()) {
      setBranches(branches.map(b => 
        b.id === editingBranch 
          ? { ...b, name: editBranchName, address: editBranchAddress }
          : b
      ))
      setEditingBranch(null)
      setEditBranchName('')
      setEditBranchAddress('')
      alert('Branch updated successfully!')
    }
  }

  const handleUpdatePassword = () => {
    if (passwordSettings.newPassword !== passwordSettings.confirmPassword) {
      alert('Passwords do not match!')
      return
    }
    if (passwordSettings.newPassword.length < 6) {
      alert('Password must be at least 6 characters!')
      return
    }
    alert('Password updated successfully!')
    setPasswordSettings({ ...passwordSettings, newPassword: '', confirmPassword: '' })
  }

  const settingsSections: SettingsSection[] = [
    'Admin Profile',
    'Brand Settings',
    'Password Security',
    'Orders Settings',
    'Payments',
    'Notifications'
  ]

  const handleProfileImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => setProfileImage(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="w-full flex flex-col bg-gray-100">
      <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 
              className="font-medium text-gray-900"
              style={{ fontSize: getResponsiveFontSize('44px') }}
            >
              Settings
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

        {/* Main Content - Sidebar and Content Area */}
        <div className="flex flex-col lg:flex-row">
          {/* Left Sidebar Navigation */}
          <div className="w-full lg:w-64 bg-white rounded-l-lg shadow-sm border border-gray-200 border-r-0 p-4 sm:p-6 flex-shrink-0">
            <h2 
              style={{ 
                fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '18px' : '20px') : '24px', 
                fontWeight: 700, 
                color: '#1A1A1A',
                marginBottom: '16px'
              }}
            >
              Admin Profile
            </h2>
            <nav className="space-y-1">
              {settingsSections.map((section) => {
                const isActive = activeSection === section
                return (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                    className="w-full text-left px-4 py-3 rounded-lg transition-colors"
                    style={
                      isActive
                        ? { backgroundColor: '#F94F33', color: '#FFFFFF' }
                        : { backgroundColor: '#F4F4F4', color: '#1A1A1A' }
                    }
                >
                  <span 
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '16px',
                      fontWeight: 400,
                        color: isActive ? '#FFFFFF' : '#1A1A1A'
                    }}
                  >
                    {section}
                  </span>
                </button>
                )
              })}
            </nav>
          </div>

          {/* Vertical Line */}
          <div className="hidden lg:block w-px bg-gray-200 flex-shrink-0"></div>

          {/* Main Content Area */}
          <div className="flex-1 bg-white rounded-r-lg shadow-sm border border-gray-200 border-l-0 p-4 sm:p-6 settings-pane">
            {/* Store Identity Section */}
            {activeSection === 'Admin Profile' && (
              <div className="admin-profile">
                <h2 
                  style={{ 
                    fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '20px' : '22px') : '28px', 
                    fontWeight: 700, 
                    color: '#231F20',
                    marginBottom: '24px'
                  }}
                >
                  Admin Profile
                </h2>
                <div className="flex flex-wrap items-center gap-6 sm:gap-8 mb-6">
                  <div
                    style={{
                      width: '132px',
                      height: '132px',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      backgroundColor: '#E5E7EB',
                    }}
                  >
                    <img
                      src={profileImage || 'https://i.pravatar.cc/200'}
                      alt="Profile"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => profileImageInputRef.current?.click()}
                      className="flex items-center gap-3 rounded-lg"
                      style={{
                        backgroundColor: '#EBEBEB',
                        padding: '12px 18px',
                        fontFamily: 'Gabarito, sans-serif',
                        fontWeight: 400,
                        fontSize: '18px',
                        color: '#1A1A1A',
                      }}
                    >
                      <Camera className="w-5 h-5" color="#1A1A1A" />
                      Browse Photo
                    </button>
                    <input
                      ref={profileImageInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleProfileImageChange}
                      className="hidden"
                    />
                    <span
                      style={{
                        fontFamily: 'Gabarito, sans-serif',
                        fontWeight: 400,
                        fontSize: '14px',
                        color: '#9CA3AF',
                      }}
                    >
                      Click to add profile picture
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label 
                      className="block mb-2"
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                        fontWeight: 500, 
                        color: '#1A1A1A' 
                      }}
                    >
                      Restaurant Name
                    </label>
                    <input
                      type="text"
                      value={storeIdentity.restaurantName}
                      onChange={(e) => setStoreIdentity({ ...storeIdentity, restaurantName: e.target.value })}
                      placeholder="Enter restaurant name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                        fontWeight: 400,
                        color: '#1A1A1A'
                      }}
                    />
                    <style>{`
                      .admin-profile input::placeholder {
                        color: rgb(209 213 219);
                        font-weight: 400;
                      }
                    `}</style>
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
                      Phone
                    </label>
                    <input
                      type="text"
                      value={storeIdentity.phone}
                      onChange={(e) => setStoreIdentity({ ...storeIdentity, phone: e.target.value })}
                      placeholder="Enter phone number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                        fontWeight: 400,
                        color: '#1A1A1A'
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
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={storeIdentity.contactEmail}
                      onChange={(e) => setStoreIdentity({ ...storeIdentity, contactEmail: e.target.value })}
                      placeholder="Enter email address"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                        fontWeight: 400,
                        color: '#1A1A1A'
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
                      Address
                    </label>
                    <input
                      type="text"
                      value={storeIdentity.address}
                      onChange={(e) => setStoreIdentity({ ...storeIdentity, address: e.target.value })}
                      placeholder="Enter address"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                        fontWeight: 400,
                        color: '#1A1A1A'
                      }}
                    />
                  </div>
                </div>
                <div className="mt-6 sm:mt-8">
                  <h3 
                    style={{ 
                      fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '18px' : '20px') : '24px', 
                      fontWeight: 600, 
                      color: '#1A1A1A',
                      marginBottom: '12px'
                    }}
                  >
                    Auto-accept Orders
                  </h3>
                  <div className="flex items-center justify-between">
                    <p 
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                        fontWeight: 400, 
                        color: '#979797' 
                      }}
                    >
                      New orders will be accepted automatically
                    </p>
                    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                      <input
                        type="checkbox"
                        checked={storeIdentity.autoAcceptOrders}
                        onChange={(e) => setStoreIdentity({ ...storeIdentity, autoAcceptOrders: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div 
                        className="w-14 h-7 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#F94F33] bg-gray-300"
                      ></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Brand Settings Section */}
            {activeSection === 'Brand Settings' && (
              <div>
                <h2 
                  style={{ 
                    fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '20px' : '24px') : '30px', 
                    fontWeight: 600, 
                    color: '#1A1A1A',
                    marginBottom: '24px'
                  }}
                >
                  Store Identity
                </h2>
                <div className="space-y-4 sm:space-y-6">
                  <div>
                    <h3 
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '18px' : '20px') : '24px', 
                        fontWeight: 600, 
                        color: '#1A1A1A',
                        marginBottom: '16px'
                      }}
                    >
                      Existing Branches
                    </h3>
                    <div className="space-y-3">
                      {branches.map((branch) => (
                        <div 
                          key={branch.id}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 p-3 rounded-lg"
                        >
                          <div className="flex-1">
                            <h4 
                              style={{ 
                                fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '16px' : '18px') : '20px', 
                                fontWeight: 600, 
                                color: '#1A1A1A',
                                marginBottom: '2px'
                              }}
                            >
                              {editingBranch === branch.id ? (
                                <input
                                  type="text"
                                  value={editBranchName}
                                  onChange={(e) => setEditBranchName(e.target.value)}
                                  className="w-full px-2 py-1 border border-gray-300 rounded"
                                  style={{ fontSize: screenWidth <= 1025 ? '16px' : '18px' }}
                                />
                              ) : (
                                branch.name
                              )}
                            </h4>
                            <p 
                              style={{ 
                                fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '12px' : '14px') : '16px', 
                                fontWeight: 400, 
                                color: '#979797' 
                              }}
                            >
                              {editingBranch === branch.id ? (
                                <input
                                  type="text"
                                  value={editBranchAddress}
                                  onChange={(e) => setEditBranchAddress(e.target.value)}
                                  className="w-full px-2 py-1 border border-gray-300 rounded mt-2"
                                  style={{ fontSize: screenWidth <= 1025 ? '14px' : '16px' }}
                                />
                              ) : (
                                branch.address
                              )}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            {editingBranch === branch.id ? (
                              <>
                                <button
                                  onClick={handleSaveBranch}
                                  className="px-4 py-2 text-white rounded-lg"
                                  style={{ 
                                    backgroundColor: '#F94F33', 
                                    fontSize: screenWidth <= 1025 ? '14px' : '16px',
                                    fontWeight: 500
                                  }}
                                >
                                  Save
                                </button>
                                <button
                                  onClick={() => {
                                    setEditingBranch(null)
                                    setEditBranchName('')
                                    setEditBranchAddress('')
                                  }}
                                  className="px-4 py-2 border border-gray-300 rounded-lg"
                                  style={{ 
                                    fontSize: screenWidth <= 1025 ? '14px' : '16px',
                                    fontWeight: 500
                                  }}
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <button
                                onClick={() => handleEditBranch(branch.id)}
                                className="px-6 py-2 border border-[#F94F33] text-[#F94F33] rounded-lg hover:bg-[#F94F33] hover:text-white transition-colors"
                                style={{ 
                                  fontSize: screenWidth <= 1025 ? '14px' : '16px',
                                  fontWeight: 500,
                                  minWidth: '80px'
                                }}
                              >
                                Edit
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '18px' : '20px') : '24px', 
                        fontWeight: 600, 
                        color: '#1A1A1A',
                        marginBottom: '16px'
                      }}
                    >
                      Add New Branch
                    </h3>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <input
                        type="text"
                        value={newBranchName}
                        onChange={(e) => setNewBranchName(e.target.value)}
                        placeholder="Branch name"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                        style={{ 
                          fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                          fontWeight: 400 
                        }}
                      />
                      <button
                        onClick={handleAddBranch}
                        className="px-6 py-2 text-white rounded-lg transition-colors whitespace-nowrap"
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
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Password Section */}
            {activeSection === 'Password Security' && (
              <div>
                <h2 
                  style={{ 
                    fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '20px' : '24px') : '30px', 
                    fontWeight: 600, 
                    color: '#1A1A1A',
                    marginBottom: '24px'
                  }}
                >
                  Password and Security
                </h2>
                <div className="space-y-6 sm:space-y-8">
                  <div style={{ backgroundColor: '#F9F9F9', padding: '20px', borderRadius: '8px' }}>
                    <h3 
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '18px' : '20px') : '24px', 
                        fontWeight: 600, 
                        color: '#1A1A1A',
                        marginBottom: '16px'
                      }}
                    >
                      Update Password
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <label 
                          className="block mb-2"
                          style={{ 
                            fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                            fontWeight: 500, 
                            color: '#1A1A1A' 
                          }}
                        >
                          New Password
                        </label>
                        <input
                          type="password"
                          value={passwordSettings.newPassword}
                          onChange={(e) => setPasswordSettings({ ...passwordSettings, newPassword: e.target.value })}
                          placeholder="Branch name"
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
                          Confirm Password
                        </label>
                        <input
                          type="password"
                          value={passwordSettings.confirmPassword}
                          onChange={(e) => setPasswordSettings({ ...passwordSettings, confirmPassword: e.target.value })}
                          placeholder="Branch name"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                          style={{ 
                            fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                            fontWeight: 400 
                          }}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 sm:gap-4 mt-4">
                      <button
                        onClick={handleUpdatePassword}
                        className="px-6 py-2 text-white rounded-lg transition-colors"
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
                        Update
                      </button>
                      <button
                        onClick={() => setPasswordSettings({ ...passwordSettings, newPassword: '', confirmPassword: '' })}
                        className="px-6 py-2 border border-[#F94F33] text-[#F94F33] rounded-lg hover:bg-[#F94F33] hover:text-white transition-colors"
                        style={{ 
                          fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '18px',
                          fontWeight: 500
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                  <div style={{ backgroundColor: '#F9F9F9', padding: '20px', borderRadius: '8px' }}>
                    <h3 
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '18px' : '20px') : '24px', 
                        fontWeight: 600, 
                        color: '#1A1A1A',
                        marginBottom: '16px'
                      }}
                    >
                      Two-step verification
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-lg">
                        <div>
                          <h4 
                            style={{ 
                              fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '16px' : '18px') : '20px', 
                              fontWeight: 600, 
                              color: '#1A1A1A',
                              marginBottom: '4px'
                            }}
                          >
                            SMS text notification
                          </h4>
                          <p 
                            style={{ 
                              fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '12px' : '14px') : '16px', 
                              fontWeight: 400, 
                              color: '#979797' 
                            }}
                          >
                            Verify one-time code with your mobile number
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                          <input
                            type="checkbox"
                            checked={passwordSettings.smsVerification}
                            onChange={(e) => setPasswordSettings({ ...passwordSettings, smsVerification: e.target.checked })}
                            className="sr-only peer"
                          />
                          <div 
                            className="w-14 h-7 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#F94F33] bg-gray-300"
                          ></div>
                        </label>
                      </div>
                      <div className="flex items-center justify-between p-4 rounded-lg">
                        <div>
                          <h4 
                            style={{ 
                              fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '16px' : '18px') : '20px', 
                              fontWeight: 600, 
                              color: '#1A1A1A',
                              marginBottom: '4px'
                            }}
                          >
                            Email notification
                          </h4>
                          <p 
                            style={{ 
                              fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '12px' : '14px') : '16px', 
                              fontWeight: 400, 
                              color: '#979797' 
                            }}
                          >
                            Verify through email to continue it's you.
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                          <input
                            type="checkbox"
                            checked={passwordSettings.emailVerification}
                            onChange={(e) => setPasswordSettings({ ...passwordSettings, emailVerification: e.target.checked })}
                            className="sr-only peer"
                          />
                          <div 
                            className="w-14 h-7 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#F94F33] bg-gray-300"
                          ></div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Orders Section */}
            {activeSection === 'Orders Settings' && (
              <div>
                <h2 
                  style={{ 
                    fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '20px' : '22px') : '28px', 
                    fontWeight: 700, 
                    color: '#231F20',
                    marginBottom: '24px'
                  }}
                >
                  Order Settings
                </h2>
                <div className="space-y-6 sm:space-y-8">
                  <div style={{ backgroundColor: '#F9F9F9', padding: '20px', borderRadius: '8px' }}>
                    <h3 
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '18px' : '20px') : '24px', 
                        fontWeight: 600, 
                        color: '#1A1A1A',
                        marginBottom: '16px'
                      }}
                    >
                      Delivery Detail
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <label 
                          className="block mb-2"
                          style={{ 
                            fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                            fontWeight: 500, 
                            color: '#1A1A1A' 
                          }}
                        >
                          Delivery Type
                        </label>
                        <div className="relative">
                          <select
                            value={orderSettings.deliveryType}
                            onChange={(e) => setOrderSettings({ ...orderSettings, deliveryType: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none bg-white pr-10"
                            style={{ 
                              fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                              fontWeight: 400,
                              color: orderSettings.deliveryType ? '#1A1A1A' : '#979797'
                            }}
                          >
                            <option value="" disabled>Branch name</option>
                            <option value="Standard">Standard Delivery</option>
                            <option value="Express">Express Delivery</option>
                            <option value="Scheduled">Scheduled Delivery</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                            <ChevronDown className="w-5 h-5 text-gray-400" />
                          </div>
                        </div>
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
                          Delivery Fee
                        </label>
                        <input
                          type="text"
                          value={orderSettings.deliveryFee}
                          onChange={(e) => setOrderSettings({ ...orderSettings, deliveryFee: e.target.value })}
                          placeholder="Delivery fee charges"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                          style={{ 
                            fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                            fontWeight: 400,
                            color: '#1A1A1A'
                          }}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label 
                          className="block mb-2"
                          style={{ 
                            fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                            fontWeight: 500, 
                            color: '#1A1A1A' 
                          }}
                        >
                          Cancellation window (mins)
                        </label>
                        <input
                          type="text"
                          value={orderSettings.cancellationWindow}
                          onChange={(e) => setOrderSettings({ ...orderSettings, cancellationWindow: e.target.value })}
                          placeholder="Enter time here"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                          style={{ 
                            fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                            fontWeight: 400,
                            color: '#1A1A1A'
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 
                      style={{ 
                        fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '18px' : '20px') : '24px', 
                        fontWeight: 600, 
                        color: '#1A1A1A',
                        marginBottom: '12px'
                      }}
                    >
                      Auto-accept Orders
                    </h3>
                    <div className="flex items-center justify-between">
                      <p 
                        style={{ 
                          fontSize: screenWidth <= 1025 ? (screenWidth <= 480 ? '14px' : '16px') : '20px', 
                          fontWeight: 400, 
                          color: '#979797' 
                        }}
                      >
                        New orders will be accepted automatically
                      </p>
                      <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                        <input
                          type="checkbox"
                          checked={orderSettings.autoAcceptOrders}
                          onChange={(e) => setOrderSettings({ ...orderSettings, autoAcceptOrders: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div 
                          className="w-14 h-7 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#F94F33] bg-gray-300"
                        ></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Payments Section */}
            {activeSection === 'Payments' && (
              <div>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h2 
                  style={{ 
                        fontFamily: 'Gabarito, sans-serif',
                        fontSize: '28px',
                    fontWeight: 600, 
                    color: '#1A1A1A',
                  }}
                >
                  Payment Settings
                </h2>
                <p 
                  style={{ 
                        fontFamily: 'Gabarito, sans-serif',
                        fontSize: '20px',
                    fontWeight: 400, 
                        color: '#979797',
                        marginTop: '4px',
                      }}
                    >
                      Configure where customer payment will received.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-end gap-3">
                  {[
                    { key: 'accounts', label: 'Payments Accounts' },
                    { key: 'summary', label: 'Payments Summary' }
                  ].map(tab => {
                    const isActive = paymentTab === tab.key
                    return (
                      <button
                        key={tab.key}
                        onClick={() => setPaymentTab(tab.key as 'accounts' | 'summary')}
                        className="px-4 py-2 rounded-lg transition-colors"
                        style={{
                          backgroundColor: isActive ? '#1A1A1A' : '#F4F4F4',
                          color: isActive ? '#FFFFFF' : '#1A1A1A',
                          fontFamily: 'Gabarito, sans-serif',
                          fontWeight: 600,
                          fontSize: '16px',
                        }}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
                  <div
                    style={{
                      backgroundColor: '#F4F4F4',
                      borderRadius: '10px',
                      padding: '20px',
                    }}
                  >
                    <div className="flex flex-col items-start gap-3 mb-4">
                      <img 
                        src="/Vector 1.png" 
                        alt="Bank icon" 
                        style={{ 
                          width: screenWidth >= 1540 ? 32 : (screenWidth >= 1025 ? 28 : 24), 
                          height: screenWidth >= 1540 ? 32 : (screenWidth >= 1025 ? 28 : 24) 
                        }} 
                      />
                      <div>
                        <h3 style={{ fontFamily: 'Gabarito, sans-serif', fontSize: '24px', fontWeight: 600, color: '#1A1A1A' }}>Bank Account</h3>
                        <p style={{ fontFamily: 'Gabarito, sans-serif', fontSize: '20px', fontWeight: 400, color: '#979797' }}>
                          Receive payment directly to your bank
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowAddBankModal(true)}
                      className="w-full border border-gray-300 rounded-lg py-3 text-center"
                      style={{ 
                        fontFamily: 'Gabarito, sans-serif',
                        fontSize: '20px',
                        fontWeight: 400, 
                        color: '#1A1A1A' 
                      }}
                    >
                      Add Bank
                    </button>
                  </div>

                  <div
                    style={{
                      backgroundColor: '#F4F4F4',
                      borderRadius: '10px',
                      padding: '20px',
                    }}
                  >
                    <div className="flex flex-col items-start gap-3 mb-4">
                      <img 
                        src="/Vector 2.png" 
                        alt="Wallet icon" 
                        style={{ 
                          width: screenWidth >= 1540 ? 32 : (screenWidth >= 1025 ? 28 : 24), 
                          height: screenWidth >= 1540 ? 32 : (screenWidth >= 1025 ? 28 : 24) 
                        }} 
                      />
                      <div>
                        <h3 style={{ fontFamily: 'Gabarito, sans-serif', fontSize: '24px', fontWeight: 600, color: '#1A1A1A' }}>Mobile Wallet</h3>
                        <p style={{ fontFamily: 'Gabarito, sans-serif', fontSize: '20px', fontWeight: 400, color: '#979797' }}>
                          EasyPaisa, JazzCash, SadaPay, NayaPay
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowLinkWalletModal(true)}
                      className="w-full border border-gray-300 rounded-lg py-3 text-center"
                      style={{ 
                        fontFamily: 'Gabarito, sans-serif',
                        fontSize: '20px',
                        fontWeight: 400, 
                        color: '#1A1A1A' 
                      }}
                    >
                      Link Wallet
                    </button>
                  </div>
                </div>

                <div>
                  <h3 style={{ fontFamily: 'Gabarito, sans-serif', fontSize: '28px', fontWeight: 600, color: '#1A1A1A', marginBottom: '12px' }}>
                    Added Payment Methods
                  </h3>
                  <div className="flex flex-col items-center text-center gap-3 py-8">
                    <img 
                      src="/Vector.png" 
                      alt="Wallet icon" 
                      style={{ 
                        width: screenWidth >= 1540 ? 36 : (screenWidth >= 1025 ? 32 : 28), 
                        height: screenWidth >= 1540 ? 36 : (screenWidth >= 1025 ? 32 : 28) 
                      }} 
                    />
                    <div>
                      <p style={{ fontFamily: 'Gabarito, sans-serif', fontSize: '22px', fontWeight: 500, color: '#1A1A1A' }}>No payment methods added yet</p>
                      <p style={{ fontFamily: 'Gabarito, sans-serif', fontSize: '16px', fontWeight: 400, color: '#979797' }}>
                        You haven’t added any payment method. Add a bank account, mobile wallet, or online gateway to start receiving customer payments.
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                      <button onClick={() => setShowAddBankModal(true)}
                        className="px-7 py-2 rounded-lg"
                        style={{
                          backgroundColor: '#1A1A1A',
                          color: '#FFFFFF',
                          fontFamily: 'Gabarito, sans-serif',
                          fontSize: '16px',
                          fontWeight: 400,
                        }}
                      >
                        Add Bank
                      </button>
                      <button onClick={() => setShowLinkWalletModal(true)}
                        className="px-7 py-2 rounded-lg border border-black"
                        style={{
                          color: '#1A1A1A',
                          fontFamily: 'Gabarito, sans-serif',
                          fontSize: '16px',
                          fontWeight: 400,
                          backgroundColor: '#FFFFFF',
                        }}
                      >
                        Link Wallet
                      </button>
                    </div>
                  </div>

                    {addedPayments.length > 0 && (
                      <div className="grid grid-cols-1 gap-6 mt-6">
                        {addedPayments.map((payment) => (
                          <div key={payment.id} style={{ background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: screenWidth <= 480 ? 'column' : 'row', justifyContent: screenWidth <= 480 ? 'flex-start' : 'space-between', alignItems: screenWidth <= 480 ? 'flex-start' : 'center' }}>
                            <div className="flex gap-3 flex-1 items-center">
                            <img 
                              src={payment.icon} 
                              alt={payment.type} 
                              style={{ 
                                width: screenWidth >= 1540 ? 40 : (screenWidth >= 1025 ? 32 : 28), 
                                height: screenWidth >= 1540 ? 40 : (screenWidth >= 1025 ? 32 : 28), 
                                objectFit: 'contain' 
                              }} 
                            />
                              <div className="flex-1">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                  <h4 style={{ fontFamily: 'Gabarito, sans-serif', fontSize: '24px', fontWeight: 500, color: '#1A1A1A', margin: 0 }}>{payment.title}</h4>
                                  {payment.isDefault && (
                                    <span style={{ background: '#F94F33', color: '#FFFFFF', padding: '2px 8px', borderRadius: '4px', fontFamily: 'Gabarito, sans-serif', fontSize: '12px', fontWeight: 500 }}>Default</span>
                                )}
                              </div>
                              {payment.subtitle && (
                                <p style={{ fontFamily: 'Gabarito, sans-serif', fontSize: '16px', fontWeight: 400, color: '#979797', margin: 0 }}>{payment.subtitle}</p>
                              )}
                            </div>
                          </div>
                          <div className="flex gap-2" style={{ marginTop: screenWidth <= 480 ? '10px' : '0', marginLeft: screenWidth <= 480 ? '0' : '2px' }}>
                            <button 
                              onClick={() => setAddedPayments(prev => prev.filter(p => p.id !== payment.id))}
                              style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              <FontAwesomeIcon icon={faTrash} style={{ color: '#EF2C2C', fontSize: screenWidth >= 1540 ? '29px' : (screenWidth >= 1025 ? '24px' : '20px'), height: screenWidth >= 1540 ? '32px' : (screenWidth >= 1025 ? '28px' : '24px') }} />
                            </button>
                            <button 
                              onClick={() => alert('Edit functionality coming soon')}
                              style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              <FontAwesomeIcon icon={faPen} style={{ color: '#545454', fontSize: screenWidth >= 1540 ? '29px' : (screenWidth >= 1025 ? '24px' : '20px'), height: screenWidth >= 1540 ? '32px' : (screenWidth >= 1025 ? '28px' : '24px') }} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Add Bank Modal */}
                {showAddBankModal && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: '#FFFFFF1A' }}>
                    <div style={{ width: screenWidth >= 1540 ? '1200px' : (screenWidth >= 1025 ? '900px' : '92%'), maxHeight: screenWidth >= 1540 ? '681.73px' : (screenWidth >= 480 ? 'auto' : '85vh'), background: '#FFFFFF', borderRadius: '12px', padding: getResponsiveFontSize('28px'), overflowY: 'auto' }}>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h2 style={{ fontFamily: 'Inter, sans-serif', fontSize: getResponsiveFontSize('30px'), fontWeight: 700, color: '#1A1A1A' }}>Bank Account Details</h2>
                          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: '#7D7D7D', marginTop: '8px' }}>Add your payment account details to securely receive customer payments.</p>
                        </div>
                        <button onClick={() => setShowAddBankModal(false)} style={{ fontSize: '24px', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>✕</button>
                      </div>

                      <div style={{ marginTop: '18px', background: '#E5E7EB', borderRadius: '5px', padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: '#1A1A1A' }}>Set as default</div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" checked={bankSetDefault} onChange={(e) => setBankSetDefault(e.target.checked)} className="sr-only peer" />
                          <div className="w-14 h-7 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#F94F33] bg-[#9CA3AF]"></div>
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" style={{ marginTop: '20px' }}>
                        <div>
                          <label style={{ display: 'block', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A', marginBottom: '8px' }}>Account Holder Name</label>
                          <input value={bankHolderName} onChange={(e) => setBankHolderName(e.target.value)} placeholder="Enter account holder name" style={{ width: '100%', padding: '12px', borderRadius: 6, border: '1px solid #E5E7EB', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: '#1A1A1A' }} />
                        </div>
                        <div>
                          <label style={{ display: 'block', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A', marginBottom: '8px' }}>Account Number</label>
                          <input value={bankAccountNumber} onChange={(e) => setBankAccountNumber(e.target.value)} placeholder="Enter account number" style={{ width: '100%', padding: '12px', borderRadius: 6, border: '1px solid #E5E7EB', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: '#1A1A1A' }} />
                        </div>
                        <div>
                          <label style={{ display: 'block', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A', marginBottom: '8px' }}>Choose Bank</label>
                          <select value={bankProvider} onChange={(e) => setBankProvider(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: 6, border: '1px solid #E5E7EB', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), color: bankProvider ? '#1A1A1A' : '#979797' }}>
                            <option value="" disabled>Select Bank</option>
                            <option value="HBL">HBL</option>
                            <option value="MCB">MCB</option>
                            <option value="UBL">UBL</option>
                          </select>
                        </div>
                        <div>
                          <label style={{ display: 'block', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A', marginBottom: '8px' }}>IBAN / Routing Number</label>
                          <input placeholder="Enter IBAN / routing" style={{ width: '100%', padding: '12px', borderRadius: 6, border: '1px solid #E5E7EB', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: '#1A1A1A' }} />
                        </div>
                      </div>

                      <div className="flex justify-end gap-4" style={{ marginTop: '22px' }}>
                        <button onClick={() => setShowAddBankModal(false)} style={{ padding: '10px 22px', borderRadius: 8, border: '1px solid #E5E7EB', background: '#FFFFFF', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('18px'), fontWeight: 400, cursor: 'pointer' }}>Cancel</button>
                        <button onClick={() => {
                          if (!bankHolderName.trim()) return alert('Enter account holder name')
                          const newItem = { id: Date.now().toString(), type: 'bank' as const, title: `${bankProvider || 'Bank'} Account`, subtitle: bankAccountNumber ? `*****${String(bankAccountNumber).slice(-4)} Primary` : undefined, icon: '/Vector 1.png', isDefault: bankSetDefault }
                          setAddedPayments(prev => [newItem, ...prev])
                          setShowAddBankModal(false)
                          setBankHolderName('')
                          setBankAccountNumber('')
                          setBankProvider('')
                          setBankSetDefault(false)
                        }} style={{ padding: '10px 28px', borderRadius: 8, border: 'none', background: '#F94F33', color: '#FFFFFF', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('18px'), fontWeight: 400, cursor: 'pointer' }}>Save Payment Account</button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Link Wallet Modal */}
                {showLinkWalletModal && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: '#FFFFFF1A' }}>
                    <div style={{ width: screenWidth >= 1540 ? '1200px' : (screenWidth >= 1025 ? '900px' : '92%'), maxHeight: screenWidth >= 1540 ? '681.73px' : (screenWidth >= 480 ? 'auto' : '85vh'), background: '#FFFFFF', borderRadius: '12px', padding: getResponsiveFontSize('28px'), overflowY: 'auto' }}>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h2 style={{ fontFamily: 'Inter, sans-serif', fontSize: getResponsiveFontSize('30px'), fontWeight: 700, color: '#1A1A1A' }}>Wallet Account Details</h2>
                          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: '#7D7D7D', marginTop: '8px' }}>Add your payment account details to securely receive customer payments.</p>
                        </div>
                        <button onClick={() => setShowLinkWalletModal(false)} style={{ fontSize: '24px', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>✕</button>
                      </div>

                      <div style={{ marginTop: '18px', background: '#E5E7EB', borderRadius: '5px', padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: '#1A1A1A' }}>Set as default</div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" checked={walletSetDefault} onChange={(e) => setWalletSetDefault(e.target.checked)} className="sr-only peer" />
                          <div className="w-14 h-7 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#F94F33] bg-[#9CA3AF]"></div>
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" style={{ marginTop: '20px' }}>
                        <div>
                          <label style={{ display: 'block', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A', marginBottom: '8px' }}>Account Holder Name</label>
                          <input value={walletHolderName} onChange={(e) => setWalletHolderName(e.target.value)} placeholder="Enter account holder name" style={{ width: '100%', padding: '12px', borderRadius: 6, border: '1px solid #E5E7EB', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: '#1A1A1A' }} />
                        </div>
                        <div>
                          <label style={{ display: 'block', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A', marginBottom: '8px' }}>Account Number</label>
                          <input value={walletNumber} onChange={(e) => setWalletNumber(e.target.value)} placeholder="Enter account number" style={{ width: '100%', padding: '12px', borderRadius: 6, border: '1px solid #E5E7EB', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: '#1A1A1A' }} />
                        </div>
                        <div>
                          <label style={{ display: 'block', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A', marginBottom: '8px' }}>Choose Provider</label>
                          <select value={walletProvider} onChange={(e) => setWalletProvider(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: 6, border: '1px solid #E5E7EB', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), color: walletProvider ? '#1A1A1A' : '#979797' }}>
                            <option value="" disabled>Select Provider</option>
                            <option value="EasyPaisa">EasyPaisa</option>
                            <option value="JazzCash">JazzCash</option>
                            <option value="SadaPay">SadaPay</option>
                          </select>
                        </div>
                        <div>
                          <label style={{ display: 'block', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A', marginBottom: '8px' }}>Notes (optional)</label>
                          <input placeholder="Enter note" style={{ width: '100%', padding: '12px', borderRadius: 6, border: '1px solid #E5E7EB', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: '#1A1A1A' }} />
                        </div>
                      </div>

                      <div className="flex justify-end gap-4" style={{ marginTop: '22px' }}>
                        <button onClick={() => setShowLinkWalletModal(false)} style={{ padding: '10px 22px', borderRadius: 8, border: '1px solid #E5E7EB', background: '#FFFFFF', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('18px'), fontWeight: 400, cursor: 'pointer' }}>Cancel</button>
                        <button onClick={() => {
                          if (!walletProvider.trim()) return alert('Choose provider')
                          const newItem = { id: Date.now().toString(), type: 'wallet' as const, title: `${walletProvider} Wallet`, subtitle: walletNumber ? `${walletNumber}` : undefined, icon: '/Vector 2.png', isDefault: walletSetDefault }
                          setAddedPayments(prev => [newItem, ...prev])
                          setShowLinkWalletModal(false)
                          setWalletHolderName('')
                          setWalletNumber('')
                          setWalletProvider('')
                          setWalletSetDefault(false)
                        }} style={{ padding: '10px 28px', borderRadius: 8, border: 'none', background: '#F94F33', color: '#FFFFFF', fontFamily: 'Gabarito, sans-serif', fontSize: getResponsiveFontSize('18px'), fontWeight: 400, cursor: 'pointer' }}>Save Payment Account</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Notifications Section */}
            {activeSection === 'Notifications' && (
              <div>
                <h2 
                  style={{ 
                    fontFamily: 'Gabarito, sans-serif',
                    fontSize: getResponsiveFontSize('28px'), 
                    fontWeight: 600, 
                    color: '#1A1A1A',
                  }}
                >
                  Notification Settings
                </h2>
                <p 
                  style={{ 
                    fontFamily: 'Gabarito, sans-serif',
                    fontSize: getResponsiveFontSize('20px'), 
                    fontWeight: 400, 
                    color: '#979797',
                    marginTop: '4px',
                    marginBottom: '20px',
                  }}
                >
                  Configure where customer payment will received.
                </p>

                {/* Auto-accept Orders card */}
                <div
                  style={{
                    backgroundColor: '#F7F7F7',
                    borderRadius: '10px',
                    padding: '20px 24px',
                    marginBottom: '16px',
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center">
                        <FontAwesomeIcon 
                          icon={faRegularBell} 
                          style={{ width: '43px', height: '49px', color: '#1A1A1A' }} 
                        />
                      </div>
                      <div>
                        <h3
                          style={{
                            fontFamily: 'Gabarito, sans-serif',
                            fontSize: getResponsiveFontSize('20px'),
                            fontWeight: 600,
                            color: '#1A1A1A',
                          }}
                        >
                          Auto-accept Orders
                        </h3>
                        <p
                          style={{
                            fontFamily: 'Gabarito, sans-serif',
                            fontSize: getResponsiveFontSize('16px'),
                            fontWeight: 400,
                            color: '#979797',
                          }}
                        >
                          New orders will be accepted automatically
                        </p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 mt-[15px] sm:mt-0 self-end sm:self-auto">
                      <input
                        type="checkbox"
                        checked={notificationSettings.autoAcceptOrders}
                        onChange={(e) =>
                          setNotificationSettings((prev) => ({
                            ...prev,
                            autoAcceptOrders: e.target.checked,
                          }))
                        }
                        className="sr-only peer"
                      />
                      <div 
                        className="w-14 h-7 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#F94F33] bg-gray-300"
                      ></div>
                    </label>
                  </div>
                </div>

                {/* Orders card */}
                <div
                  style={{
                    backgroundColor: '#F7F7F7',
                    borderRadius: '10px',
                    padding: '20px 24px',
                    marginBottom: '16px',
                  }}
                >
                  <div>
                    <div className="flex items-center mb-3">
                      <div className="w-10 h-10 flex items-center justify-start">
                        <ShoppingBag className="w-6 h-6 text-black" />
                      </div>
                      <h3
                        style={{
                          fontFamily: 'Gabarito, sans-serif',
                          fontSize: getResponsiveFontSize('20px'),
                          fontWeight: 600,
                          color: '#1A1A1A',
                        }}
                      >
                        Orders
                      </h3>
                    </div>
                    <div className="grid grid-cols-[1fr_auto] gap-y-3">
                      {[
                        { key: 'newOrder', label: 'New Order received' },
                        { key: 'orderCancelled', label: 'Order cancelled' },
                        { key: 'orderCompleted', label: 'Order Completed' },
                      ].map((item) => (
                        <>
                          <span
                            key={`${item.key}-label`}
                            style={{
                              fontFamily: 'Gabarito, sans-serif',
                                fontSize: getResponsiveFontSize('16px'),
                              fontWeight: 400,
                              color: '#1A1A1A',
                            }}
                          >
                            {item.label}
                          </span>
                          <label
                            key={`${item.key}-toggle`}
                            className="relative inline-flex items-center cursor-pointer flex-shrink-0"
                          >
                            <input
                              type="checkbox"
                              checked={(notificationSettings as any)[item.key]}
                              onChange={(e) =>
                                setNotificationSettings((prev) => ({
                                  ...prev,
                                  [item.key]: e.target.checked,
                                }))
                              }
                              className="sr-only peer"
                            />
                            <div 
                              className="w-12 h-6 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#F94F33] bg-gray-300"
                            ></div>
                          </label>
                        </>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Customer & Reviews card */}
                <div
                  style={{
                    backgroundColor: '#F7F7F7',
                    borderRadius: '10px',
                    padding: '20px 24px',
                    marginBottom: '16px',
                  }}
                >
                  <div>
                    <div className="flex items-center mb-3">
                      <div className="w-10 h-10 flex items-center justify-start">
                        <Users className="w-6 h-6 text-black" />
                      </div>
                      <h3
                        style={{
                          fontFamily: 'Gabarito, sans-serif',
                          fontSize: getResponsiveFontSize('20px'),
                          fontWeight: 600,
                          color: '#1A1A1A',
                        }}
                      >
                        Customer & Reviews
                      </h3>
                    </div>
                    <div className="grid grid-cols-[1fr_auto] gap-y-3">
                      {[
                        { key: 'newReview', label: 'New review received' },
                        { key: 'lowRating', label: 'Low rating alert' },
                      ].map((item) => (
                        <>
                          <span
                            key={`${item.key}-label`}
                            style={{
                              fontFamily: 'Gabarito, sans-serif',
                              fontSize: getResponsiveFontSize('16px'),
                              fontWeight: 400,
                              color: '#1A1A1A',
                            }}
                          >
                            {item.label}
                          </span>
                          <label
                            key={`${item.key}-toggle`}
                            className="relative inline-flex items-center cursor-pointer flex-shrink-0"
                          >
                            <input
                              type="checkbox"
                              checked={(notificationSettings as any)[item.key]}
                              onChange={(e) =>
                                setNotificationSettings((prev) => ({
                                  ...prev,
                                  [item.key]: e.target.checked,
                                }))
                              }
                              className="sr-only peer"
                            />
                            <div 
                              className="w-12 h-6 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#F94F33] bg-gray-300"
                            ></div>
                          </label>
                        </>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Security Alerts card */}
                <div
                  style={{
                    backgroundColor: '#F7F7F7',
                    borderRadius: '10px',
                    padding: '20px 24px',
                  }}
                >
                  <div>
                    <div className="flex items-center mb-3">
                      <div className="w-10 h-10 flex items-center justify-start">
                        <ShieldAlert className="w-6 h-6 text-black" />
                      </div>
                      <h3
                        style={{
                          fontFamily: 'Gabarito, sans-serif',
                          fontSize: getResponsiveFontSize('20px'),
                          fontWeight: 600,
                          color: '#1A1A1A',
                        }}
                      >
                        Security Alerts
                      </h3>
                    </div>
                    <div className="grid grid-cols-[1fr_auto] gap-y-3">
                      {[
                        { key: 'passwordChanged', label: 'Password changed' },
                        { key: 'suspiciousActivity', label: 'Suspicious activity' },
                      ].map((item) => (
                        <>
                          <span
                            key={`${item.key}-label`}
                            style={{
                              fontFamily: 'Gabarito, sans-serif',
                              fontSize: getResponsiveFontSize('16px'),
                              fontWeight: 400,
                              color: '#1A1A1A',
                            }}
                          >
                            {item.label}
                          </span>
                          <label
                            key={`${item.key}-toggle`}
                            className="relative inline-flex items-center cursor-pointer flex-shrink-0"
                          >
                            <input
                              type="checkbox"
                              checked={(notificationSettings as any)[item.key]}
                              onChange={(e) =>
                                setNotificationSettings((prev) => ({
                                  ...prev,
                                  [item.key]: e.target.checked,
                                }))
                              }
                              className="sr-only peer"
                            />
                            <div 
                              className="w-12 h-6 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#F94F33] bg-gray-300"
                            ></div>
                          </label>
                        </>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

