'use client'

import { useState, useMemo } from 'react'
import { 
  Lightbulb,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Target,
  Megaphone,
  Calendar,
  AlertTriangle,
  ChevronRight,
  Loader2,
  CheckCircle2,
  Copy,
  Wand2,
  BarChart3,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { useAuth } from '@/lib/auth-context'
import {
  sampleProducts,
  sampleSales,
  calculateProductPerformance,
  getLowPerformers,
  getTopPerformers,
  ProductWithSales,
} from '@/lib/business-data'
import { getUpcomingEvents } from '@/lib/marketing-data'

interface AIRecommendation {
  id: string
  type: 'low-performer' | 'seasonal' | 'trend' | 'opportunity'
  priority: 'high' | 'medium' | 'low'
  title: string
  description: string
  products: ProductWithSales[]
  suggestedActions: string[]
  potentialImpact: string
  relatedEvent?: string
}

// Generate AI-style recommendations based on product data
function generateRecommendations(
  products: ProductWithSales[],
  industry: string
): AIRecommendation[] {
  const lowPerformers = getLowPerformers(products, 3)
  const topPerformers = getTopPerformers(products, 2)
  const upcomingEvents = getUpcomingEvents(3)
  
  const recommendations: AIRecommendation[] = []
  
  // Low performer recommendations
  if (lowPerformers.length > 0) {
    recommendations.push({
      id: 'rec-low-1',
      type: 'low-performer',
      priority: 'high',
      title: 'Boost Underperforming Products',
      description: `Your ${lowPerformers.map(p => p.name).join(' and ')} products are showing lower than average sales. A targeted marketing campaign could increase visibility and drive sales.`,
      products: lowPerformers,
      suggestedActions: [
        'Create discount promotion (15-25% off)',
        'Launch social media spotlight campaign',
        'Bundle with top-selling products',
        'Add customer testimonials and reviews',
        'Create urgency with limited-time offers',
      ],
      potentialImpact: '+35-50% sales increase within 30 days',
    })
  }
  
  // Seasonal recommendation
  if (upcomingEvents.length > 0) {
    const nextEvent = upcomingEvents[0]
    recommendations.push({
      id: 'rec-seasonal-1',
      type: 'seasonal',
      priority: 'medium',
      title: `Prepare for ${nextEvent.name}`,
      description: `${nextEvent.name} is approaching! This is a great opportunity to create themed marketing content that resonates with your ${industry} audience.`,
      products: products.slice(0, 3),
      suggestedActions: nextEvent.marketingTips,
      potentialImpact: '+20-40% engagement during the event period',
      relatedEvent: nextEvent.name,
    })
  }
  
  // Trend-based recommendation
  const decliningProducts = products.filter(p => p.salesTrend === 'down')
  if (decliningProducts.length > 0) {
    recommendations.push({
      id: 'rec-trend-1',
      type: 'trend',
      priority: 'high',
      title: 'Address Declining Sales Trends',
      description: `${decliningProducts.length} product(s) are showing declining sales trends. Early intervention can help reverse this pattern before it impacts overall revenue.`,
      products: decliningProducts.slice(0, 3),
      suggestedActions: [
        'Analyze competitor pricing and adjust if needed',
        'Refresh product descriptions and images',
        'Run targeted retargeting ads to past customers',
        'Offer loyalty rewards for repeat purchases',
        'Gather customer feedback to identify issues',
      ],
      potentialImpact: 'Prevent potential 20-30% revenue loss',
    })
  }
  
  // Opportunity recommendation
  if (topPerformers.length > 0) {
    recommendations.push({
      id: 'rec-opportunity-1',
      type: 'opportunity',
      priority: 'medium',
      title: 'Maximize Top Performer Potential',
      description: `Your best-selling products have momentum! Double down on what&apos;s working to maximize revenue during peak performance.`,
      products: topPerformers,
      suggestedActions: [
        'Increase ad spend on top performers',
        'Create product bundles and upsells',
        'Launch referral program for loyal customers',
        'Expand to new marketing channels',
        'Collect success stories and case studies',
      ],
      potentialImpact: '+15-25% additional revenue from existing success',
    })
  }
  
  return recommendations
}

export default function RecommendationsPage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('all')
  const [generatingCaption, setGeneratingCaption] = useState<string | null>(null)
  const [generatedCaptions, setGeneratedCaptions] = useState<Record<string, string>>({})
  const [copiedId, setCopiedId] = useState<string | null>(null)
  
  // Calculate product performance
  const productsWithSales = useMemo(() => {
    return calculateProductPerformance(sampleProducts, sampleSales)
  }, [])
  
  // Generate recommendations
  const recommendations = useMemo(() => {
    return generateRecommendations(
      productsWithSales,
      user?.industry || 'E-commerce & Retail'
    )
  }, [productsWithSales, user?.industry])
  
  // Filter by tab
  const filteredRecommendations = useMemo(() => {
    if (activeTab === 'all') return recommendations
    return recommendations.filter(r => r.type === activeTab)
  }, [recommendations, activeTab])
  
  // Metrics
  const lowPerformerCount = productsWithSales.filter(p => p.performanceScore < 40).length
  const decliningCount = productsWithSales.filter(p => p.salesTrend === 'down').length
  const avgPerformance = Math.round(
    productsWithSales.reduce((sum, p) => sum + p.performanceScore, 0) / productsWithSales.length
  )
  
  const handleGenerateCaption = async (recId: string, productName: string) => {
    setGeneratingCaption(recId)
    
    // Simulate AI generation (replace with actual API call when Groq is connected)
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const captions = [
      `Discover ${productName} - the perfect addition to your lifestyle! Limited time offer: Get 20% off today. Shop now and experience the difference. #Marketing #Sales`,
      `Looking for quality? ${productName} delivers excellence in every detail. Join thousands of satisfied customers. Order yours today! #BusinessGrowth`,
      `Transform your experience with ${productName}. Premium quality, unbeatable value. Use code SAVE20 for exclusive savings! #SpecialOffer`,
    ]
    
    setGeneratedCaptions({
      ...generatedCaptions,
      [recId]: captions[Math.floor(Math.random() * captions.length)]
    })
    setGeneratingCaption(null)
  }
  
  const handleCopyCaption = (recId: string) => {
    const caption = generatedCaptions[recId]
    if (caption) {
      navigator.clipboard.writeText(caption)
      setCopiedId(recId)
      setTimeout(() => setCopiedId(null), 2000)
    }
  }
  
  const getPriorityColor = (priority: AIRecommendation['priority']) => {
    switch (priority) {
      case 'high': return 'bg-red-500/10 text-red-500'
      case 'medium': return 'bg-yellow-500/10 text-yellow-500'
      case 'low': return 'bg-green-500/10 text-green-500'
    }
  }
  
  const getTypeIcon = (type: AIRecommendation['type']) => {
    switch (type) {
      case 'low-performer': return <TrendingDown className="w-5 h-5" />
      case 'seasonal': return <Calendar className="w-5 h-5" />
      case 'trend': return <BarChart3 className="w-5 h-5" />
      case 'opportunity': return <TrendingUp className="w-5 h-5" />
    }
  }
  
  const getTypeColor = (type: AIRecommendation['type']) => {
    switch (type) {
      case 'low-performer': return 'text-red-500 bg-red-500/10'
      case 'seasonal': return 'text-blue-500 bg-blue-500/10'
      case 'trend': return 'text-yellow-500 bg-yellow-500/10'
      case 'opportunity': return 'text-green-500 bg-green-500/10'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">AI Insights</h1>
              <p className="text-muted-foreground">
                Smart recommendations to boost your marketing performance
              </p>
            </div>
          </div>
        </div>
        
        <Button className="bg-primary hover:bg-primary/90">
          <Sparkles className="w-4 h-4 mr-2" />
          Refresh Insights
        </Button>
      </div>
      
      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              AI Recommendations
            </CardTitle>
            <Lightbulb className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{recommendations.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Actionable insights ready
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Products Need Attention
            </CardTitle>
            <AlertTriangle className="w-4 h-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">{lowPerformerCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Low performance score
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Declining Trends
            </CardTitle>
            <TrendingDown className="w-4 h-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500">{decliningCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Products trending down
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Overall Health
            </CardTitle>
            <Target className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{avgPerformance}/100</div>
            <Progress value={avgPerformance} className="h-1.5 mt-2" />
          </CardContent>
        </Card>
      </div>
      
      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All Insights</TabsTrigger>
          <TabsTrigger value="low-performer">Low Performers</TabsTrigger>
          <TabsTrigger value="trend">Trends</TabsTrigger>
          <TabsTrigger value="seasonal">Seasonal</TabsTrigger>
          <TabsTrigger value="opportunity">Opportunities</TabsTrigger>
        </TabsList>
      </Tabs>
      
      {/* Recommendations */}
      <div className="space-y-6">
        {filteredRecommendations.map((rec) => (
          <Card key={rec.id} className="bg-card/50 border-border overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                    getTypeColor(rec.type)
                  )}>
                    {getTypeIcon(rec.type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <CardTitle className="text-lg">{rec.title}</CardTitle>
                      <Badge className={cn(getPriorityColor(rec.priority), "text-xs capitalize")}>
                        {rec.priority} priority
                      </Badge>
                    </div>
                    <CardDescription className="text-sm">
                      {rec.description}
                    </CardDescription>
                    {rec.relatedEvent && (
                      <Badge variant="outline" className="mt-2">
                        <Calendar className="w-3 h-3 mr-1" />
                        {rec.relatedEvent}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Affected Products */}
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Affected Products</h4>
                <div className="flex flex-wrap gap-2">
                  {rec.products.map(product => (
                    <div 
                      key={product.id}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary"
                    >
                      <span className="text-sm font-medium">{product.name}</span>
                      <Badge className={cn(
                        "text-xs",
                        product.performanceScore >= 70 ? 'bg-green-500/10 text-green-500' :
                        product.performanceScore >= 40 ? 'bg-yellow-500/10 text-yellow-500' :
                        'bg-red-500/10 text-red-500'
                      )}>
                        {product.performanceScore}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Suggested Actions */}
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Suggested Actions</h4>
                <ul className="space-y-2">
                  {rec.suggestedActions.map((action, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <ChevronRight className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span className="text-foreground">{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Potential Impact */}
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
                <div className="flex items-center gap-2 text-primary">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">Potential Impact</span>
                </div>
                <p className="text-lg font-semibold text-foreground mt-1">{rec.potentialImpact}</p>
              </div>
              
              {/* AI Caption Generator */}
              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Wand2 className="w-4 h-4" />
                    AI-Generated Marketing Caption
                  </h4>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleGenerateCaption(rec.id, rec.products[0]?.name || 'Product')}
                    disabled={generatingCaption === rec.id}
                  >
                    {generatingCaption === rec.id ? (
                      <>
                        <Loader2 className="w-3 h-3 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3 mr-2" />
                        Generate Caption
                      </>
                    )}
                  </Button>
                </div>
                
                {generatedCaptions[rec.id] && (
                  <div className="p-3 rounded-lg bg-secondary/50 relative group">
                    <p className="text-sm text-foreground pr-8">{generatedCaptions[rec.id]}</p>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => handleCopyCaption(rec.id)}
                    >
                      {copiedId === rec.id ? (
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
            
            <CardFooter className="bg-secondary/30 border-t border-border">
              <div className="flex items-center justify-between w-full">
                <p className="text-xs text-muted-foreground">
                  Based on analysis of {rec.products.length} products
                </p>
                <Button className="bg-primary hover:bg-primary/90">
                  <Megaphone className="w-4 h-4 mr-2" />
                  Create Campaign
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {filteredRecommendations.length === 0 && (
        <div className="text-center py-12">
          <Lightbulb className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-1">No recommendations in this category</h3>
          <p className="text-muted-foreground">
            Check other categories or refresh insights for new recommendations
          </p>
        </div>
      )}
    </div>
  )
}
