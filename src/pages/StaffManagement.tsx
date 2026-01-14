import { useState } from 'react'
import { useApp, StaffMember } from '../context/AppContext'
import { ChevronDown } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faPencil, faTrash } from '@fortawesome/free-solid-svg-icons'
import AddStaffModal from '../components/AddStaffModal'
import PreviewStaffModal from '../components/PreviewStaffModal'

const roleColors: Record<string, string> = {
  Manager: 'bg-orange-100 text-orange-800',
  Rider: 'bg-blue-100 text-blue-800',
  Chef: 'bg-green-100 text-green-800',
  Cashier: 'bg-purple-100 text-purple-800',
}

const statusColors: Record<string, string> = {
  'On Duty': 'bg-blue-100 text-blue-800',
  'On-Duty': 'bg-blue-100 text-blue-800',
  'Off Duty': 'bg-gray-100 text-gray-800',
  'Off-Duty': 'bg-gray-100 text-gray-800',
}

export default function StaffManagement() {
  const { staff } = useApp()
  const [roleFilter, setRoleFilter] = useState('All')
  const [branchFilter, setBranchFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [showRoleDropdown, setShowRoleDropdown] = useState(false)
  const [showBranchDropdown, setShowBranchDropdown] = useState(false)
  const [showStatusDropdown, setShowStatusDropdown] = useState(false)
  const [showAddStaffModal, setShowAddStaffModal] = useState(false)
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null)
  const [showPreviewModal, setShowPreviewModal] = useState(false)
  const [previewStaff, setPreviewStaff] = useState<StaffMember | null>(null)

  // Get unique branches
  const branches = Array.from(new Set(staff.map(s => s.location)))

  // Get search query from sessionStorage
  const searchQuery = sessionStorage.getItem('searchQuery') || ''
  const searchType = sessionStorage.getItem('searchType') || ''

  // Filter staff based on selected filters
  let filteredStaff = staff

  // Apply search filter if coming from search
  if (searchQuery && searchType === 'staff') {
    const query = searchQuery.toLowerCase()
    filteredStaff = filteredStaff.filter(member =>
      member.name.toLowerCase().includes(query) ||
      member.phone?.toLowerCase().includes(query) ||
      member.email?.toLowerCase().includes(query) ||
      member.location.toLowerCase().includes(query) ||
      member.role.toLowerCase().includes(query)
    )
    // Clear search after applying
    sessionStorage.removeItem('searchQuery')
    sessionStorage.removeItem('searchType')
  }

  if (roleFilter !== 'All') {
    filteredStaff = filteredStaff.filter(s => s.role === roleFilter)
  }
  if (branchFilter !== 'All') {
    filteredStaff = filteredStaff.filter(s => s.location === branchFilter)
  }
  if (statusFilter !== 'All') {
    filteredStaff = filteredStaff.filter(s => {
      const memberStatus = s.status || 'On-Duty' // Default to On-Duty if status not set
      // Handle different status formats
      if (statusFilter === 'On-Duty') {
        return memberStatus === 'On-Duty' || memberStatus === 'On Duty'
      } else if (statusFilter === 'Off Duty') {
        return memberStatus === 'Off-Duty' || memberStatus === 'Off Duty'
      }
      return memberStatus === statusFilter
    })
  }

  const handleReset = () => {
    setRoleFilter('All')
    setBranchFilter('All')
    setStatusFilter('All')
  }

  const handleExportCSV = () => {
    // CSV export functionality
    const csvContent = [
      ['Name', 'Role', 'Branch', 'Status', 'Location', 'Phone Number'].join(','),
      ...filteredStaff.map(s => [
        s.name,
        s.role,
        s.location,
        s.status || 'On-Duty', // Use actual status
        s.location,
        s.phone || '03001234567' // Use actual phone if available
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'staff-management.csv'
    a.click()
  }

  return (
    <div className="h-full w-full flex flex-col bg-gray-100 overflow-x-hidden">
      <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6 flex-shrink-0">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
          <div>
            <h1 className="text-[44px] max-[1025px]:text-[28px] max-[480px]:text-[24px] font-medium text-gray-900">
              Shawarma Stop - Staff
            </h1>
            <p className="text-[20px] max-[1025px]:text-[14px] max-[480px]:text-[12px] font-normal text-gray-600 mt-1">
              View and manage all staff - filterable by role, branch and status
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              Export CSV
            </button>
            <button
              onClick={() => {
                setEditingStaff(null)
                setShowAddStaffModal(true)
              }}
              className="px-4 py-2 text-white rounded-lg transition-colors text-sm font-medium text-center"
              style={{ backgroundColor: '#F94F33' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#E03E2A'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#F94F33'
              }}
            >
              Add Staff
            </button>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Office Staff Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowRoleDropdown(!showRoleDropdown)
                setShowBranchDropdown(false)
                setShowStatusDropdown(false)
              }}
              className="flex items-center justify-between gap-2 px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors min-w-[140px]"
            >
              <span>{roleFilter === 'All' ? 'Office Staff' : roleFilter}</span>
              <ChevronDown className="w-4 h-4 flex-shrink-0" />
            </button>
            {showRoleDropdown && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowRoleDropdown(false)}
                ></div>
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-20 min-w-[140px]">
                  {['All', 'Resigned Staff', 'Manager', 'Chef', 'Rider', 'Cashier'].map((role) => (
                    <button
                      key={role}
                      onClick={() => {
                        setRoleFilter(role)
                        setShowRoleDropdown(false)
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg transition-colors ${
                        roleFilter === role ? 'bg-gray-100 text-gray-900' : 'text-gray-700'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Branch Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowBranchDropdown(!showBranchDropdown)
                setShowRoleDropdown(false)
                setShowStatusDropdown(false)
              }}
              className="flex items-center justify-between gap-2 px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors min-w-[140px]"
            >
              <span>{branchFilter === 'All' ? 'Branch' : branchFilter}</span>
              <ChevronDown className="w-4 h-4 flex-shrink-0" />
            </button>
            {showBranchDropdown && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowBranchDropdown(false)}
                ></div>
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-20 min-w-[140px]">
                  {['All', ...branches].map((branch) => (
                    <button
                      key={branch}
                      onClick={() => {
                        setBranchFilter(branch)
                        setShowBranchDropdown(false)
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg transition-colors ${
                        branchFilter === branch ? 'bg-gray-100 text-gray-900' : 'text-gray-700'
                      }`}
                    >
                      {branch}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Office Time Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowStatusDropdown(!showStatusDropdown)
                setShowRoleDropdown(false)
                setShowBranchDropdown(false)
              }}
              className="flex items-center justify-between gap-2 px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors min-w-[140px]"
            >
              <span>{statusFilter === 'All' ? 'Office Time' : statusFilter}</span>
              <ChevronDown className="w-4 h-4 flex-shrink-0" />
            </button>
            {showStatusDropdown && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowStatusDropdown(false)}
                ></div>
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-20 min-w-[140px]">
                  {['All', 'On-Duty', 'Off Duty'].map((status) => (
                    <button
                      key={status}
                      onClick={() => {
                        setStatusFilter(status)
                        setShowStatusDropdown(false)
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg transition-colors ${
                        statusFilter === status ? 'bg-gray-100 text-gray-900' : 'text-gray-700'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Reset Button */}
          <button
            onClick={handleReset}
            className="ml-auto px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium"
          >
            Reset
          </button>
        </div>
        </div>
      </div>

      {/* Staff Table Container */}
      <div className="flex-1 min-h-0 px-3 sm:px-4 md:px-6 pb-3 sm:pb-4 md:pb-6 overflow-x-hidden">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full w-full flex flex-col overflow-x-hidden">
          <div className="overflow-x-auto overflow-y-auto flex-1 min-h-0 custom-scrollbar">
            {filteredStaff.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center h-full py-12">
                <img
                  src="/staff management.png"
                  alt="No staff members"
                  className="w-[397px] h-[318px] object-contain mb-6 mx-auto max-[1540px]:w-[280px] max-[1540px]:h-[224px] max-[1366px]:w-[240px] max-[1366px]:h-[192px] max-[1025px]:w-[200px] max-[1025px]:h-[160px] max-[768px]:w-[180px] max-[768px]:h-[144px] max-[480px]:w-[150px] max-[480px]:h-[120px]"
                />
                <h3
                  className="text-[20px] sm:text-[30px] font-medium mb-2"
                  style={{ fontFamily: 'Gabarito, sans-serif', color: '#1A1A1A', fontWeight: 500 }}
                >
                  No Staff member added.
                </h3>
                <p
                  className="text-[16px] sm:text-[20px] font-normal max-w-md mx-auto"
                  style={{ fontFamily: 'Gabarito, sans-serif', color: '#979797', fontWeight: 400 }}
                >
                  As soon as you will add staff members for different branches, you’ll see them listed here.
                </p>
              </div>
            ) : (
            <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Name
                </th>
                <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Role
                </th>
                <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Branche
                </th>
                <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Phone Number
                </th>
                {roleFilter === 'Resigned Staff' ? (
                  <th className="px-4 py-3 text-center uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Status
                  </th>
                ) : (
                  <>
                    <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                      Status
                    </th>
                    <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                      Location
                    </th>
                    <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                      Phone Number
                    </th>
                    <th className="px-4 py-3 text-left uppercase tracking-wider text-black" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                      Action
                    </th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {filteredStaff.map((member) => {
                  // Use actual status from member data, default to 'On-Duty' if not set
                  const status = member.status || 'On-Duty'
                  // Normalize status format for display (handle both 'On-Duty' and 'On Duty')
                  const displayStatus = status === 'On-Duty' ? 'On Duty' : (status === 'Off-Duty' ? 'Off Duty' : status)
                  
                  return (
                    <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          {member.profilePic ? (
                            <img
                              src={member.profilePic}
                              alt={member.name}
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                          ) : (
                            <div className="w-10 h-10 bg-gray-300 rounded-lg flex items-center justify-center">
                              <FontAwesomeIcon icon={faUser} className="w-5 h-5 text-gray-600" />
                            </div>
                          )}
                          <span className="text-sm font-medium text-gray-900">{member.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-lg text-xs font-medium ${roleColors[member.role] || 'bg-gray-100 text-gray-800'}`}>
                          {member.role}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {member.location}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                        {member.name}
                      </td>
                      {roleFilter === 'Resigned Staff' ? (
                        <td className="px-4 py-4 whitespace-nowrap text-center">
                          <span
                            className="px-2 py-1 rounded-lg inline-block"
                            style={{
                              backgroundColor: '#FFD0D0',
                              color: '#DC2626',
                              fontSize: '12px',
                              fontWeight: 550,
                              fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif'
                            }}
                          >
                            Not Active
                          </span>
                        </td>
                      ) : (
                        <>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 rounded-lg text-xs font-medium ${statusColors[displayStatus] || 'bg-gray-100 text-gray-800'}`}>
                              {displayStatus}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-700 max-w-xs">
                            <span className="block truncate">{member.location}</span>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                            03001234567
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  setEditingStaff(member)
                                  setShowAddStaffModal(true)
                                }}
                                className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded text-xs font-medium hover:bg-gray-300 transition-colors"
                              >
                                <FontAwesomeIcon icon={faPencil} />
                              </button>
                              <button
                                onClick={() => {
                                  setPreviewStaff(member)
                                  setShowPreviewModal(true)
                                }}
                                className="px-3 py-1.5 text-white rounded text-xs font-medium transition-colors text-center"
                                style={{ backgroundColor: '#F94F33' }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.backgroundColor = '#E03E2A'
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.backgroundColor = '#F94F33'
                                }}
                              >
                                <FontAwesomeIcon icon={faTrash} />
                              </button>
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  )
                })}
            </tbody>
          </table>
          )}
          </div>
        </div>
      </div>

      {/* Add/Edit Staff Modal */}
      {showAddStaffModal && (
        <AddStaffModal
          onClose={() => {
            setShowAddStaffModal(false)
            setEditingStaff(null)
          }}
          editingStaff={editingStaff}
        />
      )}

      {/* Preview Staff Modal */}
      {showPreviewModal && (
        <PreviewStaffModal
          onClose={() => {
            setShowPreviewModal(false)
            setPreviewStaff(null)
          }}
          staffMember={previewStaff}
        />
      )}
    </div>
  )
}

