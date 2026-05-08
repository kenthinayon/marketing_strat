'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Marketing Director',
    company: 'TechFlow Inc.',
    content: 'MarketFlow AI has transformed how we approach our marketing campaigns. The AI-generated captions are incredibly on-brand and save us hours every week.',
    rating: 5,
  },
  {
    name: 'David Chen',
    role: 'Founder',
    company: 'Bloom Cafe',
    content: 'The marketing calendar feature is a game-changer for our small business. We never miss important holidays and our engagement has increased by 150%.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Social Media Manager',
    company: 'StyleHouse Fashion',
    content: 'The image generation paired with smart captions means we can create a week of content in just an hour. Our followers have noticed the quality upgrade.',
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Trusted by{' '}
            <span className="text-gold-gradient">Industry Leaders</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            See how businesses are transforming their marketing with our AI-powered platform.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} {...testimonial} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}

interface TestimonialCardProps {
  name: string
  role: string
  company: string
  content: string
  rating: number
  delay: number
}

function TestimonialCard({ name, role, company, content, rating, delay }: TestimonialCardProps) {
  return (
    <Card 
      className="premium-card bg-card border-border/50"
      style={{ animationDelay: `${delay}s` }}
    >
      <CardContent className="p-6">
        {/* Stars */}
        <div className="flex gap-1 mb-4">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-primary text-primary" />
          ))}
        </div>
        
        {/* Content */}
        <p className="text-foreground leading-relaxed mb-6">&quot;{content}&quot;</p>
        
        {/* Author */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center text-primary font-semibold">
            {name.charAt(0)}
          </div>
          <div>
            <div className="font-semibold text-foreground">{name}</div>
            <div className="text-sm text-muted-foreground">{role} at {company}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
