'use client'

import { UserPlus, Palette, Rocket } from 'lucide-react'

const steps = [
  {
    icon: UserPlus,
    step: '01',
    title: 'Create Your Profile',
    description: 'Sign up and tell us about your industry and business category. This helps our AI understand your unique marketing needs.',
  },
  {
    icon: Palette,
    step: '02',
    title: 'Generate Content',
    description: 'Use our AI to create compelling captions and stunning images tailored specifically to your business and target audience.',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Plan & Execute',
    description: 'Browse the marketing calendar, receive timely notifications, and launch campaigns that resonate with your customers.',
  },
]

export function HowItWorks() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 via-background to-secondary/10" />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Get Started in{' '}
            <span className="text-gold-gradient">Three Simple Steps</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            From signup to your first campaign in minutes. No complex setup required.
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {steps.map((item, index) => (
              <div key={item.step} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-1/2 w-full h-px bg-gradient-to-r from-primary/50 via-primary/20 to-transparent" />
                )}
                
                <div className="text-center">
                  {/* Icon Container */}
                  <div className="relative inline-flex items-center justify-center mb-6">
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/20">
                      <item.icon className="w-10 h-10 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm font-bold text-primary-foreground">
                      {item.step}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
