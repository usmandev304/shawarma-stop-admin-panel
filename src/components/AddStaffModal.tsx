import { useState, useRef, useEffect } from 'react'
import { X, Camera, ChevronDown } from 'lucide-react'
import { useApp, StaffMember } from '../context/AppContext'

interface AddStaffModalProps {
  onClose: () => void
  editingStaff?: StaffMember | null
}

export default function AddStaffModal({ onClose, editingStaff }: AddStaffModalProps) {
  const { addStaff, updateStaff } = useApp()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [showRoleDropdown, setShowRoleDropdown] = useState(false)
  const [showStatusDropdown, setShowStatusDropdown] = useState(false)
  const [showLocationDropdown, setShowLocationDropdown] = useState(false)
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    role: 'Manager',
    address: '',
    status: 'On-Duty',
    location: 'DHA Phase 04',
    profilePic: '',
  })

  // Pre-fill form if editing
  useEffect(() => {
    if (editingStaff) {
      setFormData({
        name: editingStaff.name || '',
        phone: editingStaff.phone || '',
        email: editingStaff.email || '',
        role: editingStaff.role || 'Manager',
        address: editingStaff.address || '',
        status: editingStaff.status || 'On-Duty',
        location: editingStaff.location || 'DHA Phase 04',
        profilePic: editingStaff.profilePic || '',
      })
    }
  }, [editingStaff])

  const roles = ['Manager', 'Chef', 'Rider', 'Cashier']
  const statuses = ['On-Duty', 'Off-Duty']
  const locations = ['DHA Phase 04', 'PIA Road', 'Lake City', 'City Tower, Lahore']

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const imageUrl = reader.result as string
        setFormData({ ...formData, profilePic: imageUrl })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingStaff) {
      updateStaff(editingStaff.id, formData)
    } else {
      addStaff(formData)
    }
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-4 sm:p-6 relative my-auto max-h-[95vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors z-10"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        {/* Title */}
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 pr-8">
          {editingStaff ? 'Edit Staff Member' : 'Add Staff Member'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Profile Picture Section */}
          <div className="flex flex-col items-center gap-2 sm:gap-3">
            <div className="relative">
              {formData.profilePic ? (
                <img
                  src={formData.profilePic}
                  alt="Profile"
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover"
                />
              ) : (
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                  <Camera className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 sm:px-4 sm:py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-xs sm:text-sm font-medium flex items-center gap-2"
            >
              <Camera className="w-3 h-3 sm:w-4 sm:h-4" />
              Browse Photo
            </button>
            <p className="text-xs text-gray-500">Click to add profile picture</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Name */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="Enter name"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="+923123456789"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="example@email.com"
              />
            </div>

            {/* Role */}
            <div className="relative">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Role/Position
              </label>
              <button
                type="button"
                onClick={() => {
                  setShowRoleDropdown(!showRoleDropdown)
                  setShowStatusDropdown(false)
                  setShowLocationDropdown(false)
                }}
                className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 bg-white text-left flex items-center justify-between"
              >
                <span>{formData.role}</span>
                <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
              </button>
              {showRoleDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowRoleDropdown(false)}
                  ></div>
                  <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-20 max-h-48 overflow-y-auto custom-scrollbar">
                    {roles.map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => {
                          setFormData({ ...formData, role })
                          setShowRoleDropdown(false)
                        }}
                        className="w-full text-left px-3 sm:px-4 py-2 text-sm hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg transition-colors"
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Address - Full Width */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Shop 14, Ground Floor, City Tower, Lahore"
            />
          </div>

          {/* Status and Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Status */}
            <div className="relative">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <button
                type="button"
                onClick={() => {
                  setShowStatusDropdown(!showStatusDropdown)
                  setShowRoleDropdown(false)
                  setShowLocationDropdown(false)
                }}
                className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 bg-white text-left flex items-center justify-between"
              >
                <span>{formData.status}</span>
                <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
              </button>
              {showStatusDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowStatusDropdown(false)}
                  ></div>
                  <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-20 max-h-48 overflow-y-auto custom-scrollbar">
                    {statuses.map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => {
                          setFormData({ ...formData, status })
                          setShowStatusDropdown(false)
                        }}
                        className="w-full text-left px-3 sm:px-4 py-2 text-sm hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg transition-colors"
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Location/Branch */}
            <div className="relative">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Location/Branch
              </label>
              <button
                type="button"
                onClick={() => {
                  setShowLocationDropdown(!showLocationDropdown)
                  setShowRoleDropdown(false)
                  setShowStatusDropdown(false)
                }}
                className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 bg-white text-left flex items-center justify-between"
              >
                <span>{formData.location}</span>
                <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
              </button>
              {showLocationDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowLocationDropdown(false)}
                  ></div>
                  <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-20 max-h-48 overflow-y-auto custom-scrollbar">
                    {locations.map((location) => (
                      <button
                        key={location}
                        type="button"
                        onClick={() => {
                          setFormData({ ...formData, location })
                          setShowLocationDropdown(false)
                        }}
                        className="w-full text-left px-3 sm:px-4 py-2 text-sm hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg transition-colors"
                      >
                        {location}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3 pt-3 sm:pt-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 sm:px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors text-sm sm:text-base"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto px-4 sm:px-6 py-2 text-white rounded-lg font-medium transition-colors text-sm sm:text-base text-center"
              style={{ backgroundColor: '#F94F33' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#E03E2A'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#F94F33'
              }}
            >
              {editingStaff ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

