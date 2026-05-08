'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  Sparkles,
  Gift,
  Sun,
  Heart,
  Star,
} from 'lucide-react'
import { 
  marketingEvents, 
  getEventsForMonth, 
  getDaysUntilEvent,
  type MarketingEvent 
} from '@/lib/marketing-data'
import { useAuth } from '@/lib/auth-context'
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, getDay } from 'date-fns'

export default function CalendarPage() {
  const { user } = useAuth()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedEvent, setSelectedEvent] = useState<MarketingEvent | null>(null)

  const monthEvents = getEventsForMonth(currentDate.getMonth(), currentDate.getFullYear())
  
  // Filter events relevant to user's industry
  const relevantEvents = monthEvents.filter(
    event => event.industries.includes(user?.industry || '') || event.industries.length === 0
  )

  const goToPreviousMonth = () => setCurrentDate(subMonths(currentDate, 1))
  const goToNextMonth = () => setCurrentDate(addMonths(currentDate, 1))
  const goToToday = () => setCurrentDate(new Date())

  // Generate calendar days
  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })
  
  // Get the day of week the month starts on (0 = Sunday)
  const startDay = getDay(monthStart)
  
  // Create padding for days before month starts
  const paddingDays = Array(startDay).fill(null)

  const getEventForDay = (day: number): MarketingEvent | undefined => {
    const monthStr = String(currentDate.getMonth() + 1).padStart(2, '0')
    const dayStr = String(day).padStart(2, '0')
    const dateKey = `${monthStr}-${dayStr}`
    return marketingEvents.find(e => e.date === dateKey)
  }

  const typeIcons = {
    holiday: Gift,
    season: Sun,
    event: Star,
    awareness: Heart,
  }

  const typeColors = {
    holiday: 'bg-primary/20 text-primary border-primary/30',
    season: 'bg-chart-2/20 text-chart-2 border-chart-2/30',
    event: 'bg-chart-4/20 text-chart-4 border-chart-4/30',
    awareness: 'bg-chart-5/20 text-chart-5 border-chart-5/30',
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Marketing Calendar</h1>
          <p className="text-muted-foreground mt-1">
            Plan your campaigns around key dates and events
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-primary border-primary/30">
            <Gift className="w-3 h-3 mr-1" /> Holiday
          </Badge>
          <Badge variant="outline" className="text-chart-2 border-chart-2/30">
            <Sun className="w-3 h-3 mr-1" /> Season
          </Badge>
          <Badge variant="outline" className="text-chart-4 border-chart-4/30">
            <Star className="w-3 h-3 mr-1" /> Event
          </Badge>
          <Badge variant="outline" className="text-chart-5 border-chart-5/30">
            <Heart className="w-3 h-3 mr-1" /> Awareness
          </Badge>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <Card className="lg:col-span-2 bg-card border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" onClick={goToPreviousMonth}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <h2 className="text-xl font-semibold text-foreground min-w-[180px] text-center">
                {format(currentDate, 'MMMM yyyy')}
              </h2>
              <Button variant="outline" size="icon" onClick={goToNextMonth}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            <Button variant="ghost" onClick={goToToday} className="text-primary">
              Today
            </Button>
          </CardHeader>
          <CardContent>
            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-1">
              {paddingDays.map((_, i) => (
                <div key={`pad-${i}`} className="aspect-square" />
              ))}
              {days.map((day) => {
                const dayNum = day.getDate()
                const event = getEventForDay(dayNum)
                const isToday = isSameDay(day, new Date())
                const Icon = event ? typeIcons[event.type] : null
                
                return (
                  <button
                    key={day.toISOString()}
                    onClick={() => event && setSelectedEvent(event)}
                    className={`
                      aspect-square p-1 rounded-lg flex flex-col items-center justify-center gap-0.5
                      transition-all duration-200 relative
                      ${isToday ? 'ring-2 ring-primary' : ''}
                      ${event ? 'bg-secondary/50 hover:bg-secondary cursor-pointer' : 'hover:bg-secondary/30'}
                      ${selectedEvent?.id === event?.id ? 'ring-2 ring-primary bg-primary/10' : ''}
                    `}
                  >
                    <span className={`text-sm ${isToday ? 'font-bold text-primary' : 'text-foreground'}`}>
                      {dayNum}
                    </span>
                    {Icon && (
                      <div className={`w-5 h-5 rounded flex items-center justify-center ${typeColors[event!.type]}`}>
                        <Icon className="w-3 h-3" />
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Event Details / Upcoming */}
        <Card className="bg-card border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">
              {selectedEvent ? 'Event Details' : 'Upcoming Events'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedEvent ? (
              <EventDetails event={selectedEvent} onClose={() => setSelectedEvent(null)} />
            ) : (
              <UpcomingEventsList onSelect={setSelectedEvent} />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Relevant Events for Industry */}
      {relevantEvents.length > 0 && (
        <Card className="bg-gradient-to-br from-primary/10 to-card border-primary/20">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Relevant for {user?.industry}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {relevantEvents.map((event) => (
                <button
                  key={event.id}
                  onClick={() => setSelectedEvent(event)}
                  className="p-4 rounded-lg bg-card border border-border/50 text-left hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={typeColors[event.type]}>
                      {event.type}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-foreground">{event.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function EventDetails({ event, onClose }: { event: MarketingEvent; onClose: () => void }) {
  const daysUntil = getDaysUntilEvent(event.date)
  const Icon = {
    holiday: Gift,
    season: Sun,
    event: Star,
    awareness: Heart,
  }[event.type]

  const typeColors = {
    holiday: 'bg-primary/20 text-primary',
    season: 'bg-chart-2/20 text-chart-2',
    event: 'bg-chart-4/20 text-chart-4',
    awareness: 'bg-chart-5/20 text-chart-5',
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${typeColors[event.type]}`}>
          <Icon className="w-6 h-6" />
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          Close
        </Button>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-foreground">{event.name}</h3>
        <p className="text-muted-foreground mt-1">{event.description}</p>
      </div>

      <div className="flex items-center gap-2">
        <Badge className={typeColors[event.type]}>{event.type}</Badge>
        <Badge variant="outline" className="text-foreground">
          {daysUntil === 0 ? 'Today!' : daysUntil === 1 ? 'Tomorrow!' : `${daysUntil} days away`}
        </Badge>
      </div>

      <div className="space-y-2">
        <h4 className="font-medium text-foreground">Marketing Tips</h4>
        <ul className="space-y-2">
          {event.marketingTips.map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
              <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              {tip}
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-2">
        <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <a href={`/dashboard/generate?event=${event.id}`}>
            <Sparkles className="w-4 h-4 mr-2" />
            Generate Content for This Event
          </a>
        </Button>
      </div>
    </div>
  )
}

function UpcomingEventsList({ onSelect }: { onSelect: (event: MarketingEvent) => void }) {
  const upcoming = marketingEvents
    .map(e => ({ ...e, daysUntil: getDaysUntilEvent(e.date) }))
    .sort((a, b) => a.daysUntil - b.daysUntil)
    .slice(0, 5)

  const typeColors = {
    holiday: 'bg-primary/20 text-primary',
    season: 'bg-chart-2/20 text-chart-2',
    event: 'bg-chart-4/20 text-chart-4',
    awareness: 'bg-chart-5/20 text-chart-5',
  }

  return (
    <div className="space-y-3">
      {upcoming.map((event) => (
        <button
          key={event.id}
          onClick={() => onSelect(event)}
          className="w-full p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors text-left flex items-center gap-3"
        >
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${typeColors[event.type]}`}>
            <CalendarIcon className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-foreground truncate">{event.name}</p>
            <p className="text-sm text-muted-foreground">
              {event.daysUntil === 0 ? 'Today' : event.daysUntil === 1 ? 'Tomorrow' : `In ${event.daysUntil} days`}
            </p>
          </div>
        </button>
      ))}
    </div>
  )
}
