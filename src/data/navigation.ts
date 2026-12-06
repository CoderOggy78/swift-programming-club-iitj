export interface NavItem {
  title: string
  href: string
  description?: string
  badge?: string
}

/**
 * Primary desktop header navigation items (6 focused top-level destinations).
 */
export const HEADER_NAV_ITEMS: NavItem[] = [
  { title: 'Home', href: '/' },
  { title: 'About', href: '/about' },
  { title: 'Learn Swift', href: '/learn' },
  { title: 'Resources', href: '/resources' },
  { title: 'Events', href: '/events' },
  { title: 'Community', href: '/team' },
]

/**
 * Full directory of routes (used in Command Palette, Mobile Drawer, and Sitemap).
 */
export const MAIN_NAV_ITEMS: NavItem[] = [
  { title: 'Home', href: '/' },
  { title: 'About', href: '/about' },
  { title: 'Learn Swift', href: '/learn' },
  { title: 'Resources', href: '/resources' },
  { title: 'Study Notes', href: '/notes' },
  { title: 'Lectures', href: '/lectures' },
  { title: 'Certifications', href: '/certifications' },
  { title: 'Events', href: '/events' },
  { title: 'Projects', href: '/projects' },
  { title: 'Community & Team', href: '/team' },
  { title: 'Contact & Join', href: '/contact' },
]

export const CLUB_INFO = {
  name: 'Swift Developer Group',
  shortName: 'SDG IITJ',
  codeName: 'SWIFT DEVELOPER GROUP',
  institution: 'Indian Institute of Technology Jodhpur',
  shortInstitution: 'IIT Jodhpur',
  campus: 'NH 62, Nagaur Road, Karwar, Jodhpur, Rajasthan 342030, India',
  tagline: 'Build. Create. Innovate.',
  eyebrow: 'STUDENT DEVELOPER COMMUNITY · IIT JODHPUR',
  heroHeadline: 'Build with Swift.',
  heroHeadlineAccent: 'Create what’s next.',
  heroSubheadline:
    'A developer community at IIT Jodhpur exploring Swift, building applications, sharing knowledge, and creating meaningful software experiences.',
  linkedin: 'https://www.linkedin.com/company/swift-coding-club-–-iit-jodhpur',
  appleClubUrl: 'https://developer.apple.com/learn/swift-coding-club/',
  swiftOrgUrl: 'https://www.swift.org/',
  joinFormUrl: 'https://forms.gle/5hM3TFF3Xtuqyz8n8',
}
