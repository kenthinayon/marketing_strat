'use client'

// Product & Sales Types
export interface Product {
  id: string
  name: string
  category: string
  price: number
  cost: number
  description: string
  imageUrl?: string
  createdAt: Date
}

export interface SalesRecord {
  id: string
  productId: string
  quantity: number
  revenue: number
  date: Date
}

export interface ProductWithSales extends Product {
  totalSales: number
  totalRevenue: number
  totalProfit: number
  salesTrend: 'up' | 'down' | 'stable'
  performanceScore: number // 0-100
  monthlySales: { month: string; sales: number; revenue: number }[]
}

// Campaign Types
export interface Campaign {
  id: string
  name: string
  description: string
  status: 'draft' | 'scheduled' | 'active' | 'paused' | 'completed'
  type: 'promotion' | 'awareness' | 'launch' | 'seasonal' | 'clearance'
  targetProducts: string[] // Product IDs
  startDate: Date
  endDate: Date
  budget: number
  spent: number
  channels: ('social' | 'email' | 'ads' | 'website')[]
  goals: {
    targetSalesIncrease: number // percentage
    targetReach: number
  }
  results?: {
    actualSalesIncrease: number
    reach: number
    conversions: number
    roi: number
  }
  createdAt: Date
}

// Sample Products Data
export const sampleProducts: Product[] = [
  {
    id: 'prod-001',
    name: 'Premium Wireless Headphones',
    category: 'Electronics',
    price: 199.99,
    cost: 85.00,
    description: 'High-quality wireless headphones with noise cancellation',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'prod-002',
    name: 'Organic Coffee Blend',
    category: 'Food & Beverage',
    price: 24.99,
    cost: 8.50,
    description: 'Premium organic coffee beans from Colombia',
    createdAt: new Date('2024-02-01'),
  },
  {
    id: 'prod-003',
    name: 'Fitness Tracker Pro',
    category: 'Electronics',
    price: 149.99,
    cost: 62.00,
    description: 'Advanced fitness tracker with heart rate monitoring',
    createdAt: new Date('2024-01-20'),
  },
  {
    id: 'prod-004',
    name: 'Eco-Friendly Water Bottle',
    category: 'Lifestyle',
    price: 34.99,
    cost: 12.00,
    description: 'Sustainable stainless steel water bottle',
    createdAt: new Date('2024-03-01'),
  },
  {
    id: 'prod-005',
    name: 'Smart Home Hub',
    category: 'Electronics',
    price: 129.99,
    cost: 55.00,
    description: 'Central hub for all smart home devices',
    createdAt: new Date('2024-02-15'),
  },
  {
    id: 'prod-006',
    name: 'Artisan Chocolate Box',
    category: 'Food & Beverage',
    price: 45.99,
    cost: 18.00,
    description: 'Handcrafted luxury chocolate assortment',
    createdAt: new Date('2024-01-10'),
  },
  {
    id: 'prod-007',
    name: 'Yoga Mat Premium',
    category: 'Fitness',
    price: 79.99,
    cost: 28.00,
    description: 'Extra-thick premium yoga mat with alignment guides',
    createdAt: new Date('2024-03-15'),
  },
  {
    id: 'prod-008',
    name: 'LED Desk Lamp',
    category: 'Home Office',
    price: 89.99,
    cost: 35.00,
    description: 'Adjustable LED desk lamp with wireless charging',
    createdAt: new Date('2024-02-20'),
  },
]

