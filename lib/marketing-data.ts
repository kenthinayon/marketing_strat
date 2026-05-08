export interface MarketingEvent {
  id: string
  name: string
  date: string // MM-DD format
  type: 'holiday' | 'season' | 'event' | 'awareness'
  description: string
  marketingTips: string[]
  industries: string[] // Which industries this is relevant for
}

export const industries = [
  'E-commerce & Retail',
  'Food & Beverage',
  'Health & Wellness',
  'Technology & SaaS',
  'Finance & Banking',
  'Real Estate',
  'Travel & Hospitality',
  'Education',
  'Beauty & Fashion',
  'Automotive',
  'Entertainment & Media',
  'Professional Services',
] as const

export const businessCategories: Record<string, string[]> = {
  'E-commerce & Retail': [
    'Online Store',
    'Dropshipping',
    'Marketplace Seller',
    'Subscription Box',
    'Wholesale',
    'Boutique Retail',
  ],
  'Food & Beverage': [
    'Restaurant',
    'Cafe/Coffee Shop',
    'Bakery',
    'Food Truck',
    'Catering',
    'Meal Prep Service',
    'Beverage Brand',
  ],
  'Health & Wellness': [
    'Fitness Studio/Gym',
    'Wellness Coaching',
    'Mental Health Services',
    'Nutrition/Dietetics',
    'Spa/Massage',
    'Medical Practice',
  ],
  'Technology & SaaS': [
    'Software Company',
    'App Development',
    'IT Services',
    'Cybersecurity',
    'AI/Machine Learning',
    'Cloud Services',
  ],
  'Finance & Banking': [
    'Financial Advisory',
    'Accounting',
    'Insurance',
    'Investment Services',
    'Fintech',
    'Tax Services',
  ],
  'Real Estate': [
    'Residential Sales',
    'Commercial Real Estate',
    'Property Management',
    'Real Estate Investment',
    'Home Staging',
  ],
  'Travel & Hospitality': [
    'Hotel/Resort',
    'Travel Agency',
    'Tour Operator',
    'Vacation Rentals',
    'Transportation',
  ],
  'Education': [
    'Online Courses',
    'Tutoring',
    'Test Prep',
    'Language Learning',
    'Professional Training',
    'K-12 Education',
  ],
  'Beauty & Fashion': [
    'Salon/Barbershop',
    'Clothing Brand',
    'Cosmetics',
    'Jewelry',
    'Fashion Retail',
    'Personal Styling',
  ],
  'Automotive': [
    'Car Dealership',
    'Auto Repair',
    'Car Wash',
    'Auto Parts',
    'Fleet Services',
  ],
  'Entertainment & Media': [
    'Content Creation',
    'Event Planning',
    'Photography/Videography',
    'Music/Audio',
    'Gaming',
    'Streaming Services',
  ],
  'Professional Services': [
    'Legal Services',
    'Consulting',
    'Marketing Agency',
    'HR Services',
    'Architecture/Design',
    'Engineering',
  ],
}

