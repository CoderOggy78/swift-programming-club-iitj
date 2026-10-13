export interface NavItem {
  title: string
  href: string
  description?: string
  badge?: string
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { title: 'Home', href: '/' },
  { title: 'About', href: '/about' },
  { title: 'Learn Swift', href: '/learn' },
  { title: 'Resources', href: '/resources' },
  { title: 'Notes', href: '/notes' },
  { title: 'Lectures', href: '/lectures' },
  { title: 'Certifications', href: '/certifications' },
  { title: 'Events', href: '/events' },
  { title: 'Projects', href: '/projects' },
  { title: 'Team', href: '/team' },
  { title: 'Contact', href: '/contact' },
]

export const HEADER_NAV_ITEMS: NavItem[] = [
  { title: 'About', href: '/about' },
  { title: 'Learn', href: '/learn' },
  { title: 'Resources', href: '/resources' },
  { title: 'Notes', href: '/notes' },
  { title: 'Events', href: '/events' },
  { title: 'Projects', href: '/projects' },
  { title: 'Team', href: '/team' },
]

export const CLUB_INFO = {
  name: 'Swift Coding Club',
  codeName: '{ Swift Coding Club }',
  institution: 'Indian Institute of Technology Jodhpur',
  shortInstitution: 'IIT Jodhpur',
  campus: 'NH 62, Nagaur Road, Karwar, Jodhpur, Rajasthan 342030, India',
  tagline: 'Learn Swift. Build Apps. Create Impact.',
  heroHeadline: 'Learn Swift. Build what’s next.',
  heroSubheadline: 'A community of curious builders exploring Swift, designing apps, and creating meaningful experiences together.',
  linkedin: 'https://www.linkedin.com/company/swift-coding-club-–-iit-jodhpur',
  appleClubUrl: 'https://developer.apple.com/learn/swift-coding-club/',
  swiftOrgUrl: 'https://www.swift.org/',
}