// Generate sample sales data
function generateSalesData(): SalesRecord[] {
  const sales: SalesRecord[] = []
  const today = new Date()
  
  sampleProducts.forEach(product => {
    // Generate sales for the last 6 months
    for (let monthsAgo = 0; monthsAgo < 6; monthsAgo++) {
      const month = new Date(today.getFullYear(), today.getMonth() - monthsAgo, 1)
      
      // Different products have different sales patterns
      let baseSales = 0
      switch (product.id) {
        case 'prod-001': baseSales = 45 + Math.floor(Math.random() * 20); break // High seller
        case 'prod-002': baseSales = 120 + Math.floor(Math.random() * 40); break // Best seller
        case 'prod-003': baseSales = 35 + Math.floor(Math.random() * 15); break // Good seller
        case 'prod-004': baseSales = 8 + Math.floor(Math.random() * 5); break // Low seller
        case 'prod-005': baseSales = 25 + Math.floor(Math.random() * 10); break // Medium seller
        case 'prod-006': baseSales = 5 + Math.floor(Math.random() * 3); break // Lowest seller
        case 'prod-007': baseSales = 12 + Math.floor(Math.random() * 8); break // Low-medium
        case 'prod-008': baseSales = 18 + Math.floor(Math.random() * 7); break // Medium
        default: baseSales = 20 + Math.floor(Math.random() * 10)
      }
      
      // Add seasonal variation
      const monthNum = month.getMonth()
      if (monthNum === 11 || monthNum === 0) baseSales *= 1.5 // Holiday boost
      if (monthNum === 6 || monthNum === 7) baseSales *= 0.8 // Summer slump
      
      sales.push({
        id: `sale-${product.id}-${monthsAgo}`,
        productId: product.id,
        quantity: Math.floor(baseSales),
        revenue: Math.floor(baseSales) * product.price,
        date: month,
      })
    }
  })
  
  return sales
}

export const sampleSales = generateSalesData()

