import Link from 'next/link'
import { Sparkles } from 'lucide-react'
import { AuthProvider } from '@/lib/auth-context'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <div className="min-h-screen flex">
        {/* Left Panel - Branding */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/20 to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.28_0.02_250)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.28_0.02_250)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
          
          {/* Floating Elements */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
          
          {/* Content */}
          <div className="relative z-10 flex flex-col justify-between p-12 w-full">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-gold-dark flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                MarketFlow
              </span>
            </Link>
            
            {/* Tagline */}
            <div className="max-w-md">
              <h1 className="text-4xl font-bold mb-4 text-balance">
                Transform Your Marketing with{' '}
                <span className="text-gold-gradient">AI Power</span>
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Join thousands of businesses creating compelling content, planning strategic campaigns, and driving real results.
              </p>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8">
              <div>
                <div className="text-3xl font-bold text-gold-gradient">10K+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gold-gradient">1M+</div>
                <div className="text-sm text-muted-foreground">Captions Generated</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gold-gradient">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Panel - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-gold-dark flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">MarketFlow</span>
            </Link>
            
            {children}
          </div>
        </div>
      </div>
    </AuthProvider>
  )
}
