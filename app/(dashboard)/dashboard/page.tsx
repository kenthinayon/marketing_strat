'use client'

import { useMemo } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Calendar, 
  Wand2, 
  TrendingUp, 
  Sparkles,
  ArrowRight,
  Clock,
  Package,
  BarChart3,
  Megaphone,
  Lightbulb,
  AlertTriangle,
} from 'lucide-react'
import Link from 'next/link'
import { getUpcomingEvents, getDaysUntilEvent, type MarketingEvent } from '@/lib/marketing-data'
import { 
  sampleProducts, 
  sampleSales, 
  calculateProductPerformance,
  getLowPerformers,
  sampleCampaigns,
  getCampaignMetrics,
} from '@/lib/business-data'

export default function DashboardPage() {
  const { user } = useAuth()
  const upcomingEvents = getUpcomingEvents(4)
  
  // Calculate business metrics
  const productsWithSales = useMemo(() => {
    return calculateProductPerformance(sampleProducts, sampleSales)
  }, [])
  
  const lowPerformers = useMemo(() => getLowPerformers(productsWithSales, 3), [productsWithSales])
  const campaignMetrics = useMemo(() => getCampaignMetrics(sampleCampaigns), [])
  const totalRevenue = productsWithSales.reduce((sum, p) => sum + p.totalRevenue, 0)

  if (!user) return null

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Welcome back, <span className="text-gold-gradient">{user.name.split(' ')[0]}</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            Here&apos;s what&apos;s happening with your marketing today.
          </p>
        </div>
        <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Link href="/dashboard/generate">
            <Wand2 className="w-4 h-4 mr-2" />
            Generate Content
          </Link>
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="premium-card bg-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-lg font-semibold text-foreground">
                  ${totalRevenue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="premium-card bg-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-chart-2/20 to-chart-2/5 flex items-center justify-center">
                <Package className="w-6 h-6 text-chart-2" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Products</p>
                <p className="text-lg font-semibold text-foreground">{sampleProducts.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="premium-card bg-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-500/5 flex items-center justify-center">
                <Megaphone className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Campaigns</p>
                <p className="text-lg font-semibold text-foreground">{campaignMetrics.activeCampaigns}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="premium-card bg-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500/20 to-red-500/5 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Need Attention</p>
                <p className="text-lg font-semibold text-foreground">{lowPerformers.length} products</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Low Performers Alert */}
      {lowPerformers.length > 0 && (
        <Card className="bg-red-500/5 border-red-500/20">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center shrink-0">
                <Lightbulb className="w-6 h-6 text-red-500" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">
                  AI Recommendation: {lowPerformers.length} Products Need Marketing
                </h3>
                <p className="text-muted-foreground text-sm">
                  {lowPerformers.map(p => p.name).join(', ')} are showing lower than average sales. 
                  A targeted campaign could boost their visibility.
                </p>
              </div>
              <Button asChild className="bg-red-500 hover:bg-red-600 text-white shrink-0">
                <Link href="/dashboard/recommendations">
                  View Recommendations
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <Card className="bg-card border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-semibold">Upcoming Marketing Events</CardTitle>
            <Button asChild variant="ghost" size="sm" className="text-primary">
              <Link href="/dashboard/calendar">
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-card border-border/50">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              asChild 
              variant="outline" 
              className="w-full justify-start h-auto py-4 border-border hover:bg-secondary"
            >
              <Link href="/dashboard/generate">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mr-4">
                  <Wand2 className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-foreground">Generate AI Caption</p>
                  <p className="text-sm text-muted-foreground">Create marketing content instantly</p>
                </div>
              </Link>
            </Button>

            <Button 
              asChild 
              variant="outline" 
              className="w-full justify-start h-auto py-4 border-border hover:bg-secondary"
            >
              <Link href="/dashboard/generate?tab=image">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-chart-2/20 to-chart-2/5 flex items-center justify-center mr-4">
                  <Sparkles className="w-5 h-5 text-chart-2" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-foreground">Generate AI Image</p>
                  <p className="text-sm text-muted-foreground">Create stunning visuals</p>
                </div>
              </Link>
            </Button>

            <Button 
              asChild 
              variant="outline" 
              className="w-full justify-start h-auto py-4 border-border hover:bg-secondary"
            >
              <Link href="/dashboard/calendar">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-chart-4/20 to-chart-4/5 flex items-center justify-center mr-4">
                  <Calendar className="w-5 h-5 text-chart-4" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-foreground">View Marketing Calendar</p>
                  <p className="text-sm text-muted-foreground">Plan campaigns around key dates</p>
                </div>
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Marketing Tips */}
      <Card className="bg-gradient-to-br from-primary/10 to-card border-primary/20">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">
                Pro Tip for {user.industry}
              </h3>
              <p className="text-muted-foreground">
                {getIndustryTip(user.industry)}
              </p>
            </div>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground shrink-0">
              <Link href="/dashboard/generate">
                Try It Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function EventCard({ event }: { event: MarketingEvent }) {
  const daysUntil = getDaysUntilEvent(event.date)
  
  const typeColors = {
    holiday: 'bg-primary/20 text-primary',
    season: 'bg-chart-2/20 text-chart-2',
    event: 'bg-chart-4/20 text-chart-4',
    awareness: 'bg-chart-5/20 text-chart-5',
  }

  return (
    <div className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${typeColors[event.type]}`}>
        <Calendar className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-foreground truncate">{event.name}</p>
        <p className="text-sm text-muted-foreground">{event.description}</p>
      </div>
      <div className="text-right shrink-0">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>
            {daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`}
          </span>
        </div>
      </div>
    </div>
  )
}

function getIndustryTip(industry: string): string {
  const tips: Record<string, string> = {
    'E-commerce & Retail': 'Use urgency in your captions - limited time offers and countdown timers can increase conversions by up to 30%.',
    'Food & Beverage': 'Food photography paired with mouth-watering descriptions drives engagement. Try adding sensory words to your captions.',
    'Health & Wellness': 'Share transformation stories and testimonials. Authentic before/after content resonates with health-conscious audiences.',
    'Technology & SaaS': 'Focus on solving pain points in your messaging. Highlight the problem before presenting your solution.',
    'Finance & Banking': 'Build trust through educational content. Tips and insights position you as an authority in financial matters.',
    'Real Estate': 'Virtual tours and neighborhood highlights perform well. Showcase lifestyle, not just properties.',
    'Travel & Hospitality': 'User-generated content builds authenticity. Encourage guests to share their experiences.',
    'Education': 'Break down complex topics into digestible tips. Carousel posts with step-by-step guides drive high engagement.',
    'Beauty & Fashion': 'Behind-the-scenes content and styling tips create connection. Show the personality behind your brand.',
    'Automotive': 'Detail shots and feature highlights work well. Pair with lifestyle imagery showing the vehicle in action.',
    'Entertainment & Media': 'Teasers and sneak peeks build anticipation. Create exclusivity around your content releases.',
    'Professional Services': 'Case studies and client success stories demonstrate value. Share insights that showcase your expertise.',
  }
  
  return tips[industry] || 'Create content that speaks directly to your target audience. Understanding their needs is key to engagement.'
}
