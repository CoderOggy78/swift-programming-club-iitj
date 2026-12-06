import vishwanathImg from '@/assets/team/vishwanath.jpg'
import rahulImg from '@/assets/team/rahul.png'

export interface TeamMember {
  id: string
  name: string
  role: string
  department: string
  bio?: string
  skills: string[]
  image: string
  linkedinUrl: string
}

/**
 * Swift Developer Group — IIT Jodhpur Leadership
 */
export const TEAM_DATA: TeamMember[] = [
  {
    id: 'vishwanath-barve',
    name: 'Vishwanath Barve',
    role: 'Group Lead',
    department: 'Indian Institute of Technology Jodhpur',
    bio: 'Leading the Swift Developer Group at IIT Jodhpur. Passionate about Apple ecosystem engineering, Swift language evolution, and building native experiences that solve real campus and community problems.',
    skills: ['Swift 6', 'SwiftUI', 'Core ML', 'iOS Architecture'],
    image: vishwanathImg,
    linkedinUrl: 'https://www.linkedin.com/in/vishwanath-barve-151146323/',
  },
  {
    id: 'rahul-wakhale',
    name: 'Rahul Wakhale',
    role: 'Co-Lead',
    department: 'Indian Institute of Technology Jodhpur',
    bio: 'Co-leading the Swift Developer Group at IIT Jodhpur. Dedicated to building an inclusive student developer community, organizing hands-on workshops, and mentoring students in iOS app design and SwiftUI.',
    skills: ['SwiftUI', 'App Design', 'Apple HIG', 'Community'],
    image: rahulImg,
    linkedinUrl: 'https://www.linkedin.com/in/rahulwakhale/',
  },
]
