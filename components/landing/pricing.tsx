'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Check, Sparkles } from 'lucide-react'
import Link from 'next/link'

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    period: 'forever',
    description: 'Perfect for getting started with AI marketing',
    features: [
      '50 AI captions per month',
      '10 AI images per month',
      'Marketing calendar access',
      'Basic notifications',
      'Email support',
    ],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$29',
    period: 'per month',
    description: 'For growing businesses ready to scale',
    features: [
      'Unlimited AI captions',
      '100 AI images per month',
      'Advanced marketing calendar',
      'Priority notifications',
      'Industry-specific insights',
      'Priority support',
      'Team collaboration (3 users)',
    ],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: 'per month',
    description: 'For teams that need everything',
    features: [
      'Everything in Professional',
      'Unlimited AI images',
      'Custom AI training',
      'API access',
      'Dedicated account manager',
      'Custom integrations',
      'Unlimited team members',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

export function Pricing() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 via-background to-secondary/10" />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Simple, Transparent{' '}
            <span className="text-gold-gradient">Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Choose the plan that fits your business. Start free and upgrade as you grow.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard key={plan.name} {...plan} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}

interface PricingCardProps {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  cta: string
  highlighted: boolean
  delay: number
}

function PricingCard({ name, price, period, description, features, cta, highlighted, delay }: PricingCardProps) {
  return (
    <Card 
      className={`premium-card relative overflow-hidden ${
        highlighted 
          ? 'border-primary bg-gradient-to-b from-primary/10 to-card' 
          : 'bg-card border-border/50'
      }`}
      style={{ animationDelay: `${delay}s` }}
    >
      {highlighted && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-gold-light to-primary" />
      )}
      
      <CardHeader className="pb-4">
        {highlighted && (
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium w-fit mb-2">
            <Sparkles className="w-3 h-3" />
            Most Popular
          </div>
        )}
        <CardTitle className="text-xl text-foreground">{name}</CardTitle>
        <div className="mt-2">
          <span className="text-4xl font-bold text-foreground">{price}</span>
          {price !== 'Free' && (
            <span className="text-muted-foreground ml-1">/{period}</span>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-2">{description}</p>
      </CardHeader>
      
      <CardContent>
        <ul className="space-y-3 mb-6">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm text-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        
        <Button 
          asChild 
          className={`w-full ${
            highlighted 
              ? 'bg-primary hover:bg-primary/90 text-primary-foreground' 
              : 'bg-secondary hover:bg-secondary/80 text-secondary-foreground'
          }`}
        >
          <Link href="/register">{cta}</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
