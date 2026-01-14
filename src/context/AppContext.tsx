import { createContext, useContext, useState, ReactNode } from 'react'

export interface Order {
  id: string
  items: string
  status: 'Preparing' | 'Delivering' | 'Cancelled' | 'Delivered' | 'Pickup'
  customerName: string
  orderNumber: string
  amount: number
  createdAt: Date
  deliveryFee?: number
  tip?: number
  location?: string
  imageUrl?: string
  reviewRating?: number // 1-5 star rating
}

export interface StaffMember {
  id: string
  name: string
  location: string
  role: string
  profilePic?: string
  phone?: string
  email?: string
  address?: string
  status?: string
}

export interface Customer {
  id: string
  name: string
  orders: number
  membership: 'Gold Members' | 'Silver Members' | 'Bronze Members'
  totalSpent: number
  profilePic?: string
  phone?: string
  address?: string
  email?: string
  reviewRating?: number // 1-5 star rating
}

interface AppContextType {
  orders: Order[]
  staff: StaffMember[]
  customers: Customer[]
  addOrder: (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => void
  updateOrderStatus: (id: string, status: Order['status']) => void
  deleteOrder: (id: string) => void
  addStaff: (staff: Omit<StaffMember, 'id'>) => void
  updateStaff: (id: string, staff: Partial<StaffMember>) => void
  deleteStaff: (id: string) => void
  addCustomer: (customer: Omit<Customer, 'id'>) => void
  updateCustomer: (id: string, customer: Partial<Customer>) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  // Mock food images mapping
  const foodImages: Record<string, string> = {
    'Shawarma': 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=200&fit=crop',
    'Hummus': 'https://images.unsplash.com/photo-1615874959471-d37b3db57a9c?w=200&h=200&fit=crop',
    'Hummus with Shawarma Chicken': 'https://images.unsplash.com/photo-1615874959471-d37b3db57a9c?w=200&h=200&fit=crop',
    'Fattoush Salad': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop',
    'Masala Fries': 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200&h=200&fit=crop',
    'Cheezy Fries': 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200&h=200&fit=crop',
    'Loaded Shawarma Fries': 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200&h=200&fit=crop',
    'Turkish Wrap': 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=200&h=200&fit=crop',
    'Chicken Fatayer': 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=200&fit=crop',
    'Saudi Broast (Quarter)': 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=200&fit=crop',
    'Zaatar Cheese Fatayer': 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=200&fit=crop',
    'Peri Peri Wings (6 pcs)': 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=200&fit=crop',
  }

  const [orders, setOrders] = useState<Order[]>([
    {
      id: '1',
      items: 'Hummus with Shawarma Chicken',
      status: 'Preparing',
      customerName: 'Ali Ahmed',
      orderNumber: '#001',
      amount: 750,
      createdAt: new Date('2025-12-05T19:25:00'),
      location: 'House 112-B, Block C, Johar Town',
      imageUrl: foodImages['Hummus'],
      reviewRating: 5,
    },
    {
      id: '8',
      items: 'Chicken Fatayer',
      status: 'Cancelled',
      customerName: 'Ali Ahmed',
      orderNumber: '#008',
      amount: 450,
      createdAt: new Date('2025-12-04T18:30:00'),
      location: 'House 112-B, Block C, Johar Town',
      imageUrl: foodImages['Shawarma'],
      reviewRating: 5,
    },
    {
      id: '9',
      items: 'Masala Fries',
      status: 'Delivering',
      customerName: 'Ali Ahmed',
      orderNumber: '#009',
      amount: 320,
      createdAt: new Date('2025-12-03T17:15:00'),
      location: 'House 112-B, Block C, Johar Town',
      imageUrl: foodImages['Masala Fries'],
      reviewRating: 4,
    },
    {
      id: '10',
      items: 'Saudi Broast (Quarter)',
      status: 'Preparing',
      customerName: 'Ali Ahmed',
      orderNumber: '#010',
      amount: 550,
      createdAt: new Date('2025-12-02T16:45:00'),
      location: 'House 112-B, Block C, Johar Town',
      imageUrl: foodImages['Shawarma'],
      reviewRating: 3,
    },
    {
      id: '11',
      items: 'Loaded Shawarma Fries',
      status: 'Pickup',
      customerName: 'Ali Ahmed',
      orderNumber: '#011',
      amount: 680,
      createdAt: new Date('2025-12-01T15:20:00'),
      location: 'House 112-B, Block C, Johar Town',
      imageUrl: foodImages['Cheezy Fries'],
      reviewRating: 5,
    },
    {
      id: '12',
      items: 'Zaatar Cheese Fatayer',
      status: 'Delivered',
      customerName: 'Ali Ahmed',
      orderNumber: '#012',
      amount: 420,
      createdAt: new Date('2025-11-30T14:10:00'),
      location: 'House 112-B, Block C, Johar Town',
      imageUrl: foodImages['Shawarma'],
      reviewRating: 5,
    },
    {
      id: '13',
      items: 'Peri Peri Wings (6 pcs)',
      status: 'Delivered',
      customerName: 'Ali Ahmed',
      orderNumber: '#013',
      amount: 650,
      createdAt: new Date('2025-11-29T13:00:00'),
      location: 'House 112-B, Block C, Johar Town',
      imageUrl: foodImages['Shawarma'],
      reviewRating: 5,
    },
    {
      id: '2',
      items: 'Hummus',
      status: 'Cancelled',
      customerName: 'Ayesha Noor',
      orderNumber: '#002',
      amount: 280,
      createdAt: new Date('2025-01-12T11:25:00'),
      location: 'Street 5, House 27, Rehman C.',
      imageUrl: foodImages['Hummus'],
    },
    {
      id: '3',
      items: 'Fattoush Salad',
      status: 'Delivering',
      customerName: 'Hamza Malik',
      orderNumber: '#003',
      amount: 1150,
      createdAt: new Date('2025-01-12T11:25:00'),
      deliveryFee: 50,
      location: 'Al-Madina Residency, Wahdat Road',
      imageUrl: foodImages['Fattoush Salad'],
    },
    {
      id: '4',
      items: 'Masala Fries',
      status: 'Preparing',
      customerName: 'Mariam Ahmed',
      orderNumber: '#004',
      amount: 1600,
      createdAt: new Date('2025-01-12T11:25:00'),
      location: 'House 45, Block H, Phase 1, DHA Lahore',
      imageUrl: foodImages['Masala Fries'],
    },
    {
      id: '5',
      items: 'Cheezy Fries',
      status: 'Pickup',
      customerName: 'Hassan Qureshi',
      orderNumber: '#005',
      amount: 3120,
      createdAt: new Date('2025-01-12T11:25:00'),
      location: '23-G, Canal View Housing Society, Lahore',
      imageUrl: foodImages['Cheezy Fries'],
    },
    {
      id: '6',
      items: 'Turkish Wrap',
      status: 'Delivered',
      customerName: 'Sana Javed',
      orderNumber: '#006',
      amount: 660,
      createdAt: new Date('2025-01-12T11:25:00'),
      deliveryFee: 30,
      tip: 50,
      location: 'Plot 19, Block E, Faisal Town, Lahore',
      imageUrl: foodImages['Turkish Wrap'],
    },
    {
      id: '7',
      items: 'Turkish Wrap',
      status: 'Delivered',
      customerName: 'Sana Javed',
      orderNumber: '#006',
      amount: 660,
      createdAt: new Date('2025-01-12T11:25:00'),
      deliveryFee: 30,
      tip: 50,
      location: 'Shop 14, Ground Floor, City Tower, Lahore',
      imageUrl: foodImages['Turkish Wrap'],
    },
  ])

  const [staff, setStaff] = useState<StaffMember[]>([
    { id: '1', name: 'Arslan Ahmed', location: 'DHA Phase 04', role: 'Manager' },
    { id: '2', name: 'Ali Rizwan', location: 'PIA Road Shawarma Stop', role: 'Manager' },
    { id: '3', name: 'Ali Rizwan', location: 'Lake City', role: 'Manager' },
    { id: '4', name: 'Ali Rizwan', location: 'PIA Road Shawarma Stop', role: 'Manager' },
    { id: '5', name: 'Ali Rizwan', location: 'PIA Road Shawarma Stop', role: 'Manager' },
    { id: '6', name: 'Ahmed Khan', location: 'DHA Phase 04', role: 'Resigned Staff', phone: '03001234567', email: 'ahmed.khan@example.com' },
    { id: '7', name: 'Sara Ali', location: 'PIA Road Shawarma Stop', role: 'Resigned Staff', phone: '03001234568', email: 'sara.ali@example.com' },
    { id: '8', name: 'Hassan Malik', location: 'Lake City', role: 'Resigned Staff', phone: '03001234569', email: 'hassan.malik@example.com' },
    { id: '9', name: 'Fatima Sheikh', location: 'DHA Phase 04', role: 'Resigned Staff', phone: '03001234570', email: 'fatima.sheikh@example.com' },
    { id: '10', name: 'Usman Butt', location: 'PIA Road Shawarma Stop', role: 'Resigned Staff', phone: '03001234571', email: 'usman.butt@example.com' },
  ])

  const [customers, setCustomers] = useState<Customer[]>([
    { 
      id: '1', 
      name: 'Ali Ahmed', 
      orders: 125, 
      membership: 'Gold Members', 
      totalSpent: 45000,
      phone: '03001234567',
      address: 'House 112-B, Block C, Johar Town',
      email: 'ali.ahmed@gmail.com',
      reviewRating: 5
    },
    { 
      id: '2', 
      name: 'Ayesha Noor', 
      orders: 225, 
      membership: 'Gold Members', 
      totalSpent: 36000,
      phone: '03001234567',
      address: 'Street 5, House 27, Rehman Gardens',
      email: 'ayesha.noor@outlook.com',
      reviewRating: 5
    },
    { 
      id: '3', 
      name: 'Hamza Malik', 
      orders: 100, 
      membership: 'Silver Members', 
      totalSpent: 5400,
      phone: '03001234567',
      address: 'Al-Madina Residency, Wahdat Road',
      email: 'hamza.malik@gmail.com',
      reviewRating: 4
    },
    { 
      id: '4', 
      name: 'Mariam Ahmed', 
      orders: 8, 
      membership: 'Bronze Members', 
      totalSpent: 5850,
      phone: '03001234567',
      address: 'House 45, Block H, Phase 1, DHA Lahore',
      email: 'mariam.ahmed@gmail.com',
      reviewRating: 4
    },
    { 
      id: '5', 
      name: 'Hassan Qureshi', 
      orders: 12, 
      membership: 'Bronze Members', 
      totalSpent: 7200,
      phone: '03001234567',
      address: '23-G, Canal View Housing Society, Lahore',
      email: 'hassan.qureshi@outlook.com',
      reviewRating: 4
    },
    { 
      id: '6', 
      name: 'Sana Javed', 
      orders: 13, 
      membership: 'Bronze Members', 
      totalSpent: 6000,
      phone: '03001234567',
      address: 'Plot 19, Block E, Faisal Town, Lahore',
      email: 'sana.javed@gmail.com',
      reviewRating: 4
    },
    { 
      id: '7', 
      name: 'Maryam Khalid', 
      orders: 16, 
      membership: 'Bronze Members', 
      totalSpent: 3450,
      phone: '03001234567',
      address: 'Shop 14, Ground Floor, City Tower, Lahore',
      email: 'Maryam.Khalid@gmail.com',
      reviewRating: 4
    },
  ])

  const addOrder = (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      orderNumber: `#${String(orders.length + 1).padStart(3, '0')}`,
      createdAt: new Date(),
    }
    setOrders([...orders, newOrder])
    
    // Update customer stats
    const customer = customers.find(c => c.name === orderData.customerName)
    if (customer) {
      updateCustomer(customer.id, {
        orders: customer.orders + 1,
        totalSpent: customer.totalSpent + orderData.amount,
      })
    } else {
      // Add new customer
      addCustomer({
        name: orderData.customerName,
        orders: 1,
        membership: 'Bronze Members',
        totalSpent: orderData.amount,
      })
    }
  }

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(orders.map(order => order.id === id ? { ...order, status } : order))
  }

  const deleteOrder = (id: string) => {
    setOrders(orders.filter(order => order.id !== id))
  }

  const addStaff = (staffData: Omit<StaffMember, 'id'>) => {
    const newStaff: StaffMember = {
      ...staffData,
      id: Date.now().toString(),
    }
    setStaff([...staff, newStaff])
  }

  const updateStaff = (id: string, staffData: Partial<StaffMember>) => {
    setStaff(staff.map(s => s.id === id ? { ...s, ...staffData } : s))
  }

  const deleteStaff = (id: string) => {
    setStaff(staff.filter(s => s.id !== id))
  }

  const addCustomer = (customerData: Omit<Customer, 'id'>) => {
    const newCustomer: Customer = {
      ...customerData,
      id: Date.now().toString(),
    }
    setCustomers([...customers, newCustomer])
  }

  const updateCustomer = (id: string, customerData: Partial<Customer>) => {
    setCustomers(customers.map(c => c.id === id ? { ...c, ...customerData } : c))
  }

  return (
    <AppContext.Provider
      value={{
        orders,
        staff,
        customers,
        addOrder,
        updateOrderStatus,
        deleteOrder,
        addStaff,
        updateStaff,
        deleteStaff,
        addCustomer,
        updateCustomer,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
