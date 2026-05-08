'use client'

import { useMemo, useState } from 'react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Package, 
  ShoppingCart,
  Target,
  ArrowUp,
  ArrowDown,
  AlertTriangle,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  sampleProducts,
  sampleSales,
  calculateProductPerformance,
  getTopPerformers,
  getLowPerformers,
  getTotalMetrics,
  productCategories,
} from '@/lib/business-data'

// Chart colors that work with the theme
const CHART_COLORS = {
  primary: '#d4a574',  // Gold
  secondary: '#1a1a1a',
  success: '#22c55e',
  warning: '#eab308',
  danger: '#ef4444',
  muted: '#525252',
}

const PIE_COLORS = ['#d4a574', '#e5b896', '#c49566', '#b38556', '#9a7248']

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('6months')
  const [categoryFilter, setCategoryFilter] = useState('All Categories')
  
  // Calculate product performance
  const productsWithSales = useMemo(() => {
    return calculateProductPerformance(sampleProducts, sampleSales)
  }, [])
  
  // Apply category filter
  const filteredProducts = useMemo(() => {
    if (categoryFilter === 'All Categories') return productsWithSales
    return productsWithSales.filter(p => p.category === categoryFilter)
  }, [productsWithSales, categoryFilter])
  
  // Get metrics
  const metrics = getTotalMetrics(filteredProducts)
  const topPerformers = getTopPerformers(filteredProducts, 3)
  const lowPerformers = getLowPerformers(filteredProducts, 3)
  
  // Prepare chart data - Revenue by product
  const revenueByProductData = filteredProducts
    .sort((a, b) => b.totalRevenue - a.totalRevenue)
    .map(p => ({
      name: p.name.length > 15 ? p.name.substring(0, 15) + '...' : p.name,
      revenue: p.totalRevenue,
      profit: p.totalProfit,
    }))
  
  // Prepare chart data - Monthly trend
  const monthlyTrendData = useMemo(() => {
    const monthlyMap = new Map<string, { revenue: number; sales: number }>()
    
    sampleSales.forEach(sale => {
      const monthKey = new Date(sale.date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
      const existing = monthlyMap.get(monthKey) || { revenue: 0, sales: 0 }
      monthlyMap.set(monthKey, {
        revenue: existing.revenue + sale.revenue,
        sales: existing.sales + sale.quantity,
      })
    })
    
    return Array.from(monthlyMap.entries())
      .map(([month, data]) => ({ month, ...data }))
      .sort((a, b) => {
        const dateA = new Date(a.month)
        const dateB = new Date(b.month)
        return dateA.getTime() - dateB.getTime()
      })
  }, [])
  
  // Prepare chart data - Category distribution
  const categoryDistributionData = useMemo(() => {
    const categoryMap = new Map<string, number>()
    
    filteredProducts.forEach(product => {
      const existing = categoryMap.get(product.category) || 0
      categoryMap.set(product.category, existing + product.totalRevenue)
    })
    
    return Array.from(categoryMap.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [filteredProducts])
  
  // Performance score distribution
  const performanceDistributionData = [
    { name: 'High (70-100)', value: filteredProducts.filter(p => p.performanceScore >= 70).length, fill: CHART_COLORS.success },
    { name: 'Medium (40-69)', value: filteredProducts.filter(p => p.performanceScore >= 40 && p.performanceScore < 70).length, fill: CHART_COLORS.warning },
    { name: 'Low (0-39)', value: filteredProducts.filter(p => p.performanceScore < 40).length, fill: CHART_COLORS.danger },
  ].filter(d => d.value > 0)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Sales Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Track performance, identify trends, and optimize your product mix
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {productCategories.map(category => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Time Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">Last Month</SelectItem>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Revenue
            </CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              ${metrics.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            </div>
            <div className="flex items-center gap-1 mt-1">
              <ArrowUp className="w-3 h-3 text-green-500" />
              <span className="text-xs text-green-500">+12.5%</span>
              <span className="text-xs text-muted-foreground">vs last period</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Profit
            </CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">
              ${metrics.totalProfit.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            </div>
            <div className="flex items-center gap-1 mt-1">
              <ArrowUp className="w-3 h-3 text-green-500" />
              <span className="text-xs text-green-500">+8.3%</span>
              <span className="text-xs text-muted-foreground">profit margin</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Units Sold
            </CardTitle>
            <ShoppingCart className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {metrics.totalSales.toLocaleString()}
            </div>
            <div className="flex items-center gap-1 mt-1">
              <ArrowUp className="w-3 h-3 text-green-500" />
              <span className="text-xs text-green-500">+5.2%</span>
              <span className="text-xs text-muted-foreground">vs last period</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Performance
            </CardTitle>
            <Target className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {Math.round(metrics.avgPerformance)}/100
            </div>
            <div className="flex items-center gap-1 mt-1">
              <Badge className={cn(
                metrics.avgPerformance >= 60 ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'
              )}>
                {metrics.avgPerformance >= 60 ? 'Healthy' : 'Needs Attention'}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Trend */}
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue and sales volume</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                revenue: { label: 'Revenue', color: CHART_COLORS.primary },
                sales: { label: 'Units Sold', color: CHART_COLORS.muted },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyTrendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="month" stroke="#666" fontSize={12} />
                  <YAxis yAxisId="left" stroke="#666" fontSize={12} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                  <YAxis yAxisId="right" orientation="right" stroke="#666" fontSize={12} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    stroke={CHART_COLORS.primary}
                    strokeWidth={2}
                    dot={{ fill: CHART_COLORS.primary, r: 4 }}
                    name="Revenue ($)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="sales"
                    stroke={CHART_COLORS.muted}
                    strokeWidth={2}
                    dot={{ fill: CHART_COLORS.muted, r: 4 }}
                    name="Units Sold"
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        
        {/* Revenue by Product */}
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle>Revenue by Product</CardTitle>
            <CardDescription>Comparison of revenue and profit per product</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                revenue: { label: 'Revenue', color: CHART_COLORS.primary },
                profit: { label: 'Profit', color: CHART_COLORS.success },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueByProductData} layout="vertical" margin={{ top: 5, right: 30, left: 100, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis type="number" stroke="#666" fontSize={12} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                  <YAxis type="category" dataKey="name" stroke="#666" fontSize={11} width={90} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Bar dataKey="revenue" fill={CHART_COLORS.primary} name="Revenue" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="profit" fill={CHART_COLORS.success} name="Profit" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
      
      {/* Charts Row 2 */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Category Distribution */}
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle>Revenue by Category</CardTitle>
            <CardDescription>Distribution across product categories</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, percent }) => `${name.split(' ')[0]} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {categoryDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        {/* Top Performers */}
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <CardTitle>Top Performers</CardTitle>
            </div>
            <CardDescription>Your best-selling products</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topPerformers.map((product, index) => (
              <div key={product.id} className="flex items-center gap-3">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm",
                  index === 0 ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"
                )}>
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.totalSales} units sold</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">
                    ${product.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                  </p>
                  <div className="flex items-center justify-end gap-1">
                    <TrendingUp className="w-3 h-3 text-green-500" />
                    <span className="text-xs text-green-500">{product.performanceScore}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        
        {/* Low Performers - Need Marketing */}
        <Card className="bg-card/50 border-border border-red-500/20">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <CardTitle>Need Marketing Attention</CardTitle>
            </div>
            <CardDescription>Low-performing products that could benefit from campaigns</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {lowPerformers.map((product, index) => (
              <div key={product.id} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center">
                  <TrendingDown className="w-4 h-4 text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.totalSales} units sold</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">
                    ${product.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                  </p>
                  <Badge className="bg-red-500/10 text-red-500 text-xs">
                    Score: {product.performanceScore}
                  </Badge>
                </div>
              </div>
            ))}
            
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">
                Consider creating targeted marketing campaigns for these products to boost visibility and sales.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Performance Overview */}
      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle>Product Performance Overview</CardTitle>
          <CardDescription>
            Distribution of products by performance score across your catalog
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            {performanceDistributionData.map((item) => (
              <div key={item.name} className="flex items-center gap-4">
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold"
                  style={{ backgroundColor: `${item.fill}20`, color: item.fill }}
                >
                  {item.value}
                </div>
                <div>
                  <p className="font-medium text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {((item.value / filteredProducts.length) * 100).toFixed(0)}% of products
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
