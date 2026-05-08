'use client'

import { useState, useMemo } from 'react'
import { 
  Megaphone, 
  Plus, 
  Search, 
  Calendar,
  DollarSign,
  Target,
  TrendingUp,
  MoreVertical,
  Play,
  Pause,
  Eye,
  Edit,
  Trash2,
  Copy,
  Share2,
  Mail,
  Globe,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import {
  Campaign,
  sampleCampaigns,
  sampleProducts,
  campaignTypes,
  campaignStatusColors,
  campaignChannels,
  getCampaignMetrics,
} from '@/lib/business-data'

const channelIcons: Record<string, React.ElementType> = {
  social: Share2,
  email: Mail,
  ads: Megaphone,
  website: Globe,
}

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(sampleCampaigns)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: '' as Campaign['type'] | '',
    targetProducts: [] as string[],
    startDate: '',
    endDate: '',
    budget: '',
    channels: [] as string[],
    targetSalesIncrease: '',
    targetReach: '',
  })
  
  // Filter campaigns
  const filteredCampaigns = useMemo(() => {
    let result = [...campaigns]
    
    if (searchQuery) {
      result = result.filter(c => 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    
    if (statusFilter !== 'all') {
      result = result.filter(c => c.status === statusFilter)
    }
    
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [campaigns, searchQuery, statusFilter])
  
  // Metrics
  const metrics = getCampaignMetrics(campaigns)
  
  const handleCreateCampaign = () => {
    if (!formData.name || !formData.type || !formData.startDate || !formData.endDate) return
    
    const newCampaign: Campaign = {
      id: `camp-${Date.now()}`,
      name: formData.name,
      description: formData.description,
      type: formData.type as Campaign['type'],
      status: 'draft',
      targetProducts: formData.targetProducts,
      startDate: new Date(formData.startDate),
      endDate: new Date(formData.endDate),
      budget: parseFloat(formData.budget) || 0,
      spent: 0,
      channels: formData.channels as Campaign['channels'],
      goals: {
        targetSalesIncrease: parseFloat(formData.targetSalesIncrease) || 0,
        targetReach: parseFloat(formData.targetReach) || 0,
      },
      createdAt: new Date(),
    }
    
    setCampaigns([newCampaign, ...campaigns])
    setFormData({
      name: '',
      description: '',
      type: '',
      targetProducts: [],
      startDate: '',
      endDate: '',
      budget: '',
      channels: [],
      targetSalesIncrease: '',
      targetReach: '',
    })
    setIsCreateDialogOpen(false)
  }
  
  const handleStatusChange = (campaignId: string, newStatus: Campaign['status']) => {
    setCampaigns(campaigns.map(c => 
      c.id === campaignId ? { ...c, status: newStatus } : c
    ))
  }
  
  const handleDeleteCampaign = (campaignId: string) => {
    setCampaigns(campaigns.filter(c => c.id !== campaignId))
  }
  
  const getStatusIcon = (status: Campaign['status']) => {
    switch (status) {
      case 'active': return <Play className="w-3 h-3" />
      case 'paused': return <Pause className="w-3 h-3" />
      case 'completed': return <CheckCircle2 className="w-3 h-3" />
      case 'scheduled': return <Clock className="w-3 h-3" />
      default: return <AlertCircle className="w-3 h-3" />
    }
  }
  
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    })
  }
  
  const getDaysRemaining = (endDate: Date) => {
    const now = new Date()
    const end = new Date(endDate)
    const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return diff
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Campaigns</h1>
          <p className="text-muted-foreground mt-1">
            Create, manage, and track your marketing campaigns
          </p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              New Campaign
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Campaign</DialogTitle>
              <DialogDescription>
                Set up a marketing campaign to promote your products
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Campaign Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Summer Sale Promotion"
                />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of the campaign goals"
                  rows={2}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Campaign Type</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData({ ...formData, type: value as Campaign['type'] })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {campaignTypes.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="budget">Budget ($)</Label>
                  <Input
                    id="budget"
                    type="number"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    placeholder="5000"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
              </div>
              
              <div className="grid gap-2">
                <Label>Target Products</Label>
                <div className="grid grid-cols-2 gap-2 max-h-[150px] overflow-y-auto p-2 border rounded-lg">
                  {sampleProducts.map(product => (
                    <div key={product.id} className="flex items-center gap-2">
                      <Checkbox
                        id={product.id}
                        checked={formData.targetProducts.includes(product.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setFormData({ ...formData, targetProducts: [...formData.targetProducts, product.id] })
                          } else {
                            setFormData({ ...formData, targetProducts: formData.targetProducts.filter(id => id !== product.id) })
                          }
                        }}
                      />
                      <label htmlFor={product.id} className="text-sm cursor-pointer">
                        {product.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="grid gap-2">
                <Label>Marketing Channels</Label>
                <div className="flex flex-wrap gap-2">
                  {campaignChannels.map(channel => {
                    const Icon = channelIcons[channel.value]
                    const isSelected = formData.channels.includes(channel.value)
                    return (
                      <button
                        key={channel.value}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            setFormData({ ...formData, channels: formData.channels.filter(c => c !== channel.value) })
                          } else {
                            setFormData({ ...formData, channels: [...formData.channels, channel.value] })
                          }
                        }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors",
                          isSelected 
                            ? "bg-primary/10 border-primary text-primary" 
                            : "border-border hover:border-muted-foreground"
                        )}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-sm">{channel.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="targetSalesIncrease">Target Sales Increase (%)</Label>
                  <Input
                    id="targetSalesIncrease"
                    type="number"
                    value={formData.targetSalesIncrease}
                    onChange={(e) => setFormData({ ...formData, targetSalesIncrease: e.target.value })}
                    placeholder="25"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="targetReach">Target Reach</Label>
                  <Input
                    id="targetReach"
                    type="number"
                    value={formData.targetReach}
                    onChange={(e) => setFormData({ ...formData, targetReach: e.target.value })}
                    placeholder="50000"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateCampaign}>Create Campaign</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      
      {/* Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Campaigns
            </CardTitle>
            <Megaphone className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{metrics.totalCampaigns}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {metrics.activeCampaigns} currently active
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Budget
            </CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              ${metrics.totalBudget.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              ${metrics.totalSpent.toLocaleString()} spent
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg. ROI
            </CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">
              {metrics.avgROI.toFixed(0)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              From completed campaigns
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Now
            </CardTitle>
            <Target className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{metrics.activeCampaigns}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Running campaigns
            </p>
          </CardContent>
        </Card>
      </div>
      
      {/* Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search campaigns..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        
        <Tabs value={statusFilter} onValueChange={setStatusFilter} className="w-full md:w-auto">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
            <TabsTrigger value="draft">Draft</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      {/* Campaign Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredCampaigns.map(campaign => {
          const daysRemaining = getDaysRemaining(campaign.endDate)
          const budgetProgress = campaign.budget > 0 ? (campaign.spent / campaign.budget) * 100 : 0
          const targetProducts = sampleProducts.filter(p => campaign.targetProducts.includes(p.id))
          
          return (
            <Card key={campaign.id} className="bg-card/50 border-border hover:border-primary/30 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{campaign.name}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge className={cn(campaignStatusColors[campaign.status], "text-xs")}>
                        {getStatusIcon(campaign.status)}
                        <span className="ml-1 capitalize">{campaign.status}</span>
                      </Badge>
                      <Badge variant="outline" className="text-xs capitalize">
                        {campaign.type}
                      </Badge>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => setSelectedCampaign(campaign)}>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Copy className="w-4 h-4 mr-2" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {campaign.status === 'active' && (
                        <DropdownMenuItem onClick={() => handleStatusChange(campaign.id, 'paused')}>
                          <Pause className="w-4 h-4 mr-2" />
                          Pause
                        </DropdownMenuItem>
                      )}
                      {campaign.status === 'paused' && (
                        <DropdownMenuItem onClick={() => handleStatusChange(campaign.id, 'active')}>
                          <Play className="w-4 h-4 mr-2" />
                          Resume
                        </DropdownMenuItem>
                      )}
                      {campaign.status === 'draft' && (
                        <DropdownMenuItem onClick={() => handleStatusChange(campaign.id, 'scheduled')}>
                          <Calendar className="w-4 h-4 mr-2" />
                          Schedule
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        className="text-destructive focus:text-destructive"
                        onClick={() => handleDeleteCampaign(campaign.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {campaign.description}
                </p>
                
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  <span>{formatDate(campaign.startDate)} - {formatDate(campaign.endDate)}</span>
                  {campaign.status === 'active' && daysRemaining > 0 && (
                    <Badge variant="outline" className="text-xs ml-auto">
                      {daysRemaining} days left
                    </Badge>
                  )}
                </div>
                
                {/* Channels */}
                <div className="flex items-center gap-1">
                  {campaign.channels.map(channel => {
                    const Icon = channelIcons[channel]
                    return (
                      <div key={channel} className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center">
                        <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                      </div>
                    )
                  })}
                </div>
                
                {/* Budget Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Budget</span>
                    <span className="font-medium">
                      ${campaign.spent.toLocaleString()} / ${campaign.budget.toLocaleString()}
                    </span>
                  </div>
                  <Progress value={budgetProgress} className="h-1.5" />
                </div>
                
                {/* Results for completed campaigns */}
                {campaign.status === 'completed' && campaign.results && (
                  <div className="pt-2 border-t border-border">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">ROI</span>
                        <p className="font-semibold text-green-500">{campaign.results.roi}%</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Conversions</span>
                        <p className="font-semibold">{campaign.results.conversions.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
              
              <CardFooter className="pt-0">
                <Button 
                  variant="ghost" 
                  className="w-full justify-between text-primary hover:text-primary"
                  onClick={() => setSelectedCampaign(campaign)}
                >
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>
      
      {filteredCampaigns.length === 0 && (
        <div className="text-center py-12">
          <Megaphone className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-1">No campaigns found</h3>
          <p className="text-muted-foreground mb-4">
            {statusFilter !== 'all' 
              ? `No ${statusFilter} campaigns at the moment`
              : 'Create your first campaign to get started'
            }
          </p>
          <Button onClick={() => setIsCreateDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Campaign
          </Button>
        </div>
      )}
      
      {/* Campaign Detail Dialog */}
      <Dialog open={!!selectedCampaign} onOpenChange={() => setSelectedCampaign(null)}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          {selectedCampaign && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Megaphone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <DialogTitle className="text-xl">{selectedCampaign.name}</DialogTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className={cn(campaignStatusColors[selectedCampaign.status])}>
                        {getStatusIcon(selectedCampaign.status)}
                        <span className="ml-1 capitalize">{selectedCampaign.status}</span>
                      </Badge>
                      <Badge variant="outline" className="capitalize">
                        {selectedCampaign.type}
                      </Badge>
                    </div>
                  </div>
                </div>
              </DialogHeader>
              
              <div className="grid gap-6 py-4">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Description</h4>
                  <p className="text-foreground">{selectedCampaign.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="font-medium">
                      {formatDate(selectedCampaign.startDate)} - {formatDate(selectedCampaign.endDate)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Budget</p>
                    <p className="font-medium">
                      ${selectedCampaign.spent.toLocaleString()} / ${selectedCampaign.budget.toLocaleString()}
                    </p>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Channels</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCampaign.channels.map(channel => {
                      const Icon = channelIcons[channel]
                      const channelData = campaignChannels.find(c => c.value === channel)
                      return (
                        <div key={channel} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary">
                          <Icon className="w-4 h-4" />
                          <span className="text-sm">{channelData?.label}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Target Products</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {sampleProducts
                      .filter(p => selectedCampaign.targetProducts.includes(p.id))
                      .map(product => (
                        <div key={product.id} className="flex items-center gap-2 p-2 rounded-lg bg-secondary/50">
                          <div className="w-8 h-8 rounded bg-secondary flex items-center justify-center">
                            <DollarSign className="w-4 h-4 text-muted-foreground" />
                          </div>
                          <span className="text-sm font-medium truncate">{product.name}</span>
                        </div>
                      ))
                    }
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-secondary/50">
                    <p className="text-sm text-muted-foreground">Target Sales Increase</p>
                    <p className="text-2xl font-bold text-primary">{selectedCampaign.goals.targetSalesIncrease}%</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/50">
                    <p className="text-sm text-muted-foreground">Target Reach</p>
                    <p className="text-2xl font-bold">{selectedCampaign.goals.targetReach.toLocaleString()}</p>
                  </div>
                </div>
                
                {selectedCampaign.results && (
                  <div className="border-t border-border pt-4">
                    <h4 className="text-sm font-medium text-foreground mb-3">Campaign Results</h4>
                    <div className="grid grid-cols-4 gap-4">
                      <div className="text-center p-3 rounded-lg bg-green-500/10">
                        <p className="text-2xl font-bold text-green-500">{selectedCampaign.results.roi}%</p>
                        <p className="text-xs text-muted-foreground">ROI</p>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-secondary">
                        <p className="text-2xl font-bold">{selectedCampaign.results.reach.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Reach</p>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-secondary">
                        <p className="text-2xl font-bold">{selectedCampaign.results.conversions}</p>
                        <p className="text-xs text-muted-foreground">Conversions</p>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-secondary">
                        <p className="text-2xl font-bold">{selectedCampaign.results.actualSalesIncrease}%</p>
                        <p className="text-xs text-muted-foreground">Sales Increase</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedCampaign(null)}>
                  Close
                </Button>
                <Button>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Campaign
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
