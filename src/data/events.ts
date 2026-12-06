export type EventCategory =
  | 'Workshops'
  | 'Learning Sessions'
  | 'Coding Challenges'
  | 'Community Meetups'
  | 'App Development'
  | 'Hackathons'
  | 'Guest Talks'

export interface ClubEvent {
  id: string
  title: string
  date: string
  rawDate: string
  time: string
  venue: string
  description: string
  category: EventCategory
  status: 'upcoming' | 'past'
  registrationUrl?: string
  registrationOpen: boolean
  speakerOrLead?: string
  capacity?: string
}

export const EVENT_CATEGORIES: EventCategory[] = [
  'Workshops',
  'Learning Sessions',
  'Coding Challenges',
  'Community Meetups',
  'App Development',
  'Hackathons',
  'Guest Talks',
]

/**
 * Swift Developer Group — IIT Jodhpur Events Schedule
 * 
 * In accordance with official guidelines, no mock or invented events are published.
 * When real campus sessions are scheduled, coordinators add entries here.
 */
export const EVENTS_DATA: ClubEvent[] = []