// Calculate product performance
export function calculateProductPerformance(products: Product[], sales: SalesRecord[]): ProductWithSales[] {
  return products.map(product => {
    const productSales = sales.filter(s => s.productId === product.id)
    const totalQuantity = productSales.reduce((sum, s) => sum + s.quantity, 0)
    const totalRevenue = productSales.reduce((sum, s) => sum + s.revenue, 0)
    const totalProfit = totalRevenue - (totalQuantity * product.cost)
    
    // Calculate trend (compare last 2 months)
    const sortedSales = [...productSales].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    
    let salesTrend: 'up' | 'down' | 'stable' = 'stable'
    if (sortedSales.length >= 2) {
      const recentMonth = sortedSales[0]?.quantity || 0
      const previousMonth = sortedSales[1]?.quantity || 0
      if (recentMonth > previousMonth * 1.1) salesTrend = 'up'
      else if (recentMonth < previousMonth * 0.9) salesTrend = 'down'
    }
    
    // Calculate performance score (0-100)
    const avgMonthlySales = totalQuantity / Math.max(productSales.length, 1)
    const profitMargin = (product.price - product.cost) / product.price
    const performanceScore = Math.min(100, Math.floor(
      (avgMonthlySales * 2) + (profitMargin * 50) + (salesTrend === 'up' ? 20 : salesTrend === 'down' ? -10 : 5)
    ))
    
    // Monthly breakdown
    const monthlySales = productSales.map(s => ({
      month: new Date(s.date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      sales: s.quantity,
      revenue: s.revenue,
    })).sort((a, b) => {
      const dateA = new Date(a.month)
      const dateB = new Date(b.month)
      return dateA.getTime() - dateB.getTime()
    })
    
    return {
      ...product,
      totalSales: totalQuantity,
      totalRevenue,
      totalProfit,
      salesTrend,
      performanceScore,
      monthlySales,
    }
  })
}

// Sample Campaigns Data
export const sampleCampaigns: Campaign[] = [
  {
    id: 'camp-001',
    name: 'Summer Sale Spectacular',
    description: 'Major summer clearance event with up to 40% off selected items',
    status: 'completed',
    type: 'seasonal',
    targetProducts: ['prod-004', 'prod-006', 'prod-007'],
    startDate: new Date('2024-06-01'),
    endDate: new Date('2024-06-30'),
    budget: 5000,
    spent: 4750,
    channels: ['social', 'email', 'ads'],
    goals: {
      targetSalesIncrease: 30,
      targetReach: 50000,
    },
    results: {
      actualSalesIncrease: 28,
      reach: 47500,
      conversions: 342,
      roi: 185,
    },
    createdAt: new Date('2024-05-20'),
  },
  {
    id: 'camp-002',
    name: 'New Product Launch: Fitness Tracker Pro',
    description: 'Launch campaign for the new Fitness Tracker Pro with early-bird pricing',
    status: 'completed',
    type: 'launch',
    targetProducts: ['prod-003'],
    startDate: new Date('2024-01-20'),
    endDate: new Date('2024-02-20'),
    budget: 8000,
    spent: 7800,
    channels: ['social', 'email', 'ads', 'website'],
    goals: {
      targetSalesIncrease: 0, // New product
      targetReach: 100000,
    },
    results: {
      actualSalesIncrease: 0,
      reach: 125000,
      conversions: 520,
      roi: 245,
    },
    createdAt: new Date('2024-01-10'),
  },
  {
    id: 'camp-003',
    name: 'Coffee Lovers Week',
    description: 'Promote our premium coffee blend with special bundles',
    status: 'active',
    type: 'promotion',
    targetProducts: ['prod-002'],
    startDate: new Date('2024-10-01'),
    endDate: new Date('2024-10-15'),
    budget: 3000,
    spent: 1200,
    channels: ['social', 'email'],
    goals: {
      targetSalesIncrease: 25,
      targetReach: 30000,
    },
    createdAt: new Date('2024-09-25'),
  },
  {
    id: 'camp-004',
    name: 'Boost Low Performers',
    description: 'Marketing push for underperforming products to increase visibility',
    status: 'scheduled',
    type: 'awareness',
    targetProducts: ['prod-004', 'prod-006'],
    startDate: new Date('2024-11-01'),
    endDate: new Date('2024-11-30'),
    budget: 4000,
    spent: 0,
    channels: ['social', 'ads'],
    goals: {
      targetSalesIncrease: 50,
      targetReach: 40000,
    },
    createdAt: new Date('2024-10-15'),
  },
]

// Analytics helpers
export function getTopPerformers(products: ProductWithSales[], count: number = 3): ProductWithSales[] {
  return [...products]
    .sort((a, b) => b.performanceScore - a.performanceScore)
    .slice(0, count)
}

export function getLowPerformers(products: ProductWithSales[], count: number = 3): ProductWithSales[] {
  return [...products]
    .sort((a, b) => a.performanceScore - b.performanceScore)
    .slice(0, count)
}

export function getTotalMetrics(products: ProductWithSales[]) {
  return {
    totalRevenue: products.reduce((sum, p) => sum + p.totalRevenue, 0),
    totalProfit: products.reduce((sum, p) => sum + p.totalProfit, 0),
    totalSales: products.reduce((sum, p) => sum + p.totalSales, 0),
    avgPerformance: products.reduce((sum, p) => sum + p.performanceScore, 0) / products.length,
  }
}

export function getCampaignMetrics(campaigns: Campaign[]) {
  const completed = campaigns.filter(c => c.status === 'completed')
  const active = campaigns.filter(c => c.status === 'active')
  
  return {
    totalCampaigns: campaigns.length,
    activeCampaigns: active.length,
    completedCampaigns: completed.length,
    totalBudget: campaigns.reduce((sum, c) => sum + c.budget, 0),
    totalSpent: campaigns.reduce((sum, c) => sum + c.spent, 0),
    avgROI: completed.length > 0 
      ? completed.reduce((sum, c) => sum + (c.results?.roi || 0), 0) / completed.length 
      : 0,
  }
}

// Product categories for filtering
export const productCategories = [
  'All Categories',
  'Electronics',
  'Food & Beverage',
  'Lifestyle',
  'Fitness',
  'Home Office',
]

// Campaign types
export const campaignTypes = [
  { value: 'promotion', label: 'Promotion' },
  { value: 'awareness', label: 'Brand Awareness' },
  { value: 'launch', label: 'Product Launch' },
  { value: 'seasonal', label: 'Seasonal' },
  { value: 'clearance', label: 'Clearance Sale' },
]

// Campaign status colors
export const campaignStatusColors: Record<Campaign['status'], string> = {
  draft: 'bg-muted text-muted-foreground',
  scheduled: 'bg-blue-500/10 text-blue-500',
  active: 'bg-green-500/10 text-green-500',
  paused: 'bg-yellow-500/10 text-yellow-500',
  completed: 'bg-primary/10 text-primary',
}

// Campaign channels
export const campaignChannels = [
  { value: 'social', label: 'Social Media', icon: 'Share2' },
  { value: 'email', label: 'Email Marketing', icon: 'Mail' },
  { value: 'ads', label: 'Paid Ads', icon: 'Megaphone' },
  { value: 'website', label: 'Website', icon: 'Globe' },
]