export const marketingEvents: MarketingEvent[] = [
  // January
  {
    id: 'new-year',
    name: "New Year's Day",
    date: '01-01',
    type: 'holiday',
    description: 'Start of the new year - perfect for fresh start campaigns',
    marketingTips: [
      'Launch "New Year, New You" campaigns',
      'Promote goal-setting products/services',
      'Offer resolution-themed discounts',
    ],
    industries: ['Health & Wellness', 'Education', 'Finance & Banking', 'E-commerce & Retail'],
  },
  {
    id: 'mlk-day',
    name: 'Martin Luther King Jr. Day',
    date: '01-15',
    type: 'holiday',
    description: 'Honor Dr. King with community-focused messaging',
    marketingTips: [
      'Share community impact stories',
      'Highlight diversity initiatives',
      'Support local causes',
    ],
    industries: ['Professional Services', 'Education', 'Entertainment & Media'],
  },
  // February
  {
    id: 'valentines',
    name: "Valentine's Day",
    date: '02-14',
    type: 'holiday',
    description: 'Day of love and appreciation',
    marketingTips: [
      'Create gift guides for loved ones',
      'Offer couples promotions',
      'Launch "Self-love" campaigns',
    ],
    industries: ['E-commerce & Retail', 'Food & Beverage', 'Beauty & Fashion', 'Travel & Hospitality'],
  },
  {
    id: 'presidents-day',
    name: "Presidents' Day",
    date: '02-19',
    type: 'holiday',
    description: 'Federal holiday with major sales tradition',
    marketingTips: [
      'Run clearance sales',
      'Highlight American-made products',
      'Offer patriotic discounts',
    ],
    industries: ['E-commerce & Retail', 'Automotive', 'Real Estate'],
  },
  // March
  {
    id: 'st-patricks',
    name: "St. Patrick's Day",
    date: '03-17',
    type: 'holiday',
    description: 'Irish celebration with green theme',
    marketingTips: [
      'Create lucky-themed promotions',
      'Launch green/eco-friendly campaigns',
      'Offer Irish-inspired specials',
    ],
    industries: ['Food & Beverage', 'E-commerce & Retail', 'Entertainment & Media'],
  },
  {
    id: 'spring-equinox',
    name: 'First Day of Spring',
    date: '03-20',
    type: 'season',
    description: 'Spring renewal and fresh starts',
    marketingTips: [
      'Promote spring cleaning services',
      'Launch new seasonal collections',
      'Refresh brand imagery',
    ],
    industries: ['E-commerce & Retail', 'Real Estate', 'Beauty & Fashion', 'Health & Wellness'],
  },
  // April
  {
    id: 'easter',
    name: 'Easter',
    date: '04-20',
    type: 'holiday',
    description: 'Spring celebration and family gatherings',
    marketingTips: [
      'Create Easter-themed promotions',
      'Run egg hunt events/contests',
      'Promote family activities',
    ],
    industries: ['E-commerce & Retail', 'Food & Beverage', 'Entertainment & Media'],
  },
  {
    id: 'earth-day',
    name: 'Earth Day',
    date: '04-22',
    type: 'awareness',
    description: 'Environmental awareness and sustainability',
    marketingTips: [
      'Highlight sustainability initiatives',
      'Launch eco-friendly products',
      'Share environmental commitments',
    ],
    industries: ['E-commerce & Retail', 'Technology & SaaS', 'Food & Beverage', 'Automotive'],
  },
  // May
  {
    id: 'mothers-day',
    name: "Mother's Day",
    date: '05-11',
    type: 'holiday',
    description: 'Celebration of mothers and motherhood',
    marketingTips: [
      'Create gift guides for moms',
      'Offer spa/wellness packages',
      'Run appreciation campaigns',
    ],
    industries: ['E-commerce & Retail', 'Beauty & Fashion', 'Food & Beverage', 'Travel & Hospitality'],
  },
  {
    id: 'memorial-day',
    name: 'Memorial Day',
    date: '05-26',
    type: 'holiday',
    description: 'Honor fallen soldiers, kickoff to summer',
    marketingTips: [
      'Launch summer kickoff sales',
      'Run patriotic campaigns respectfully',
      'Promote outdoor products',
    ],
    industries: ['E-commerce & Retail', 'Travel & Hospitality', 'Automotive'],
  },
  // June
  {
    id: 'fathers-day',
    name: "Father's Day",
    date: '06-15',
    type: 'holiday',
    description: 'Celebration of fathers and fatherhood',
    marketingTips: [
      'Create dad-focused gift guides',
      'Highlight tech/tool products',
      'Run dad joke contests',
    ],
    industries: ['E-commerce & Retail', 'Technology & SaaS', 'Automotive', 'Entertainment & Media'],
  },
  {
    id: 'summer-solstice',
    name: 'First Day of Summer',
    date: '06-21',
    type: 'season',
    description: 'Longest day, summer begins',
    marketingTips: [
      'Launch summer collections',
      'Promote outdoor activities',
      'Run sunshine-themed campaigns',
    ],
    industries: ['E-commerce & Retail', 'Travel & Hospitality', 'Food & Beverage', 'Health & Wellness'],
  },
  // July
  {
    id: 'independence-day',
    name: 'Independence Day',
    date: '07-04',
    type: 'holiday',
    description: 'US Independence celebration',
    marketingTips: [
      'Run patriotic sales events',
      'Host summer parties/events',
      'Promote red, white & blue themes',
    ],
    industries: ['E-commerce & Retail', 'Food & Beverage', 'Entertainment & Media', 'Travel & Hospitality'],
  },
  // August
  {
    id: 'back-to-school',
    name: 'Back to School Season',
    date: '08-01',
    type: 'season',
    description: 'Academic year preparation',
    marketingTips: [
      'Launch school supply promotions',
      'Target parents and students',
      'Offer educational content',
    ],
    industries: ['E-commerce & Retail', 'Education', 'Technology & SaaS'],
  },
  // September
  {
    id: 'labor-day',
    name: 'Labor Day',
    date: '09-01',
    type: 'holiday',
    description: 'End of summer, worker appreciation',
    marketingTips: [
      'Run end-of-summer sales',
      'Honor workforce stories',
      'Promote fall transitions',
    ],
    industries: ['E-commerce & Retail', 'Professional Services', 'Travel & Hospitality'],
  },
  {
    id: 'fall-equinox',
    name: 'First Day of Fall',
    date: '09-22',
    type: 'season',
    description: 'Autumn begins',
    marketingTips: [
      'Launch fall collections',
      'Promote cozy products',
      'Run harvest-themed campaigns',
    ],
    industries: ['E-commerce & Retail', 'Food & Beverage', 'Beauty & Fashion'],
  },
  // October
  {
    id: 'halloween',
    name: 'Halloween',
    date: '10-31',
    type: 'holiday',
    description: 'Spooky season celebration',
    marketingTips: [
      'Create themed content and contests',
      'Launch limited-edition products',
      'Run costume/decoration promotions',
    ],
    industries: ['E-commerce & Retail', 'Food & Beverage', 'Entertainment & Media', 'Beauty & Fashion'],
  },
  // November
  {
    id: 'veterans-day',
    name: 'Veterans Day',
    date: '11-11',
    type: 'holiday',
    description: 'Honor military veterans',
    marketingTips: [
      'Offer veteran discounts',
      'Share veteran stories respectfully',
      'Support veteran causes',
    ],
    industries: ['Professional Services', 'E-commerce & Retail', 'Real Estate'],
  },
  {
    id: 'thanksgiving',
    name: 'Thanksgiving',
    date: '11-27',
    type: 'holiday',
    description: 'Day of gratitude and family',
    marketingTips: [
      'Share gratitude messages',
      'Prepare Black Friday teasers',
      'Promote family gatherings',
    ],
    industries: ['Food & Beverage', 'E-commerce & Retail', 'Travel & Hospitality'],
  },
  {
    id: 'black-friday',
    name: 'Black Friday',
    date: '11-28',
    type: 'event',
    description: 'Biggest shopping day of the year',
    marketingTips: [
      'Launch major sales campaigns',
      'Create urgency with limited deals',
      'Prepare inventory and support',
    ],
    industries: ['E-commerce & Retail', 'Technology & SaaS', 'Beauty & Fashion', 'Automotive'],
  },
  {
    id: 'cyber-monday',
    name: 'Cyber Monday',
    date: '12-01',
    type: 'event',
    description: 'Online shopping extravaganza',
    marketingTips: [
      'Focus on digital promotions',
      'Optimize website performance',
      'Run email marketing blitz',
    ],
    industries: ['E-commerce & Retail', 'Technology & SaaS', 'Entertainment & Media'],
  },
  // December
  {
    id: 'winter-solstice',
    name: 'First Day of Winter',
    date: '12-21',
    type: 'season',
    description: 'Winter begins',
    marketingTips: [
      'Launch winter collections',
      'Promote cozy/warm products',
      'Run year-end reflection campaigns',
    ],
    industries: ['E-commerce & Retail', 'Travel & Hospitality', 'Food & Beverage'],
  },
  {
    id: 'christmas',
    name: 'Christmas',
    date: '12-25',
    type: 'holiday',
    description: 'Major gift-giving holiday',
    marketingTips: [
      'Peak gift-giving promotions',
      'Share heartfelt brand messages',
      'Run last-minute gift campaigns',
    ],
    industries: ['E-commerce & Retail', 'Food & Beverage', 'Entertainment & Media', 'Travel & Hospitality'],
  },
  {
    id: 'new-years-eve',
    name: "New Year's Eve",
    date: '12-31',
    type: 'holiday',
    description: 'Year-end celebration',
    marketingTips: [
      'Run year-end clearance sales',
      'Share year-in-review content',
      'Promote celebration products',
    ],
    industries: ['Food & Beverage', 'Entertainment & Media', 'Beauty & Fashion', 'Travel & Hospitality'],
  },
  // Small Business Day
  {
    id: 'small-business-saturday',
    name: 'Small Business Saturday',
    date: '11-29',
    type: 'event',
    description: 'Support local businesses',
    marketingTips: [
      'Highlight your local story',
      'Partner with other small businesses',
      'Offer exclusive local deals',
    ],
    industries: ['E-commerce & Retail', 'Food & Beverage', 'Professional Services'],
  },
]

