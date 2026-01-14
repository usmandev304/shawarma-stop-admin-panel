import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ChevronDown, Camera } from 'lucide-react'

interface FoodItem {
  id: string
  name: string
  category: string
  price: number
  status: 'Available' | 'Unavailable'
  dateTime: string
  image?: string
  description?: string
  mainComponents?: Array<{ name: string; price?: number }>
  spicyElements?: string[]
  additionalFlavor?: Array<{ name: string; price: number }>
  optionalAddOns?: Array<{ name: string; price: number }>
}

export default function EditFoodDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Load food item from localStorage
  const loadFoodItem = (): FoodItem | null => {
    if (!id) return null
    const stored = localStorage.getItem('foodItems')
    if (stored) {
      try {
        const items: FoodItem[] = JSON.parse(stored)
        const item = items.find(item => item.id === id)
        return item || null
      } catch {
        return null
      }
    }
    return null
  }

  const loadedItem = loadFoodItem()
  
  // Default food item data if not found
  const defaultFoodItem: FoodItem = {
    id: id || '1',
    name: 'Burger Jumboo Special with Spicy',
    category: 'Shawarma',
    price: 610,
    status: 'Available',
    dateTime: '05 Dec 2025 - 7:25 PM',
    image: '',
    description: 'Indulge in our Burger Jumboo Special — a double-layered, extra-juicy masterpiece topped with crisp lettuce, melted cheese, and fresh veggies, finished with our bold spicy sauce that adds just the right amount of heat.',
    mainComponents: [
      { name: 'Jumbo sesame burger bun' },
      { name: 'Double beef patty' },
      { name: 'Melted cheddar cheese' },
      { name: 'Fresh lettuce' },
      { name: 'Tomato slices' },
      { name: 'Onion rings' }
    ],
    spicyElements: [
      'Spicy mayo sauce',
      'Hot chili sauce',
      'Jalapeño slices',
      'Crushed red chili flakes'
    ],
    additionalFlavor: [
      { name: 'Pickles', price: 50 },
      { name: 'Pickles', price: 50 },
      { name: 'Pickles', price: 50 },
      { name: 'Pickles', price: 50 }
    ],
    optionalAddOns: [
      { name: 'Extra cheese', price: 50 },
      { name: 'Extra spicy sauce', price: 50 },
      { name: 'Fried egg', price: 50 },
      { name: 'Crispy onions', price: 50 }
    ]
  }

  const [formData, setFormData] = useState<FoodItem>(loadedItem || defaultFoodItem)
  const [categories] = useState<string[]>(['Fatayers', 'Shawarma', 'Appetizers', 'Desserts', 'Drinks'])

  // Update formData when loadedItem changes
  useEffect(() => {
    if (loadedItem) {
      setFormData(loadedItem)
    }
  }, [id])

  const getResponsiveFontSize = (desktopSize: string) => {
    const size = parseFloat(desktopSize)
    if (screenWidth <= 480) return `${size * 0.6}px`
    if (screenWidth <= 1025) return `${size * 0.7}px`
    return desktopSize
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = () => {
    const stored = localStorage.getItem('foodItems')
    if (stored) {
      try {
        const items: FoodItem[] = JSON.parse(stored)
        const itemIndex = items.findIndex(item => item.id === id)
        
        if (itemIndex !== -1) {
          // Update existing item - preserve all fields including dateTime
          items[itemIndex] = {
            ...items[itemIndex],
            ...formData,
            id: (id || items[itemIndex].id) as string, // Ensure ID is preserved
            dateTime: items[itemIndex].dateTime || formData.dateTime // Preserve original dateTime
          }
        } else {
          // Add new item if not found
          items.push({
            ...formData,
            id: (id || formData.id) as string,
            dateTime: formData.dateTime || new Date().toLocaleString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
              hour12: true,
            })
          })
        }
        
        localStorage.setItem('foodItems', JSON.stringify(items))
        // Navigate back to food detail page
        navigate(`/menu/${id}`)
      } catch (error) {
        console.error('Error saving food item:', error)
        navigate(`/menu/${id}`)
      }
    } else {
      // If no items exist, create new array with this item
      localStorage.setItem('foodItems', JSON.stringify([formData]))
      navigate(`/menu/${id}`)
      window.location.reload()
    }
  }

  const updateMainComponent = (index: number, field: 'name' | 'price', value: string | number) => {
    const updated = [...(formData.mainComponents || [])]
    updated[index] = { ...updated[index], [field]: value }
    setFormData({ ...formData, mainComponents: updated })
  }

  const updateSpicyElement = (index: number, value: string) => {
    const updated = [...(formData.spicyElements || [])]
    updated[index] = value
    setFormData({ ...formData, spicyElements: updated })
  }

  const updateAdditionalFlavor = (index: number, field: 'name' | 'price', value: string | number) => {
    const updated = [...(formData.additionalFlavor || [])]
    updated[index] = { ...updated[index], [field]: value }
    setFormData({ ...formData, additionalFlavor: updated })
  }

  const updateOptionalAddOn = (index: number, field: 'name' | 'price', value: string | number) => {
    const updated = [...(formData.optionalAddOns || [])]
    updated[index] = { ...updated[index], [field]: value }
    setFormData({ ...formData, optionalAddOns: updated })
  }

  if (!loadedItem && !defaultFoodItem) {
    return (
      <div className="p-6 text-center text-gray-500">
        Food item not found.
        <button onClick={() => navigate('/menu')} className="ml-4 text-red-600 hover:underline">
          Go to Menu Management
        </button>
      </div>
    )
  }

  // Reload data when navigating back from edit
  useEffect(() => {
    const handleStorageChange = () => {
      const stored = localStorage.getItem('foodItems')
      if (stored) {
        try {
          const items: FoodItem[] = JSON.parse(stored)
          const item = items.find(item => item.id === id)
          if (item) {
            setFormData(item)
          }
        } catch (error) {
          console.error('Error loading food item:', error)
        }
      }
    }

    // Listen for storage changes
    window.addEventListener('storage', handleStorageChange)
    
    // Also check on mount
    handleStorageChange()

    return () => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [id])

  return (
    <div className="p-3 sm:p-4 md:p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 
            style={{ 
              fontSize: screenWidth <= 480 ? '24px' : screenWidth <= 1025 ? '28px' : '44px', 
              fontWeight: 500, 
              color: '#1A1A1A' 
            }}
          >
            Edit Food Detail
          </h1>
          <p 
            style={{ 
              fontSize: screenWidth <= 480 ? '12px' : screenWidth <= 1025 ? '14px' : '20px', 
              fontWeight: 400, 
              color: '#979797',
              marginTop: '4px'
            }}
          >
            You can edit the detail information on this page.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate(`/menu/${id}`)}
            className="px-4 py-2 bg-white border border-gray-300 rounded-lg transition-colors text-center whitespace-nowrap"
            style={{ 
              fontSize: getResponsiveFontSize('16px'), 
              fontWeight: 500,
              color: '#1A1A1A'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#F9FAFB'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#FFFFFF'
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-white rounded-lg transition-colors text-center whitespace-nowrap"
            style={{ 
              backgroundColor: '#F94F33', 
              fontSize: getResponsiveFontSize('16px'), 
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

      {/* Main Content - All sections in one container */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 space-y-6">
        {/* Menu Detail Section */}
        <div>
          <h2 
            className="mb-4"
            style={{ 
              fontSize: screenWidth <= 480 ? '20px' : screenWidth <= 768 ? '24px' : screenWidth <= 1025 ? '26px' : '30px', 
              fontWeight: 500, 
              color: '#1A1A1A' 
            }}
          >
            Menu Detail
          </h2>
          
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Column - Image Upload */}
            <div className="flex-shrink-0">
              <div className="w-full max-w-[200px] mx-auto lg:mx-0">
                <div 
                  className="rounded-lg bg-gray-200 flex items-center justify-center overflow-hidden mb-3"
                  style={{ width: '200px', height: '200px' }}
                >
                  {formData.image ? (
                    <img src={formData.image} alt={formData.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-4xl">🍔</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg transition-colors flex items-center justify-center gap-2"
                  style={{ 
                    backgroundColor: '#EBEBEB', 
                    fontSize: '18px', 
                    fontWeight: 400, 
                    color: '#1A1A1A' 
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#E0E0E0'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#EBEBEB'
                  }}
                >
                  <Camera className="w-4 h-4" />
                  Browse Photo
                </button>
                <p 
                  className="text-center mt-2"
                  style={{ fontSize: '14px', fontWeight: 400, color: '#A5A5A5' }}
                >
                  Click to add profile picture
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            </div>

            {/* Right Column - Form Fields */}
            <div className="flex-1 space-y-4">
              <div>
                <label 
                  className="block mb-2"
                  style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 500, color: '#1A1A1A' }}
                >
                  Food name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter Food name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                  style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 400, color: formData.name ? '#1A1A1A' : '#979797' }}
                />
              </div>

              <div>
                <label 
                  className="block mb-2"
                  style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 500, color: '#1A1A1A' }}
                >
                  Status
                </label>
                <div className="relative">
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Available' | 'Unavailable' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none pr-10"
                    style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 400, color: '#1A1A1A' }}
                  >
                    <option value="Available">Available</option>
                    <option value="Unavailable">Unavailable</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-600 pointer-events-none" />
                </div>
              </div>

              <div>
                <label 
                  className="block mb-2"
                  style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 500, color: '#1A1A1A' }}
                >
                  Category
                </label>
                <div className="relative">
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none pr-10"
                    style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 400, color: '#1A1A1A' }}
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-600 pointer-events-none" />
                </div>
              </div>

              <div>
                <label 
                  className="block mb-2"
                  style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 500, color: '#1A1A1A' }}
                >
                  Price
                </label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                  placeholder="Enter Price"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                  style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 400, color: formData.price ? '#1A1A1A' : '#979797' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Descriptions Section */}
        <div>
          <h2 
            className="mb-4"
            style={{ 
              fontSize: screenWidth <= 480 ? '18px' : screenWidth <= 1025 ? '20px' : screenWidth <= 1540 ? '18px' : '24px', 
              fontWeight: 600, 
              color: '#1A1A1A' 
            }}
          >
            Descriptions
          </h2>
          <textarea
            value={formData.description || ''}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Enter description"
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            style={{ 
              fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 1025 ? '16px' : '18px', 
              fontWeight: 400, 
              color: formData.description ? '#1A1A1A' : '#979797',
              lineHeight: '1.6'
            }}
          />
        </div>

        {/* Main Components Section */}
        {formData.mainComponents && formData.mainComponents.length > 0 && (
          <div>
            <h2 
              className="mb-4"
              style={{ 
                fontSize: screenWidth <= 480 ? '18px' : screenWidth <= 1025 ? '20px' : screenWidth <= 1540 ? '18px' : '24px', 
                fontWeight: 600, 
                color: '#1A1A1A' 
              }}
            >
              Main Components
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {formData.mainComponents.map((component, index) => (
                <input
                  key={index}
                  type="text"
                  value={component.name}
                  onChange={(e) => updateMainComponent(index, 'name', e.target.value)}
                  placeholder="Enter component name"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                  style={{ 
                    fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 1025 ? '14px' : screenWidth <= 1540 ? '16px' : '20px', 
                    fontWeight: 400, 
                    color: component.name ? '#1A1A1A' : '#979797'
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Spicy Elements Section */}
        {formData.spicyElements && formData.spicyElements.length > 0 && (
          <div>
            <h2 
              className="mb-4"
              style={{ 
                fontSize: screenWidth <= 480 ? '18px' : screenWidth <= 1025 ? '20px' : screenWidth <= 1540 ? '18px' : '24px', 
                fontWeight: 600, 
                color: '#1A1A1A' 
              }}
            >
              Spicy Elements
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {formData.spicyElements.map((element, index) => (
                <input
                  key={index}
                  type="text"
                  value={element}
                  onChange={(e) => updateSpicyElement(index, e.target.value)}
                  placeholder="Enter spicy element"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                  style={{ 
                    fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 1025 ? '14px' : screenWidth <= 1540 ? '16px' : '20px', 
                    fontWeight: 400, 
                    color: element ? '#1A1A1A' : '#979797'
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Additional Flavor Section */}
        {formData.additionalFlavor && formData.additionalFlavor.length > 0 && (
          <div>
            <h2 
              className="mb-4"
              style={{ 
                fontSize: screenWidth <= 480 ? '18px' : screenWidth <= 1025 ? '20px' : screenWidth <= 1540 ? '18px' : '24px', 
                fontWeight: 600, 
                color: '#1A1A1A' 
              }}
            >
              Additional Flavor
            </h2>
            <div className={`grid gap-3 ${screenWidth <= 480 ? 'grid-cols-2' : 'grid-cols-4'}`}>
              {formData.additionalFlavor.map((flavor, index) => (
                <React.Fragment key={index}>
                  <input
                    type="text"
                    value={flavor.name}
                    onChange={(e) => updateAdditionalFlavor(index, 'name', e.target.value)}
                    placeholder="Enter flavor name"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    style={{ 
                      fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 1025 ? '14px' : screenWidth <= 1540 ? '16px' : '20px', 
                      fontWeight: 400, 
                      color: flavor.name ? '#1A1A1A' : '#979797'
                    }}
                  />
                  <input
                    type="number"
                    value={flavor.price}
                    onChange={(e) => updateAdditionalFlavor(index, 'price', parseFloat(e.target.value) || 0)}
                    placeholder="RS"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-center"
                    style={{ 
                      fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 1025 ? '14px' : screenWidth <= 1540 ? '16px' : '20px', 
                      fontWeight: 400, 
                      color: flavor.price ? '#1A1A1A' : '#979797'
                    }}
                  />
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Optional Add-Ons Section */}
        {formData.optionalAddOns && formData.optionalAddOns.length > 0 && (
          <div>
            <h2 
              className="mb-4"
              style={{ 
                fontSize: screenWidth <= 480 ? '18px' : screenWidth <= 1025 ? '20px' : screenWidth <= 1540 ? '18px' : '24px', 
                fontWeight: 600, 
                color: '#1A1A1A' 
              }}
            >
              Optional Add-Ons
            </h2>
            <div className={`grid gap-3 ${screenWidth <= 480 ? 'grid-cols-2' : 'grid-cols-4'}`}>
              {formData.optionalAddOns.map((addon, index) => (
                <React.Fragment key={index}>
                  <input
                    type="text"
                    value={addon.name}
                    onChange={(e) => updateOptionalAddOn(index, 'name', e.target.value)}
                    placeholder="Enter add-on name"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    style={{ 
                      fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 1025 ? '14px' : screenWidth <= 1540 ? '16px' : '20px', 
                      fontWeight: 400, 
                      color: addon.name ? '#1A1A1A' : '#979797'
                    }}
                  />
                  <input
                    type="number"
                    value={addon.price}
                    onChange={(e) => updateOptionalAddOn(index, 'price', parseFloat(e.target.value) || 0)}
                    placeholder="RS"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-center"
                    style={{ 
                      fontSize: screenWidth <= 480 ? '14px' : screenWidth <= 1025 ? '14px' : screenWidth <= 1540 ? '16px' : '20px', 
                      fontWeight: 400, 
                      color: addon.price ? '#1A1A1A' : '#979797'
                    }}
                  />
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

