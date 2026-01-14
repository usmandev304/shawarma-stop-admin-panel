import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, ChevronDown, Eye, Pencil, Trash2, ChevronsLeft, ChevronsRight } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCloudArrowUp } from '@fortawesome/free-solid-svg-icons'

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

interface AppSection {
  id: string
  name: string
  items: string[] // Array of food item IDs
}

export default function MenuManagement() {
  const navigate = useNavigate()
  const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024)
  const [promotionBanner, setPromotionBanner] = useState<string | null>(null)
  const [categories, setCategories] = useState<string[]>(['Fatayers', 'Shawarma', 'Appetizers', 'Desserts', 'Drinks'])
  const [selectedCategory] = useState('All')
  const [showAddCategoryForm, setShowAddCategoryForm] = useState(false)
  const [newCategoryName, setNewCategoryName] = useState('')
  
  // Load food items from localStorage on mount
  const loadFoodItems = (): FoodItem[] => {
    const stored = localStorage.getItem('foodItems')
    if (stored) {
      try {
        return JSON.parse(stored)
      } catch {
        return getDefaultFoodItems()
      }
    }
    return getDefaultFoodItems()
  }

  const getDefaultFoodItems = (): FoodItem[] => [
    {
      id: '1',
      name: 'Shawarma',
      category: 'Shawarma',
      price: 350,
      status: 'Available',
      dateTime: '05 Dec 2025 - 7:25 PM',
    },
    {
      id: '2',
      name: 'Hummus',
      category: 'Appetizers',
      price: 280,
      status: 'Available',
      dateTime: '04 Dec 2025 - 1:18 PM',
    },
    {
      id: '3',
      name: 'Fattoush Salad',
      category: 'Appetizers',
      price: 1150,
      status: 'Unavailable',
      dateTime: '03 Dec 2025 - 10:30 AM',
    },
    {
      id: '4',
      name: 'Masala Fries',
      category: 'Fatayers',
      price: 1600,
      status: 'Available',
      dateTime: '02 Dec 2025 - 5:45 PM',
    },
    {
      id: '5',
      name: 'Cheezy Fries',
      category: 'Fatayers',
      price: 3120,
      status: 'Available',
      dateTime: '01 Dec 2025 - 2:15 PM',
    },
    {
      id: '6',
      name: 'Turkish Wrap',
      category: 'Shawarma',
      price: 660,
      status: 'Available',
      dateTime: '30 Nov 2025 - 8:20 AM',
    },
  ]

  const [foodItems, setFoodItems] = useState<FoodItem[]>(loadFoodItems)
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    price: '',
    image: '',
  })
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const bannerInputRef = useRef<HTMLInputElement>(null)
  
  // Mobile App Sections state
  const [appSections, setAppSections] = useState<AppSection[]>([])
  const [showAddSectionModal, setShowAddSectionModal] = useState(false)
  const [sectionName, setSectionName] = useState('')
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [modalCategoryFilter, setModalCategoryFilter] = useState('All')
  
  // Edit Food Item state
  const [editingItem, setEditingItem] = useState<FoodItem | null>(null)
  const [editFormData, setEditFormData] = useState({
    name: '',
    category: '',
    description: '',
    price: '',
    image: '',
  })
  const editFileInputRef = useRef<HTMLInputElement>(null)
  
  // Add Food Item Modal state
  const [showAddFoodItemModal, setShowAddFoodItemModal] = useState(false)
  const [mainComponents, setMainComponents] = useState<Array<{name: string, price?: number}>>([])
  const [showComponentDropdown, setShowComponentDropdown] = useState(false)
  const [componentName, setComponentName] = useState('')
  const [componentPrice, setComponentPrice] = useState('')
  const [ingredients, setIngredients] = useState<string[]>([])
  const [currentSectionId, setCurrentSectionId] = useState<string | null>(null)
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [sectionCurrentPage, setSectionCurrentPage] = useState<Record<string, number>>({})
  const itemsPerPage = 8

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setScreenWidth(window.innerWidth)
      const handleResize = () => {
        setScreenWidth(window.innerWidth)
      }
      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Reload foodItems from localStorage when Add Section modal opens
  useEffect(() => {
    if (showAddSectionModal) {
      const loadFoodItems = (): FoodItem[] => {
        const stored = localStorage.getItem('foodItems')
        if (stored) {
          try {
            return JSON.parse(stored)
          } catch {
            return []
          }
        }
        return []
      }
      const loaded = loadFoodItems()
      setFoodItems(loaded)
    }
  }, [showAddSectionModal])

  const getTitleFontSize = () => {
    if (screenWidth <= 480) return '24px'
    if (screenWidth <= 1025) return '28px' // Small laptops use tablet sizes
    return '44px'
  }

  const getResponsiveFontSize = (desktopSize: string) => {
    const size = parseFloat(desktopSize)
    if (screenWidth <= 480) return `${size * 0.6}px`
    if (screenWidth <= 1025) return `${size * 0.7}px` // Small laptops use tablet sizes
    return desktopSize
  }

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('File size must be less than 10 MB')
        return
      }
      const reader = new FileReader()
      reader.onloadend = () => {
        setPromotionBanner(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('File size must be less than 10 MB')
        return
      }
      const reader = new FileReader()
      reader.onloadend = () => {
        setPromotionBanner(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddCategory = () => {
    if (newCategoryName.trim() && !categories.includes(newCategoryName.trim())) {
      setCategories([...categories, newCategoryName.trim()])
      setNewCategoryName('')
      setShowAddCategoryForm(false)
    }
  }

  const handleAddFoodItem = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.category && formData.price) {
      const newItem: FoodItem = {
        id: Date.now().toString(),
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        status: 'Available',
        dateTime: new Date().toLocaleString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }),
        description: formData.description,
        image: formData.image,
        mainComponents: mainComponents.length > 0 ? mainComponents : undefined,
        spicyElements: ingredients.length > 0 ? ingredients : undefined,
      }
      const updatedItems = [...foodItems, newItem]
      setFoodItems(updatedItems)
      localStorage.setItem('foodItems', JSON.stringify(updatedItems))
      
      // If adding from a section, add item to that section
      if (currentSectionId) {
        setAppSections(prev => prev.map(section => 
          section.id === currentSectionId
            ? { ...section, items: [...section.items, newItem.id] }
            : section
        ))
      }
      
      setFormData({ name: '', category: '', description: '', price: '', image: '' })
      setMainComponents([])
      setIngredients([])
      setComponentName('')
      setCurrentSectionId(null)
      setShowAddFoodItemModal(false)
    }
  }

  const addMainComponent = (withPrice: boolean = false) => {
    const name = componentName.trim() || prompt('Enter component name:')
    if (name && name.trim()) {
      let price: number | undefined = undefined
      if (withPrice) {
        const priceInput = componentPrice || prompt('Enter component price:')
        if (priceInput) {
          const parsedPrice = parseFloat(priceInput)
          if (!isNaN(parsedPrice)) {
            price = parsedPrice
          }
        }
      }
      const newComponent: {name: string, price?: number} = {
        name: name.trim(),
        ...(price !== undefined ? { price } : {})
      }
      setMainComponents([...mainComponents, newComponent])
      setComponentName('')
      setComponentPrice('')
      setShowComponentDropdown(false)
    }
  }

  const removeMainComponent = (index: number) => {
    setMainComponents(mainComponents.filter((_, i) => i !== index))
  }

  const addIngredient = () => {
    setIngredients([...ingredients, ''])
  }

  const updateIngredient = (index: number, value: string) => {
    const newIngredients = [...ingredients]
    newIngredients[index] = value
    setIngredients(newIngredients)
  }

  const handleFoodImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const filteredItems = selectedCategory === 'All' 
    ? foodItems 
    : foodItems.filter(item => item.category === selectedCategory)
  
  // Pagination calculations
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedItems = filteredItems.slice(startIndex, endIndex)
  
  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory])

  const modalFilteredItems = modalCategoryFilter === 'All'
    ? foodItems
    : foodItems.filter(item => item.category === modalCategoryFilter)

  const handleAddSection = (e?: React.MouseEvent) => {
    e?.preventDefault()
    e?.stopPropagation()
    
    const trimmedName = sectionName.trim()
    if (!trimmedName) {
      alert('Please enter a section name')
      return
    }
    
    if (selectedItems.length === 0) {
      alert('Please select at least one product')
      return
    }
    
    const newSection: AppSection = {
      id: Date.now().toString(),
      name: trimmedName,
      items: [...selectedItems]
    }
    
    setAppSections(prev => [...prev, newSection])
    setSectionName('')
    setSelectedItems([])
    setShowAddSectionModal(false)
    setModalCategoryFilter('All')
  }

  const toggleItemSelection = (itemId: string) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    )
  }

  const handleSelectAll = () => {
    const allSelected = modalFilteredItems.every(item => selectedItems.includes(item.id))
    if (allSelected) {
      // Deselect all
      setSelectedItems(prev => prev.filter(id => !modalFilteredItems.some(item => item.id === id)))
    } else {
      // Select all
      const allIds = modalFilteredItems.map(item => item.id)
      setSelectedItems(prev => {
        const newIds = allIds.filter(id => !prev.includes(id))
        return [...prev, ...newIds]
      })
    }
  }

  const handleUpdateItem = () => {
    if (editingItem && editFormData.name && editFormData.category && editFormData.price) {
      const updatedItems = foodItems.map(item => 
        item.id === editingItem.id
          ? {
              ...item,
              name: editFormData.name,
              category: editFormData.category,
              price: parseFloat(editFormData.price),
              description: editFormData.description,
              image: editFormData.image,
            }
          : item
      )
      setFoodItems(updatedItems)
      localStorage.setItem('foodItems', JSON.stringify(updatedItems))
      setEditingItem(null)
      setEditFormData({ name: '', category: '', description: '', price: '', image: '' })
    }
  }

  const handleEditImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setEditFormData({ ...editFormData, image: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-gray-100">
      <div 
        className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6 menu-scrollbar" 
        style={{ maxHeight: 'calc(100vh - 80px)', overflowY: 'auto', overflowX: 'hidden' }}
      >
        {/* Header Section */}
        <div>
          <h1 
            className="font-medium text-gray-900"
            style={{ fontSize: getTitleFontSize() }}
          >
            Menu Management
          </h1>
          <p 
            className="mt-1"
            style={{ 
              fontSize: '20px', 
              fontWeight: 400, 
              color: '#979797',
              display: 'block',
              lineHeight: '1.5'
            }}
          >
            Manage all food items and your mobile app menu from here.
          </p>
        </div>

        {/* Promotion Banner Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
          <h2 
            className="mb-4"
            style={{ fontSize: getResponsiveFontSize('32px'), fontWeight: 500, color: '#1A1A1A' }}
          >
            Promotion Banner ( Mobile App Home)
          </h2>
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              isDragging ? 'border-red-500 bg-red-50' : 'border-red-500 bg-white'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => bannerInputRef.current?.click()}
            style={{ cursor: 'pointer' }}
          >
            {promotionBanner ? (
              <div className="relative">
                <img src={promotionBanner} alt="Promotion Banner" className="max-w-full h-auto rounded-lg" />
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setPromotionBanner(null)
                  }}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <FontAwesomeIcon 
                  icon={faCloudArrowUp} 
                  className="mx-auto mb-4" 
                  style={{ 
                    color: '#F94F33', 
                    fontSize: '64px', 
                    width: '64px',
                    filter: 'drop-shadow(0 0 0 #F94F33)',
                    WebkitTextStroke: '1px #F94F33',
                    WebkitTextFillColor: 'transparent'
                  }} 
                />
                <p className="mb-2" style={{ fontSize: getResponsiveFontSize('30px'), fontWeight: 400, color: '#1A1A1A' }}>
                  Drag your file(s) or{' '}
                  <span style={{ fontSize: getResponsiveFontSize('30px'), fontWeight: 600, color: '#F94F33' }}>
                    browse
                  </span>
                </p>
                <p style={{ fontSize: getResponsiveFontSize('30px'), fontWeight: 400, color: '#7D7D7D' }}>Max 10 MB files are allowed</p>
              </>
            )}
            <input
              ref={bannerInputRef}
              type="file"
              accept="image/*"
              onChange={handleBannerUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* Categories Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <h2 
              className=""
              style={{ fontSize: getResponsiveFontSize('32px'), fontWeight: 500, color: '#1A1A1A' }}
            >
              Categories
            </h2>
            <button
              onClick={() => setShowAddCategoryForm(true)}
              className="px-4 py-2 text-white rounded-lg transition-colors text-center"
              style={{ backgroundColor: '#F94F33', fontSize: '18px', fontWeight: 500 }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#E03E2A'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#F94F33'
              }}
            >
              Add New Category
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                style={{ 
                  fontSize: '15.4px', 
                  fontWeight: 500, 
                  backgroundColor: '#E3E3E3',
                  color: '#1A1A1A'
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Add New Item Section */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h2 
                className="mb-1"
                style={{ fontSize: getResponsiveFontSize('40px'), fontWeight: 500, color: '#1A1A1A' }}
              >
                Menu Management
            </h2>
              <p
                className="mt-1"
                style={{ 
                  fontSize: '20px', 
                  fontWeight: 400, 
                  color: '#979797',
                  display: 'block',
                  lineHeight: '1.5'
                }}
              >
                Manage all food items and your mobile app menu from here.
              </p>
            </div>
            <button
              onClick={() => setShowAddFoodItemModal(true)}
              className="px-4 py-2 text-white rounded-lg transition-colors text-center whitespace-nowrap"
              style={{ 
                backgroundColor: '#F94F33', 
                fontSize: getResponsiveFontSize('18px'), 
                fontWeight: 500 
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#E03E2A'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#F94F33'
              }}
            >
              Add new Item
            </button>
          </div>
                  </div>

        {/* All Food Items Section - Grid View */}
                  <div>
          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-12">
              <img
                src="/menu management.png"
                alt="No menu items"
                className="w-[219px] h-[186px] object-contain mb-6 max-[1540px]:w-[190px] max-[1540px]:h-[160px] max-[1025px]:w-[150px] max-[1025px]:h-[127px] max-[480px]:w-[130px] max-[480px]:h-[110px]"
              />
              <h3
                className="text-[20px] sm:text-[30px] font-medium mb-2"
                style={{ fontFamily: 'Gabarito, sans-serif', color: '#1A1A1A', fontWeight: 500 }}
              >
                No Menu Item added.
              </h3>
              <p
                className="text-[16px] sm:text-[20px] font-normal max-w-md mx-auto"
                style={{ fontFamily: 'Gabarito, sans-serif', color: '#979797', fontWeight: 400 }}
              >
                As soon as you will add menu items, you’ll see them listed here.
              </p>
            </div>
          ) : (
            <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {paginatedItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
                {/* Food Image */}
                <div className="w-full mb-3 flex justify-center">
                  <div 
                    className="rounded-full flex items-center justify-center overflow-hidden"
                    style={{ width: '158px', height: '158px', backgroundColor: '#FEE6E6' }}
                  >
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-4xl">🍔</span>
                    )}
                    </div>
        </div>

                {/* Food Name */}
                <h3 
                  className="mb-1 text-center"
                  style={{ 
                    fontSize: screenWidth <= 480 ? '16px' : screenWidth <= 1025 ? '18px' : screenWidth <= 1540 ? '20px' : '24px', 
                    fontWeight: 600, 
                    color: '#000000' 
                  }}
                >
                  {item.name}
                </h3>
                
                {/* Category */}
                <p 
                  className="text-center mb-2"
                  style={{ fontSize: '20px', fontWeight: 400 }}
                >
                  <span style={{ color: '#F94F33' }}>Food</span>
                  <span style={{ color: '#000000' }}>/ {item.category}</span>
                </p>
                
                {/* Price */}
                <p 
                  className="text-center mb-4"
                  style={{ fontSize: '20px', fontWeight: 600, color: '#03081F' }}
                >
                  PKR {item.price.toLocaleString()}
                </p>
                
                {/* Action Buttons */}
                <div className="flex justify-center gap-2">
              <button
                    onClick={() => navigate(`/menu/${item.id}`)}
                    className="flex flex-col items-center gap-1"
                    title="View"
                  >
                    <div className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors">
                      <Eye className="w-4 h-4" />
                    </div>
                    <span style={{ fontSize: '15.69px', fontWeight: 400, color: '#000000' }}>View</span>
              </button>
                  <button
                    onClick={() => navigate(`/menu/${item.id}/edit`)}
                    className="flex flex-col items-center gap-1"
                    title="Edit"
                  >
                    <div className="p-2 rounded-lg bg-pink-100 text-pink-600 hover:bg-pink-200 transition-colors">
                      <Pencil className="w-4 h-4" />
          </div>
                    <span style={{ fontSize: '15.69px', fontWeight: 400, color: '#000000' }}>Edit</span>
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to delete this item?')) {
                        const updatedItems = foodItems.filter(i => i.id !== item.id)
                        setFoodItems(updatedItems)
                        localStorage.setItem('foodItems', JSON.stringify(updatedItems))
                      }
                    }}
                    className="flex flex-col items-center gap-1"
                    title="Delete"
                  >
                    <div className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors">
                      <Trash2 className="w-4 h-4" />
                        </div>
                    <span style={{ fontSize: '15.69px', fontWeight: 400, color: '#000000' }}>Delete</span>
                  </button>
                      </div>
              </div>
            ))}
          </div>
        
        {/* Pagination - Full pill container like design reference */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-6">
            <div
              className="inline-flex items-center gap-1 bg-white"
              style={{
                borderRadius: '10px',
                border: '1px solid #D1D5DB',
                padding: '6px 10px',
              }}
            >
              <button
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                className={`px-2 py-1 rounded-md transition-colors ${
                  currentPage === 1 ? 'opacity-40 cursor-not-allowed' : 'hover:bg-gray-100'
                }`}
                style={{ color: '#9CA3AF' }}
              >
                <ChevronsLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className="px-3 py-1 rounded-md transition-colors"
                  style={{
                    fontSize: '23.23px',
                    fontWeight: 400,
                    color: '#1A1A1A',
                    backgroundColor: page === currentPage ? '#E3E3E5' : 'transparent',
                  }}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                className={`px-2 py-1 rounded-md transition-colors ${
                  currentPage === totalPages ? 'opacity-40 cursor-not-allowed' : 'hover:bg-gray-100'
                }`}
                style={{ color: '#9CA3AF' }}
              >
                <ChevronsRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
            </>
          )}
        </div>

        {/* Mobile App Sections */}
        <div>
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div>
                <h2 
                  className="mb-1"
                  style={{ fontSize: getResponsiveFontSize('40px'), fontWeight: 500, color: '#1A1A1A' }}
                >
                  Mobile App Sections
                </h2>
                <p 
                  style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: '#979797' }}
                >
                  Manage all food items based on the sections used in the mobile app.
                </p>
              </div>
              <button
                onClick={() => setShowAddSectionModal(true)}
                className="px-4 py-2 text-white rounded-lg transition-colors text-center whitespace-nowrap"
                style={{ 
                  backgroundColor: '#F94F33', 
                  fontSize: getResponsiveFontSize('18px'), 
                fontWeight: 500 
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#E03E2A'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#F94F33'
                }}
              >
              Add new Section
              </button>
            </div>

          {/* Recommended For You Section */}
          {appSections.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-12">
              <img
                src="/mobile app.png"
                alt="No mobile app sections"
                className="w-[219px] h-[186px] object-contain mb-6 mx-auto max-[1540px]:w-[190px] max-[1540px]:h-[160px] max-[1366px]:w-[170px] max-[1366px]:h-[144px] max-[1025px]:w-[150px] max-[1025px]:h-[127px] max-[768px]:w-[140px] max-[768px]:h-[118px] max-[480px]:w-[130px] max-[480px]:h-[110px]"
              />
              <h3
                className="text-[20px] sm:text-[30px] font-medium mb-2"
                style={{ fontFamily: 'Gabarito, sans-serif', color: '#1A1A1A', fontWeight: 500 }}
              >
                No Mobile App Section added.
              </h3>
              <p
                className="text-[16px] sm:text-[20px] font-normal max-w-md mx-auto"
                style={{ fontFamily: 'Gabarito, sans-serif', color: '#979797', fontWeight: 400 }}
              >
                As soon as you will add mobile app sections, you’ll see them listed here.
              </p>
            </div>
          ) : (
            appSections.map((section) => {
            const sectionItems = foodItems.filter(item => section.items.includes(item.id))
            const sectionItemsPerPage = 4 // Only 4 items per page (1 row)
            const sectionTotalPages = Math.ceil(sectionItems.length / sectionItemsPerPage)
            const currentSectionPage = sectionCurrentPage[section.id] || 1
            const sectionStartIndex = (currentSectionPage - 1) * sectionItemsPerPage
            const sectionEndIndex = sectionStartIndex + sectionItemsPerPage
            const sectionPaginatedItems = sectionItems.slice(sectionStartIndex, sectionEndIndex)
            
            const setSectionPage = (page: number) => {
              setSectionCurrentPage(prev => ({
                ...prev,
                [section.id]: page
              }))
            }
            
            return (
              <div key={section.id}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                  <h3 
                    style={{ fontSize: getResponsiveFontSize('32px'), fontWeight: 500, color: '#1A1A1A' }}
                  >
                    {section.name}
                  </h3>
                <button
                    onClick={() => {
                      setCurrentSectionId(section.id)
                      setShowAddFoodItemModal(true)
                    }}
                    className="px-4 py-2 bg-black text-white rounded-lg transition-colors text-center whitespace-nowrap"
                  style={{ 
                    fontSize: getResponsiveFontSize('18px'), 
                      fontWeight: 500 
                  }}
                  onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#333'
                  }}
                  onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#000'
                  }}
                >
                    Add new Item
                </button>
              </div>

                {/* Food Items Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
                  {sectionPaginatedItems.map((item) => (
                    <div key={item.id} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
                      {/* Food Image */}
                      <div className="w-full mb-3 flex justify-center">
                        <div 
                          className="rounded-full flex items-center justify-center overflow-hidden"
                          style={{ width: '158px', height: '158px', backgroundColor: '#FEE6E6' }}
                        >
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-4xl">🍔</span>
                          )}
                </div>
                      </div>
                      
                      {/* Food Name */}
                <h3 
                        className="mb-1 text-center"
                        style={{ 
                          fontSize: screenWidth <= 480 ? '16px' : screenWidth <= 1025 ? '18px' : screenWidth <= 1540 ? '20px' : '24px', 
                          fontWeight: 600, 
                          color: '#000000' 
                        }}
                >
                        {item.name}
                </h3>
                      
                      {/* Category */}
                      <p 
                        className="text-center mb-2"
                        style={{ fontSize: '20px', fontWeight: 400 }}
                      >
                        <span style={{ color: '#F94F33' }}>Food</span>
                        <span style={{ color: '#000000' }}>/ {item.category}</span>
                      </p>
                      
                      {/* Price */}
                      <p 
                        className="text-center mb-4"
                        style={{ fontSize: '20px', fontWeight: 600, color: '#03081F' }}
                      >
                        PKR {item.price.toLocaleString()}
                      </p>
                      
                      {/* Action Buttons */}
                      <div className="flex justify-center gap-2">
                <button
                          onClick={() => navigate(`/menu/${item.id}`)}
                          className="flex flex-col items-center gap-1"
                          title="View"
                        >
                          <div className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors">
                            <Eye className="w-4 h-4" />
              </div>
                          <span style={{ fontSize: '15.69px', fontWeight: 400, color: '#000000' }}>View</span>
                        </button>
                        <button
                          onClick={() => navigate(`/menu/${item.id}/edit`)}
                          className="flex flex-col items-center gap-1"
                          title="Edit"
                        >
                          <div className="p-2 rounded-lg bg-pink-100 text-pink-600 hover:bg-pink-200 transition-colors">
                            <Pencil className="w-4 h-4" />
                          </div>
                          <span style={{ fontSize: '15.69px', fontWeight: 400, color: '#000000' }}>Edit</span>
                        </button>
                      <button
                        onClick={() => {
                            if (confirm('Are you sure you want to delete this item?')) {
                              const updatedItems = foodItems.filter(i => i.id !== item.id)
                              setFoodItems(updatedItems)
                              localStorage.setItem('foodItems', JSON.stringify(updatedItems))
                              // Also remove from section
                              setAppSections(prev => prev.map(section => ({
                                ...section,
                                items: section.items.filter(id => id !== item.id)
                              })))
                            }
                          }}
                          className="flex flex-col items-center gap-1"
                          title="Delete"
                        >
                          <div className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </div>
                          <span style={{ fontSize: '15.69px', fontWeight: 400, color: '#000000' }}>Delete</span>
                      </button>
                    </div>
                                  </div>
                  ))}
                                </div>

                {/* Pagination - Full pill container like main grid */}
                {sectionTotalPages > 1 && (
                  <div className="flex justify-center mb-6">
                    <div
                      className="inline-flex items-center gap-1 bg-white"
                      style={{
                        borderRadius: '10px',
                        border: '1px solid #D1D5DB',
                        padding: '6px 10px',
                      }}
                    >
                      <button
                        onClick={() => setSectionPage(1)}
                        disabled={currentSectionPage === 1}
                        className={`px-2 py-1 rounded-md transition-colors ${
                          currentSectionPage === 1 ? 'opacity-40 cursor-not-allowed' : 'hover:bg-gray-100'
                        }`}
                        style={{ color: '#9CA3AF' }}
                      >
                        <ChevronsLeft className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => setSectionPage(Math.max(1, currentSectionPage - 1))}
                        disabled={currentSectionPage === 1}
                        className={`px-2 py-1 rounded-md transition-colors ${
                          currentSectionPage === 1 ? 'opacity-40 cursor-not-allowed' : 'hover:bg-gray-100'
                        }`}
                        style={{ color: '#9CA3AF' }}
                      >
                        <ChevronDown className="w-4 h-4 rotate-90" />
                      </button>

                      {Array.from({ length: sectionTotalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => setSectionPage(page)}
                          className="px-3 py-1 rounded-md transition-colors"
                          style={{
                            fontSize: '23.23px',
                            fontWeight: 400,
                            color: '#1A1A1A',
                            backgroundColor: page === currentSectionPage ? '#E3E3E5' : 'transparent',
                          }}
                        >
                          {page}
                        </button>
                      ))}

                      <button
                        onClick={() => setSectionPage(Math.min(sectionTotalPages, currentSectionPage + 1))}
                        disabled={currentSectionPage === sectionTotalPages}
                        className={`px-2 py-1 rounded-md transition-colors ${
                          currentSectionPage === sectionTotalPages ? 'opacity-40 cursor-not-allowed' : 'hover:bg-gray-100'
                        }`}
                        style={{ color: '#9CA3AF' }}
                      >
                        <ChevronDown className="w-4 h-4 -rotate-90" />
                      </button>

                      <button
                        onClick={() => setSectionPage(sectionTotalPages)}
                        disabled={currentSectionPage === sectionTotalPages}
                        className={`px-2 py-1 rounded-md transition-colors ${
                          currentSectionPage === sectionTotalPages ? 'opacity-40 cursor-not-allowed' : 'hover:bg-gray-100'
                        }`}
                        style={{ color: '#9CA3AF' }}
                      >
                        <ChevronsRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
                  </div>
                )
              })
            )}
        </div>
      </div>

      {/* Add Section Modal */}
      {showAddSectionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 
                    className="mb-1"
                    style={{ fontSize: getResponsiveFontSize('34px'), fontWeight: 700, color: '#1A1A1A' }}
                  >
                    Add Section
                  </h2>
                  <p 
                    style={{ fontSize: getResponsiveFontSize('24px'), fontWeight: 400, color: '#7D7D7D' }}
                  >
                    Add your documents here, and you can upload up to 5 files max.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowAddSectionModal(false)
                    setSectionName('')
                    setSelectedItems([])
                    setModalCategoryFilter('All')
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Section Name Input */}
              <div className="mb-6">
                <label 
                  className="block mb-2"
                  style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A' }}
                >
                  Section Name
                </label>
                <input
                  type="text"
                  value={sectionName}
                  onChange={(e) => setSectionName(e.target.value)}
                  placeholder="Enter section Title"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                  style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 400 }}
                />
              </div>

              {/* Choose Products */}
              <div className="mb-6">
                <label 
                  className="block mb-4"
                  style={{ fontSize: getResponsiveFontSize('28px'), fontWeight: 500, color: '#1A1A1A' }}
                >
                  Choose Products
                </label>
                
                {/* Category Filters */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {['All', ...categories].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setModalCategoryFilter(cat)}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        modalCategoryFilter === cat
                          ? 'text-white'
                          : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      }`}
                      style={
                        modalCategoryFilter === cat
                          ? { backgroundColor: '#F94F33', fontSize: '15.4px', fontWeight: 500 }
                          : { fontSize: '15.4px', fontWeight: 500 }
                      }
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Products Table */}
                <div 
                  className="border border-gray-200 rounded-lg overflow-hidden max-h-96 overflow-y-auto custom-scrollbar"
                  style={{
                    overflowX: screenWidth <= 650 ? 'auto' : 'hidden'
                  }}
                >
                  <table 
                    className="w-full"
                    style={{
                      minWidth: screenWidth <= 650 ? '600px' : '100%'
                    }}
                  >
                    <thead>
                      <tr style={{ backgroundColor: '#F7F7F7', borderBottom: '1px solid #E3E3E3' }}>
                        <th className="text-left py-3 px-4" style={{ whiteSpace: 'nowrap' }}>
                          <input 
                            type="checkbox" 
                            className="rounded"
                            checked={modalFilteredItems.length > 0 && modalFilteredItems.every(item => selectedItems.includes(item.id))}
                            onChange={handleSelectAll}
                          />
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900" style={{ whiteSpace: 'nowrap' }}>Items</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900" style={{ whiteSpace: 'nowrap' }}>Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900" style={{ whiteSpace: 'nowrap' }}>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {modalFilteredItems.map((item) => (
                        <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4" style={{ whiteSpace: 'nowrap' }}>
                            <input
                              type="checkbox"
                              checked={selectedItems.includes(item.id)}
                              onChange={() => toggleItemSelection(item.id)}
                              className="rounded"
                            />
                          </td>
                          <td className="py-3 px-4" style={{ whiteSpace: 'nowrap' }}>
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center flex-shrink-0 overflow-hidden">
                                {item.image ? (
                                  <img 
                                    src={item.image} 
                                    alt={item.name} 
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <span className="text-xs">🍔</span>
                                )}
                              </div>
                              <span className="text-gray-900">{item.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-gray-900" style={{ whiteSpace: 'nowrap' }}>{item.category}</td>
                          <td className="py-3 px-4 text-gray-900" style={{ whiteSpace: 'nowrap' }}>Rs. {item.price.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowAddSectionModal(false)
                    setSectionName('')
                    setSelectedItems([])
                    setModalCategoryFilter('All')
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 400 }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddSection}
                  className="px-4 py-2 text-white rounded-lg transition-colors"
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
          </div>
        </div>
      )}

      {/* Add Food Item Modal */}
      {showAddFoodItemModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="p-8 sm:p-10">
              {/* Modal Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 
                    className="mb-1"
                    style={{ fontSize: getResponsiveFontSize('34px'), fontWeight: 700, color: '#1A1A1A' }}
                  >
                    Add Food Item
                  </h2>
                  <p 
                    style={{ fontSize: getResponsiveFontSize('24px'), fontWeight: 400, color: '#7D7D7D' }}
                  >
                    You can update all the detail related to food.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowAddFoodItemModal(false)
                    setFormData({ name: '', category: '', description: '', price: '', image: '' })
                    setMainComponents([])
                    setIngredients([])
                    setComponentName('')
                    setCurrentSectionId(null)
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Add Form */}
              <form onSubmit={handleAddFoodItem}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div>
                      <label 
                        className="block mb-2"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A' }}
                      >
                        Food name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter Food name"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: formData.name ? '#1A1A1A' : '#979797' }}
                        required
                      />
                    </div>
                    <div>
                      <label 
                        className="block mb-2"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A' }}
                      >
                        Category
                      </label>
                      <div className="relative">
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none pr-10"
                          style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: formData.category ? '#1A1A1A' : '#979797' }}
                          required
                        >
                          <option value="" disabled>Select Category</option>
                          {categories.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black pointer-events-none" />
                      </div>
                    </div>
                    <div>
                      <label 
                        className="block mb-2"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A' }}
                      >
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Product Description"
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: formData.description ? '#1A1A1A' : '#979797' }}
                      />
                    </div>
                  </div>
                  {/* Right Column */}
                  <div className="space-y-4">
                    <div>
                      <label 
                        className="block mb-2"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A' }}
                      >
                        Price
                      </label>
                      <input
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        placeholder="Enter Price"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: formData.price ? '#1A1A1A' : '#979797' }}
                        required
                      />
                    </div>
                    <div>
                      <label 
                        className="block mb-2"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A' }}
                      >
                        Food Image
                      </label>
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg cursor-pointer flex items-center gap-2 hover:bg-gray-50"
                      >
                        {formData.image ? (
                          <img src={formData.image} alt="Food" className="w-8 h-8 object-cover rounded" />
                        ) : (
                          <FontAwesomeIcon 
                            icon={faCloudArrowUp} 
                            style={{ 
                              color: '#F94F33', 
                              fontSize: '24px', 
                              width: '24px',
                              WebkitTextStroke: '1px #F94F33',
                              WebkitTextFillColor: 'transparent'
                            }} 
                          />
                        )}
                        <span style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: '#979797' }}>Upload Image</span>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFoodImageUpload}
                        className="hidden"
                      />
                    </div>
                  </div>
                </div>

                {/* Main Components Section */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 
                      style={{ fontSize: getResponsiveFontSize('24px'), fontWeight: 600, color: '#1A1A1A' }}
                    >
                      Main Components
                    </h3>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => addMainComponent(false)}
                        className="px-4 py-2 text-white rounded-lg transition-colors"
                        style={{ 
                          backgroundColor: '#F94F33', 
                          fontSize: getResponsiveFontSize('14px'), 
                          fontWeight: 500 
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#E03E2A'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = '#F94F33'
                        }}
                      >
                        Add Field
                      </button>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setShowComponentDropdown(!showComponentDropdown)}
                          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
                          style={{ fontSize: getResponsiveFontSize('14px'), fontWeight: 400 }}
                        >
                          Add Component
                          <ChevronDown className={`w-4 h-4 transition-transform ${showComponentDropdown ? 'rotate-180' : ''}`} />
                        </button>
                        {showComponentDropdown && (
                          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                            <button
                              type="button"
                              onClick={() => {
                                addMainComponent(false)
                              }}
                              className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors"
                              style={{ fontSize: getResponsiveFontSize('14px'), fontWeight: 400 }}
                            >
                              Without Price
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                addMainComponent(true)
                              }}
                              className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors border-t border-gray-200"
                              style={{ fontSize: getResponsiveFontSize('14px'), fontWeight: 400 }}
                            >
                              With Price
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Components Grid */}
                  {mainComponents.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                      {mainComponents.map((component, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                        >
                          <div className="flex-1">
                            <span style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 400, color: '#1A1A1A' }}>
                              {component.name}
                            </span>
                            {component.price !== undefined && (
                              <span className="ml-2" style={{ fontSize: getResponsiveFontSize('14px'), fontWeight: 400, color: '#979797' }}>
                                - PKR {component.price.toLocaleString()}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeMainComponent(index)}
                            className="p-1 hover:bg-gray-100 rounded transition-colors"
                          >
                            <X className="w-4 h-4 text-gray-500" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Component Name Input */}
                  <div className="mb-4">
                    <input
                      type="text"
                      value={componentName}
                      onChange={(e) => setComponentName(e.target.value)}
                      placeholder="Enter component name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 400, color: componentName ? '#1A1A1A' : '#979797' }}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault()
                          addMainComponent()
                        }
                      }}
                    />
                  </div>
                </div>

                {/* Ingredients Section */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 
                      style={{ fontSize: getResponsiveFontSize('24px'), fontWeight: 600, color: '#1A1A1A' }}
                    >
                      Ingredients
                    </h3>
                    <button
                      type="button"
                      onClick={addIngredient}
                      className="px-4 py-2 text-white rounded-lg transition-colors"
                      style={{ 
                        backgroundColor: '#F94F33', 
                        fontSize: getResponsiveFontSize('14px'), 
                        fontWeight: 500 
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#E03E2A'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#F94F33'
                      }}
                    >
                      Add Field
                    </button>
                  </div>
                  
                  {/* Ingredients Input Fields Grid */}
                  {ingredients.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {ingredients.map((ingredient, index) => (
                        <input
                          key={index}
                          type="text"
                          value={ingredient}
                          onChange={(e) => updateIngredient(index, e.target.value)}
                          placeholder="Enter ingredient name"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                          style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 400, color: ingredient ? '#1A1A1A' : '#979797' }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddFoodItemModal(false)
                      setFormData({ name: '', category: '', description: '', price: '', image: '' })
                      setMainComponents([])
                      setIngredients([])
                      setComponentName('')
                      setCurrentSectionId(null)
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 400 }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-white rounded-lg transition-colors"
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
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Edit Food Item Modal */}
      {editingItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 
                    className="mb-1"
                    style={{ fontSize: getResponsiveFontSize('34px'), fontWeight: 700, color: '#1A1A1A' }}
                  >
                    Edit Food Item
                  </h2>
                  <p 
                    style={{ fontSize: getResponsiveFontSize('24px'), fontWeight: 400, color: '#7D7D7D' }}
                  >
                    You can update all the detail related to food.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingItem(null)
                    setEditFormData({ name: '', category: '', description: '', price: '', image: '' })
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Edit Form */}
              <form onSubmit={(e) => { e.preventDefault(); handleUpdateItem(); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div>
                      <label 
                        className="block mb-2"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A' }}
                      >
                        Food name
                      </label>
                      <input
                        type="text"
                        value={editFormData.name}
                        onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                        placeholder="Enter Food name"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: editFormData.name ? '#1A1A1A' : '#979797' }}
                        required
                      />
                    </div>
                    <div>
                      <label 
                        className="block mb-2"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A' }}
                      >
                        Category
                      </label>
                      <div className="relative">
                        <select
                          value={editFormData.category}
                          onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none pr-10"
                          style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: editFormData.category ? '#1A1A1A' : '#979797' }}
                          required
                        >
                          <option value="" disabled>Select Category</option>
                          {categories.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black pointer-events-none" />
                      </div>
                    </div>
                    <div>
                      <label 
                        className="block mb-2"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A' }}
                      >
                        Description
                      </label>
                      <textarea
                        value={editFormData.description}
                        onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                        placeholder="Product Description"
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: editFormData.description ? '#1A1A1A' : '#979797' }}
                      />
                    </div>
                  </div>
                  {/* Right Column */}
                  <div className="space-y-4">
                    <div>
                      <label 
                        className="block mb-2"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A' }}
                      >
                        Price
                      </label>
                      <input
                        type="number"
                        value={editFormData.price}
                        onChange={(e) => setEditFormData({ ...editFormData, price: e.target.value })}
                        placeholder="Enter Price"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: editFormData.price ? '#1A1A1A' : '#979797' }}
                        required
                      />
                    </div>
                    <div>
                      <label 
                        className="block mb-2"
                        style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 500, color: '#1A1A1A' }}
                      >
                        Food Image
                      </label>
                      <div
                        onClick={() => editFileInputRef.current?.click()}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg cursor-pointer flex items-center gap-2 hover:bg-gray-50"
                      >
                        {editFormData.image ? (
                          <img src={editFormData.image} alt="Food" className="w-8 h-8 object-cover rounded" />
                        ) : (
                          <FontAwesomeIcon 
                            icon={faCloudArrowUp} 
                            style={{ 
                              color: '#F94F33', 
                              fontSize: '24px', 
                              width: '24px',
                              WebkitTextStroke: '1px #F94F33',
                              WebkitTextFillColor: 'transparent'
                            }} 
                          />
                        )}
                        <span style={{ fontSize: getResponsiveFontSize('20px'), fontWeight: 400, color: '#979797' }}>Upload Image</span>
                      </div>
                      <input
                        ref={editFileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleEditImageUpload}
                        className="hidden"
                      />
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingItem(null)
                      setEditFormData({ name: '', category: '', description: '', price: '', image: '' })
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    style={{ fontSize: getResponsiveFontSize('16px'), fontWeight: 400 }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-white rounded-lg transition-colors"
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
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Add Category Modal */}
      {showAddCategoryForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex items-start justify-between mb-6">
                <h2 
                  style={{ fontSize: getResponsiveFontSize('34px'), fontWeight: 700, color: '#1A1A1A' }}
                >
                  Add Category
                </h2>
                <button
                  onClick={() => {
                    setShowAddCategoryForm(false)
                    setNewCategoryName('')
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Category Name Input */}
              <div className="mb-6">
                <label 
                  className="block mb-2"
                  style={{ fontSize: getResponsiveFontSize('28px'), fontWeight: 500, color: '#1A1A1A' }}
                >
                  Category Name
                </label>
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Enter category name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                  style={{ 
                    fontSize: getResponsiveFontSize('20px'), 
                    fontWeight: 400,
                    color: newCategoryName ? '#1A1A1A' : '#979797'
                  }}
                />
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddCategoryForm(false)
                    setNewCategoryName('')
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  style={{ fontSize: getResponsiveFontSize('18px'), fontWeight: 400 }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddCategory}
                  className="px-4 py-2 text-white rounded-lg transition-colors"
                  style={{ 
                    backgroundColor: '#F94F33', 
                    fontSize: getResponsiveFontSize('18px'), 
                    fontWeight: 400 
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