export function getUpcomingEvents(count: number = 5): MarketingEvent[] {
  const today = new Date()
  const currentYear = today.getFullYear()
  
  const eventsWithDates = marketingEvents.map(event => {
    const [month, day] = event.date.split('-').map(Number)
    let eventDate = new Date(currentYear, month - 1, day)
    
    // If the date has passed this year, use next year
    if (eventDate < today) {
      eventDate = new Date(currentYear + 1, month - 1, day)
    }
    
    return { ...event, actualDate: eventDate }
  })
  
  eventsWithDates.sort((a, b) => a.actualDate.getTime() - b.actualDate.getTime())
  
  return eventsWithDates.slice(0, count)
}

export function getEventsForMonth(month: number, year: number): MarketingEvent[] {
  return marketingEvents.filter(event => {
    const [eventMonth] = event.date.split('-').map(Number)
    return eventMonth === month + 1
  })
}

export function getDaysUntilEvent(eventDate: string): number {
  const today = new Date()
  const currentYear = today.getFullYear()
  const [month, day] = eventDate.split('-').map(Number)
  
  let targetDate = new Date(currentYear, month - 1, day)
  if (targetDate < today) {
    targetDate = new Date(currentYear + 1, month - 1, day)
  }
  
  const diffTime = targetDate.getTime() - today.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

export function getEventNotifications(): MarketingEvent[] {
  return marketingEvents.filter(event => {
    const daysUntil = getDaysUntilEvent(event.date)
    return daysUntil === 1 // Events happening tomorrow
  })
}
