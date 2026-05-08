'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { 
  Wand2, 
  Image as ImageIcon, 
  Copy, 
  Check, 
  RefreshCw,
  Sparkles,
  Download,
  Loader2,
} from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { marketingEvents, type MarketingEvent } from '@/lib/marketing-data'
import { toast } from 'sonner'

const tones = [
  { value: 'professional', label: 'Professional' },
  { value: 'casual', label: 'Casual & Friendly' },
  { value: 'exciting', label: 'Exciting & Urgent' },
  { value: 'inspiring', label: 'Inspiring' },
  { value: 'humorous', label: 'Humorous' },
]

const platforms = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'twitter', label: 'Twitter/X' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'tiktok', label: 'TikTok' },
]

function GeneratePageContent() {
  const searchParams = useSearchParams()
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'caption')
  const [selectedEvent, setSelectedEvent] = useState<string>(searchParams.get('event') || '')
  
  // Caption state
  const [captionTopic, setCaptionTopic] = useState('')
  const [captionTone, setCaptionTone] = useState('professional')
  const [captionPlatform, setCaptionPlatform] = useState('instagram')
  const [generatedCaptions, setGeneratedCaptions] = useState<string[]>([])
  const [isGeneratingCaption, setIsGeneratingCaption] = useState(false)
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
  
  // Image state
  const [imagePrompt, setImagePrompt] = useState('')
  const [imageStyle, setImageStyle] = useState('modern')
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [isGeneratingImage, setIsGeneratingImage] = useState(false)

  useEffect(() => {
    if (selectedEvent) {
      const event = marketingEvents.find(e => e.id === selectedEvent)
      if (event) {
        setCaptionTopic(`${event.name} promotion for our ${user?.businessCategory || 'business'}`)
        setImagePrompt(`Marketing visual for ${event.name} - ${user?.industry || 'business'} theme`)
      }
    }
  }, [selectedEvent, user])

  const generateCaption = async () => {
    if (!captionTopic.trim()) {
      toast.error('Please enter a topic for your caption')
      return
    }

    setIsGeneratingCaption(true)
    setGeneratedCaptions([])

    try {
      const response = await fetch('/api/generate-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: captionTopic,
          tone: captionTone,
          platform: captionPlatform,
          industry: user?.industry || 'Business',
          businessCategory: user?.businessCategory || 'General',
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate captions')
      }

      const data = await response.json()
      setGeneratedCaptions(data.captions)
      toast.success('Captions generated successfully!')
    } catch (error) {
      toast.error('Failed to generate captions. Please try again.')
      // Generate mock captions as fallback
      setGeneratedCaptions([
        `Ready to elevate your ${user?.businessCategory || 'business'}? Our ${captionTopic} is exactly what you need! ${getHashtags(user?.industry || '')}`,
        `Big news for ${user?.industry || 'our'} enthusiasts! Don't miss our special ${captionTopic} - limited time only! ${getHashtags(user?.industry || '')}`,
        `Transform your experience with our ${captionTopic}. Quality meets innovation in every detail. ${getHashtags(user?.industry || '')}`,
      ])
    } finally {
      setIsGeneratingCaption(false)
    }
  }

  const generateImage = async () => {
    if (!imagePrompt.trim()) {
      toast.error('Please describe the image you want to create')
      return
    }

    setIsGeneratingImage(true)
    setGeneratedImage(null)

    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: imagePrompt,
          style: imageStyle,
          industry: user?.industry || 'Business',
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate image')
      }

      const data = await response.json()
      setGeneratedImage(data.imageUrl)
      toast.success('Image generated successfully!')
    } catch (error) {
      toast.error('Image generation requires AI integration. Please add fal or configure AI Gateway.')
      // Show placeholder
      setGeneratedImage(`https://placehold.co/800x800/1a1a2e/d4a853?text=AI+Image+Placeholder`)
    } finally {
      setIsGeneratingImage(false)
    }
  }

  const copyCaption = async (caption: string, index: number) => {
    await navigator.clipboard.writeText(caption)
    setCopiedIndex(index)
    toast.success('Caption copied to clipboard!')
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  if (!user) return null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">AI Content Generator</h1>
        <p className="text-muted-foreground mt-1">
          Create compelling marketing content powered by AI
        </p>
      </div>

      {/* Event Quick Select */}
      <Card className="bg-gradient-to-br from-primary/10 to-card border-primary/20">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="font-medium text-foreground">Quick Start:</span>
            </div>
            <Select value={selectedEvent} onValueChange={setSelectedEvent}>
              <SelectTrigger className="md:w-[300px] bg-input border-border">
                <SelectValue placeholder="Select an upcoming event" />
              </SelectTrigger>
              <SelectContent>
                {marketingEvents.slice(0, 10).map((event) => (
                  <SelectItem key={event.id} value={event.id}>
                    {event.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedEvent && (
              <Badge className="bg-primary/20 text-primary border-primary/30">
                Event selected
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-secondary/50 p-1">
          <TabsTrigger value="caption" className="data-[state=active]:bg-card data-[state=active]:text-foreground">
            <Wand2 className="w-4 h-4 mr-2" />
            Caption Generator
          </TabsTrigger>
          <TabsTrigger value="image" className="data-[state=active]:bg-card data-[state=active]:text-foreground">
            <ImageIcon className="w-4 h-4 mr-2" />
            Image Generator
          </TabsTrigger>
        </TabsList>

        {/* Caption Generator */}
        <TabsContent value="caption" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Input Form */}
            <Card className="bg-card border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-primary" />
                  Generate Captions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Topic / Promotion</Label>
                  <Textarea
                    placeholder="e.g., Summer sale announcement, New product launch, Holiday special..."
                    value={captionTopic}
                    onChange={(e) => setCaptionTopic(e.target.value)}
                    className="min-h-[100px] bg-input border-border"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Tone</Label>
                    <Select value={captionTone} onValueChange={setCaptionTone}>
                      <SelectTrigger className="bg-input border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {tones.map((tone) => (
                          <SelectItem key={tone.value} value={tone.value}>
                            {tone.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Platform</Label>
                    <Select value={captionPlatform} onValueChange={setCaptionPlatform}>
                      <SelectTrigger className="bg-input border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {platforms.map((platform) => (
                          <SelectItem key={platform.value} value={platform.value}>
                            {platform.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex gap-2 text-sm text-muted-foreground">
                  <Badge variant="outline">{user.industry}</Badge>
                  <Badge variant="outline">{user.businessCategory}</Badge>
                </div>

                <Button 
                  onClick={generateCaption} 
                  disabled={isGeneratingCaption}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  {isGeneratingCaption ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Captions
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Results */}
            <Card className="bg-card border-border/50">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Generated Captions</CardTitle>
                {generatedCaptions.length > 0 && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={generateCaption}
                    disabled={isGeneratingCaption}
                  >
                    <RefreshCw className={`w-4 h-4 mr-1 ${isGeneratingCaption ? 'animate-spin' : ''}`} />
                    Regenerate
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {generatedCaptions.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Wand2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Your generated captions will appear here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {generatedCaptions.map((caption, index) => (
                      <div 
                        key={index} 
                        className="p-4 rounded-lg bg-secondary/30 border border-border/50 group"
                      >
                        <p className="text-foreground whitespace-pre-wrap mb-3">{caption}</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyCaption(caption, index)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          {copiedIndex === index ? (
                            <>
                              <Check className="w-4 h-4 mr-1 text-green-500" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4 mr-1" />
                              Copy
                            </>
                          )}
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Image Generator */}
        <TabsContent value="image" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Input Form */}
            <Card className="bg-card border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-primary" />
                  Generate Image
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Image Description</Label>
                  <Textarea
                    placeholder="Describe the marketing image you want to create..."
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    className="min-h-[100px] bg-input border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Style</Label>
                  <Select value={imageStyle} onValueChange={setImageStyle}>
                    <SelectTrigger className="bg-input border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="modern">Modern & Minimal</SelectItem>
                      <SelectItem value="vibrant">Vibrant & Bold</SelectItem>
                      <SelectItem value="elegant">Elegant & Luxury</SelectItem>
                      <SelectItem value="playful">Playful & Fun</SelectItem>
                      <SelectItem value="professional">Professional & Corporate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  onClick={generateImage} 
                  disabled={isGeneratingImage}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  {isGeneratingImage ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Image
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Image generation requires fal integration or AI Gateway configuration
                </p>
              </CardContent>
            </Card>

            {/* Result */}
            <Card className="bg-card border-border/50">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Generated Image</CardTitle>
                {generatedImage && (
                  <Button variant="ghost" size="sm" asChild>
                    <a href={generatedImage} download target="_blank" rel="noopener noreferrer">
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </a>
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {!generatedImage ? (
                  <div className="aspect-square rounded-lg bg-secondary/30 flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <ImageIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>Your generated image will appear here</p>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-square rounded-lg overflow-hidden bg-secondary/30">
                    <img 
                      src={generatedImage} 
                      alt="Generated marketing image" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function getHashtags(industry: string): string {
  const hashtags: Record<string, string> = {
    'E-commerce & Retail': '#ShopNow #RetailTherapy #OnlineShopping #Deals',
    'Food & Beverage': '#Foodie #Delicious #FoodLovers #Yummy',
    'Health & Wellness': '#Wellness #HealthyLiving #Fitness #SelfCare',
    'Technology & SaaS': '#Tech #Innovation #Digital #StartupLife',
    'Finance & Banking': '#Finance #Investment #MoneyTips #FinancialFreedom',
    'Real Estate': '#RealEstate #DreamHome #Property #HomeGoals',
    'Travel & Hospitality': '#Travel #Wanderlust #Vacation #Explore',
    'Education': '#Learning #Education #Knowledge #Growth',
    'Beauty & Fashion': '#Fashion #Style #Beauty #OOTD',
    'Automotive': '#Cars #Automotive #DriveInStyle #CarLovers',
    'Entertainment & Media': '#Entertainment #Media #Trending #Viral',
    'Professional Services': '#Business #Professional #Success #Growth',
  }
  
  return hashtags[industry] || '#Marketing #Business #Growth'
}

export default function GeneratePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-[400px]"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>}>
      <GeneratePageContent />
    </Suspense>
  )
}
