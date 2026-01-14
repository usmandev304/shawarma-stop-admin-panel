import { X } from 'lucide-react'
import { StaffMember, useApp } from '../context/AppContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'

interface PreviewStaffModalProps {
  onClose: () => void
  staffMember: StaffMember | null
}

export default function PreviewStaffModal({ onClose, staffMember }: PreviewStaffModalProps) {
  const { deleteStaff } = useApp()
  if (!staffMember) return null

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
          Preview Member
        </h2>

        <div className="space-y-4 sm:space-y-6">
          {/* Profile Picture Section */}
          <div className="flex flex-col items-center gap-2 sm:gap-3">
            <div className="relative">
              {staffMember.profilePic ? (
                <img
                  src={staffMember.profilePic}
                  alt={staffMember.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover"
                />
              ) : (
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                  <FontAwesomeIcon icon={faUser} className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
                </div>
              )}
            </div>
          </div>

          {/* Information Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Name */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <div className="w-full px-3 py-2 text-sm sm:text-base bg-gray-50 border border-gray-200 rounded-lg text-gray-900">
                {staffMember.name || 'N/A'}
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <div className="w-full px-3 py-2 text-sm sm:text-base bg-gray-50 border border-gray-200 rounded-lg text-gray-900">
                {staffMember.phone || 'N/A'}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <div className="w-full px-3 py-2 text-sm sm:text-base bg-gray-50 border border-gray-200 rounded-lg text-gray-900">
                {staffMember.email || 'N/A'}
              </div>
            </div>

            {/* Role/Position */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Role/Position
              </label>
              <div className="w-full px-3 py-2 text-sm sm:text-base bg-gray-50 border border-gray-200 rounded-lg text-gray-900">
                {staffMember.role || 'N/A'}
              </div>
            </div>
          </div>

          {/* Address - Full Width */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <div className="w-full px-3 py-2 text-sm sm:text-base bg-gray-50 border border-gray-200 rounded-lg text-gray-900">
              {staffMember.address || 'N/A'}
            </div>
          </div>

          {/* Status and Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Status */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <div className="w-full px-3 py-2 text-sm sm:text-base bg-gray-50 border border-gray-200 rounded-lg text-gray-900">
                {staffMember.status || 'N/A'}
              </div>
            </div>

            {/* Location/Branch */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Location/Branch
              </label>
              <div className="w-full px-3 py-2 text-sm sm:text-base bg-gray-50 border border-gray-200 rounded-lg text-gray-900">
                {staffMember.location || 'N/A'}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-4 sm:px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors text-sm sm:text-base"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              if (staffMember?.id) {
                deleteStaff(staffMember.id)
              }
              onClose()
            }}
            className="w-full sm:w-auto px-4 sm:px-6 py-2 text-white rounded-lg font-medium transition-colors text-sm sm:text-base text-center"
            style={{ backgroundColor: '#F94F33' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#E03E2A'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#F94F33'
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

