'use client'

import { Sparkles, Calendar, Image, Bell, BarChart3, Shield } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const features = [
  {
    icon: Sparkles,
    title: 'AI Caption Generation',
    description: 'Generate compelling, on-brand marketing captions tailored to your industry and business type using advanced AI.',
    gradient: 'from-primary/20 to-primary/5',
  },
  {
    icon: Image,
    title: 'AI Image Creation',
    description: 'Create stunning visuals for your campaigns with AI-powered image generation that matches your brand aesthetic.',
    gradient: 'from-chart-2/20 to-chart-2/5',
  },
  {
    icon: Calendar,
    title: 'Marketing Calendar',
    description: 'Interactive calendar highlighting holidays, seasons, and promotional events relevant to your business.',
    gradient: 'from-chart-3/20 to-chart-3/5',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'Get reminded one day before important marketing events so you never miss an opportunity.',
    gradient: 'from-chart-4/20 to-chart-4/5',
  },
  {
    icon: BarChart3,
    title: 'Business Insights',
    description: 'Receive personalized marketing recommendations based on your industry and business category.',
    gradient: 'from-chart-5/20 to-chart-5/5',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Your data is protected with enterprise-grade security and encryption standards.',
    gradient: 'from-primary/20 to-primary/5',
  },
]

export function Features() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Everything You Need to{' '}
            <span className="text-gold-gradient">Dominate Marketing</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Powerful tools designed to streamline your marketing workflow and maximize engagement across all channels.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} {...feature} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}

interface FeatureCardProps {
  icon: React.ElementType
  title: string
  description: string
  gradient: string
  delay: number
}

function FeatureCard({ icon: Icon, title, description, gradient, delay }: FeatureCardProps) {
  return (
    <Card 
      className="premium-card bg-card border-border/50 overflow-hidden group"
      style={{ animationDelay: `${delay}s` }}
    >
      <CardContent className="p-6">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <h3 className="text-xl font-semibold mb-2 text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  )
}
