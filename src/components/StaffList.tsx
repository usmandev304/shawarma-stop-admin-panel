import { User, Camera } from 'lucide-react'
import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function StaffList() {
  const navigate = useNavigate()
  const { staff, addStaff, updateStaff } = useApp()
  const [showAddForm, setShowAddForm] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    role: 'Manager',
    profilePic: '',
  })

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, staffId?: string) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const imageUrl = reader.result as string
        if (staffId) {
          updateStaff(staffId, { profilePic: imageUrl })
        } else {
          setFormData({ ...formData, profilePic: imageUrl })
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addStaff(formData)
    setFormData({ name: '', location: '', role: 'Manager', profilePic: '' })
    setShowAddForm(false)
  }

  // Calculate max height for 5 items (each item ~64px + spacing)
  // 5 items = 5 * 64px + 4 * 12px (spacing) = 320px + 48px = 368px
  const maxHeight = '368px'

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6 flex-shrink-0">
        <h2 className="text-xl font-bold text-gray-900">
          Shawarma Stop Staff
        </h2>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="mb-4 p-3 bg-gray-50 rounded-lg space-y-2 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              {formData.profilePic ? (
                <img
                  src={formData.profilePic}
                  alt="Profile"
                  className="w-12 h-12 rounded-full object-cover"
                />
              ) : (
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-gray-600" />
                </div>
              )}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 p-1 text-white rounded-full"
                style={{ backgroundColor: '#F94F33' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#E03E2A'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#F94F33'
                }}
              >
                <Camera className="w-3 h-3" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e)}
                className="hidden"
              />
            </div>
            <div className="flex-1 space-y-2">
              <input
                type="text"
                required
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <input
                type="text"
                required
                placeholder="Location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <option>Manager</option>
            <option>Staff</option>
            <option>Chef</option>
          </select>
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 px-3 py-2 text-white rounded text-sm font-medium"
              style={{ backgroundColor: '#F94F33' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#E03E2A'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#F94F33'
              }}
            >
              Add
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false)
                setFormData({ name: '', location: '', role: 'Manager', profilePic: '' })
              }}
              className="px-3 py-2 border border-gray-300 rounded text-sm font-medium hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Scrollable Staff List - Fixed height for 5 items, scroll if more */}
      <div 
        className="overflow-x-auto overflow-y-auto space-y-3 flex-shrink-0 custom-scrollbar"
        style={{ maxHeight }}
      >
        {staff.map((member) => (
          <div
            key={member.id}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors min-w-max"
          >
            <div className="relative flex-shrink-0 group">
              {member.profilePic ? (
                <img
                  src={member.profilePic}
                  alt={member.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
              ) : (
                <div className="w-10 h-10 bg-gray-300 rounded-lg flex items-center justify-center">
                  <User className="w-6 h-6 text-gray-600" />
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e, member.id)}
                className="hidden"
                id={`staff-pic-${member.id}`}
              />
              <label
                htmlFor={`staff-pic-${member.id}`}
                className="absolute bottom-0 right-0 p-1 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                style={{ backgroundColor: '#F94F33' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#E03E2A'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#F94F33'
                }}
              >
                <Camera className="w-3 h-3" />
              </label>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{member.name}</p>
              <p className="text-xs text-gray-500 truncate">{member.location}</p>
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded flex-shrink-0">
              {member.role}
            </span>
          </div>
        ))}
      </div>

      <button 
        onClick={() => navigate('/staff')}
        className="w-full mt-4 py-2 rounded-lg transition-colors flex-shrink-0 text-center"
        style={{ 
          fontSize: '16px',
          fontWeight: 400,
          backgroundColor: '#F94F33',
          color: '#FFFFFF'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#E03E2A'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#F94F33'
        }}
      >
        View All
      </button>
    </div>
  )
}
