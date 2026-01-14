import { useState, useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { useApp } from '../context/AppContext'

interface Permission {
  id: string
  label: string
}

interface PermissionCategory {
  id: string
  title: string
  permissions: Permission[]
}

const permissionCategories: PermissionCategory[] = [
  {
    id: 'orders',
    title: 'Orders',
    permissions: [
      { id: 'view-orders', label: 'View Orders' },
      { id: 'update-order-status', label: 'Update Order Status' },
    ],
  },
  {
    id: 'menu',
    title: 'Menu Management',
    permissions: [
      { id: 'add-edit-items', label: 'Add/Edit Items' },
      { id: 'manage-categories', label: 'Manage Categories' },
    ],
  },
  {
    id: 'staff',
    title: 'Staff Management',
    permissions: [
      { id: 'assign-role', label: 'Assign Role' },
      { id: 'preview-staff', label: 'Preview Staff' },
      { id: 'add-edit-staff', label: 'Add / Edit Staff' },
      { id: 'delete-staff', label: 'Delete Staff' },
    ],
  },
  {
    id: 'finance',
    title: 'Finance',
    permissions: [
      { id: 'view-earnings-reports', label: 'View Earnings & Reports' },
      { id: 'view-branches', label: 'View Branches' },
    ],
  },
  {
    id: 'staff-2',
    title: 'Customers',
    permissions: [
      { id: 'view-all-customers', label: 'View All Customer' },
      { id: 'loyalty-rewards-cust', label: 'Loyalty & Rewards' },
    ],
  },
  {
    id: 'other',
    title: 'Other',
    permissions: [
      { id: 'view-main-dashboard', label: 'View main Dashboard' },
      { id: 'reviews-ratings', label: 'Reviews & Ratings' },
    ],
  },
]

export default function RolesPermissions() {
  const { staff } = useApp()
  const [memberRole, setMemberRole] = useState('Members Role')
  const [selectedBranch, setSelectedBranch] = useState('All branches')
  const [showRoleDropdown, setShowRoleDropdown] = useState(false)
  const [showBranchDropdown, setShowBranchDropdown] = useState(false)
  const [checkedPermissions, setCheckedPermissions] = useState<Record<string, boolean>>({})
  const [screenWidth, setScreenWidth] = useState(window.innerWidth)

  const roleDropdownRef = useRef<HTMLDivElement>(null)
  const branchDropdownRef = useRef<HTMLDivElement>(null)

  // Get unique roles from staff
  const roles = Array.from(new Set(staff.map(s => s.role)))
  const branches = Array.from(new Set(staff.map(s => s.location)))

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (roleDropdownRef.current && !roleDropdownRef.current.contains(event.target as Node)) {
        setShowRoleDropdown(false)
      }
      if (branchDropdownRef.current && !branchDropdownRef.current.contains(event.target as Node)) {
        setShowBranchDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handlePermissionToggle = (permissionId: string) => {
    setCheckedPermissions(prev => ({
      ...prev,
      [permissionId]: !prev[permissionId],
    }))
  }

  const getTitleFontSize = () => {
    if (screenWidth <= 480) return '24px'
    if (screenWidth <= 1025) return '28px' // Small laptops use tablet sizes
    return '44px'
  }

  const getSubtitleFontSize = () => {
    if (screenWidth <= 480) return '12px'
    if (screenWidth <= 1025) return '14px' // Small laptops use tablet sizes
    return '20px'
  }

  return (
    <div className="h-full w-full flex flex-col bg-gray-100 overflow-x-hidden">
      <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6 flex-shrink-0">
        {/* Header Section */}
        <div>
          <h1 
            className="font-medium text-gray-900"
            style={{ fontSize: getTitleFontSize() }}
          >
            Roles & Permissions
          </h1>
          <p 
            className="font-normal text-gray-600 mt-1"
            style={{ fontSize: getSubtitleFontSize() }}
          >
            Assign specific dashboard feature permissions to designated branch members.
          </p>
        </div>

        {/* Combined Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
          <h2 
            className="mb-4"
            style={{ 
              fontSize: screenWidth <= 480 ? '20px' : screenWidth <= 1025 ? '24px' : '32px', 
              fontWeight: 500, 
              color: '#1A1A1A' 
            }}
          >
            Select members and Branch
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            {/* Members Role Dropdown */}
            <div className="relative w-full sm:w-auto" ref={roleDropdownRef}>
              <button
                onClick={() => {
                  setShowRoleDropdown(!showRoleDropdown)
                  setShowBranchDropdown(false)
                }}
                className="flex items-center justify-between gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors w-full sm:w-auto"
                style={{ 
                  fontSize: '20px', 
                  fontWeight: 400, 
                  color: '#1A1A1A', 
                  minWidth: screenWidth <= 640 ? '100%' : screenWidth <= 1025 ? '250px' : '400px'
                }}
              >
                <span className="truncate">{memberRole}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showRoleDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showRoleDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto custom-scrollbar">
                  <button
                    onClick={() => {
                      setMemberRole('Members Role')
                      setShowRoleDropdown(false)
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Members Role
                  </button>
                  {roles.map((role) => (
                    <button
                      key={role}
                      onClick={() => {
                        setMemberRole(role)
                        setShowRoleDropdown(false)
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {role}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* All branches Dropdown */}
            <div className="relative w-full sm:w-auto" ref={branchDropdownRef}>
              <button
                onClick={() => {
                  setShowBranchDropdown(!showBranchDropdown)
                  setShowRoleDropdown(false)
                }}
                className="flex items-center justify-between gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors w-full sm:w-auto"
                style={{ 
                  fontSize: '20px', 
                  fontWeight: 400, 
                  color: '#1A1A1A', 
                  minWidth: screenWidth <= 640 ? '100%' : screenWidth <= 1025 ? '250px' : '400px'
                }}
              >
                <span className="truncate">{selectedBranch}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showBranchDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showBranchDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto custom-scrollbar">
                  <button
                    onClick={() => {
                      setSelectedBranch('All branches')
                      setShowBranchDropdown(false)
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    All branches
                  </button>
                  {branches.map((branch) => (
                    <button
                      key={branch}
                      onClick={() => {
                        setSelectedBranch(branch)
                        setShowBranchDropdown(false)
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {branch}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <h2 
            className="mb-4"
            style={{ 
              fontSize: screenWidth <= 480 ? '20px' : screenWidth <= 1025 ? '24px' : '32px', 
              fontWeight: 500, 
              color: '#1A1A1A' 
            }}
          >
            Feature Access
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {permissionCategories.map((category) => (
              <div
                key={category.id}
                className="border border-gray-200 rounded-lg p-4 shadow-sm"
                style={{ backgroundColor: '#FAFAFA' }}
              >
                <h3 
                  className="mb-3"
                  style={{ 
                    fontSize: screenWidth <= 480 ? '16px' : screenWidth <= 1025 ? '18px' : '24px', 
                    fontWeight: 500, 
                    color: '#1A1A1A' 
                  }}
                >
                  {category.title}
                </h3>
                <div className={category.id === 'staff' ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'space-y-2'}>
                  {category.permissions.map((permission) => {
                    const isChecked = checkedPermissions[permission.id] || false
                    return (
                      <div key={permission.id} className="flex items-center">
                        <input
                          type="checkbox"
                          id={permission.id}
                          checked={isChecked}
                          onChange={() => handlePermissionToggle(permission.id)}
                          className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500 focus:ring-2 cursor-pointer"
                          style={{ accentColor: '#F94F33' }}
                        />
                        <label
                          htmlFor={permission.id}
                          className="ml-2 cursor-pointer"
                          style={{ 
                            fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 1025 ? '16px' : '20px', 
                            fontWeight: 400, 
                            color: '#1A1A1A' 
                          }}
                        >
                          {permission.label}
                        </label>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

