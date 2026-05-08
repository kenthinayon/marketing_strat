'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Bell, Calendar, Sparkles, X } from 'lucide-react'
import { getEventNotifications, getUpcomingEvents, type MarketingEvent } from '@/lib/marketing-data'
import { format, addDays } from 'date-fns'

interface Notification {
  id: string
  type: 'event' | 'tip'
  title: string
  description: string
  date: Date
  read: boolean
}

export function NotificationBell() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Generate notifications based on upcoming events
    const upcomingEvents = getUpcomingEvents(3)
    const tomorrowEvents = getEventNotifications()
    
    const eventNotifications: Notification[] = []
    
    // Add "tomorrow" notifications
    tomorrowEvents.forEach((event) => {
      eventNotifications.push({
        id: `tomorrow-${event.id}`,
        type: 'event',
        title: `Tomorrow: ${event.name}`,
        description: `Prepare your ${event.type} marketing campaign!`,
        date: new Date(),
        read: false,
      })
    })
    
    // Add upcoming event tips
    upcomingEvents.slice(0, 2).forEach((event) => {
      eventNotifications.push({
        id: `tip-${event.id}`,
        type: 'tip',
        title: `${event.name} is coming up!`,
        description: event.marketingTips[0],
        date: new Date(),
        read: false,
      })
    })
    
    // Add a welcome notification if no events
    if (eventNotifications.length === 0) {
      eventNotifications.push({
        id: 'welcome',
        type: 'tip',
        title: 'Welcome to MarketFlow!',
        description: 'Check the marketing calendar to plan your campaigns.',
        date: new Date(),
        read: false,
      })
    }
    
    setNotifications(eventNotifications)
  }, [])

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h3 className="font-semibold text-foreground">Notifications</h3>
          {unreadCount > 0 && (
            <button 
              onClick={markAllAsRead}
              className="text-xs text-primary hover:underline"
            >
              Mark all as read
            </button>
          )}
        </div>
        
        <div className="max-h-80 overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="p-8 text-center">
              <Bell className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">No notifications</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {notifications.map((notification) => (
                <div 
                  key={notification.id}
                  className={`p-4 hover:bg-secondary/50 transition-colors relative group ${
                    !notification.read ? 'bg-primary/5' : ''
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      dismissNotification(notification.id)
                    }}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-secondary rounded"
                  >
                    <X className="w-3 h-3 text-muted-foreground" />
                  </button>
                  
                  <div className="flex gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      notification.type === 'event' 
                        ? 'bg-primary/20 text-primary' 
                        : 'bg-chart-2/20 text-chart-2'
                    }`}>
                      {notification.type === 'event' ? (
                        <Calendar className="w-4 h-4" />
                      ) : (
                        <Sparkles className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {notification.title}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {notification.description}
                      </p>
                    </div>
                  </div>
                  
                  {!notification.read && (
                    <div className="absolute left-1.5 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
