import vishwanathImg from '@/assets/team/vishwanath.jpg'
import rahulImg from '@/assets/team/rahul.png'
import lipikaImg from '@/assets/team/lipika.jpg'
import aditiImg from '@/assets/team/aditi.jpg'
import ishitaImg from '@/assets/team/ishita.jpg'
import saisiddiImg from '@/assets/team/saisiddi.jpg'
import shravanImg from '@/assets/team/shravan.jpg'
import arqamImg from '@/assets/team/arqam.jpg'
import lakshayImg from '@/assets/team/lakshay.jpg'
import garvitImg from '@/assets/team/garvit.jpg'
import princeImg from '@/assets/team/prince.jpg'

export interface TeamMember {
  id: string
  name: string
  role: string
  department: string
  bio?: string
  skills: string[]
  image?: string
  linkedinUrl?: string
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

/**
 * Swift Developer Group — IIT Jodhpur Core Team
 */
export const CORE_TEAM_DATA: TeamMember[] = [
  {
    id: 'lipika-parida',
    name: 'Lipika Parida',
    role: 'Core Team',
    department: 'IIT Jodhpur · 2nd Year',
    skills: ['UI/UX Design', 'Content Creation', 'Event Coordination'],
    image: lipikaImg,
    linkedinUrl: 'https://www.linkedin.com/in/lipikaparida3',
  },
  {
    id: 'quazi-arqam',
    name: 'Quazi Arqam',
    role: 'Core Team',
    department: 'IIT Jodhpur · 2nd Year',
    skills: ['Event Coordination', 'Community Outreach', 'iOS Ecosystem'],
    image: arqamImg,
    linkedinUrl: 'https://www.linkedin.com/in/quazi-arqam-856660361',
  },
  {
    id: 'lakshay-khandelwal',
    name: 'Lakshay Khandelwal',
    role: 'Core Team',
    department: 'IIT Jodhpur · 1st Year',
    skills: ['Technical Workshops', 'Core ML'],
    image: lakshayImg,
    linkedinUrl: 'https://www.linkedin.com/in/lakshay-khandelwal-34281a26a',
  },
  {
    id: 'prince-raj-mishra',
    name: 'Prince Raj Mishra',
    role: 'Core Team',
    department: 'IIT Jodhpur · 1st Year',
    skills: ['Technical Workshops', 'UI/UX Design', 'Event Coordination', 'Outreach'],
    image: princeImg,
    linkedinUrl: 'https://www.linkedin.com/in/prince-raj-mishra',
  },
]

/**
 * Swift Developer Group — Volunteers
 */
export const VOLUNTEERS_DATA: TeamMember[] = [
  {
    id: 'aditi-gore',
    name: 'Aditi Gore',
    role: 'Volunteer',
    department: 'IIT Jodhpur · 2nd Year',
    skills: ['Community Support', 'Events'],
    image: aditiImg,
    linkedinUrl: 'https://www.linkedin.com/in/aditi-gore-b8a0a5364/',
  },
  {
    id: 'shravan-santosh-shidruk',
    name: 'Shravan Santosh Shidruk',
    role: 'Volunteer',
    department: '4th Year',
    skills: ['Technical Workshops', 'Event Coordination', 'Community Outreach'],
    image: shravanImg,
    linkedinUrl: 'https://www.linkedin.com/in/shravanshidruk',
  },
  {
    id: 'kalmadi-saisiddi',
    name: 'Kalmadi Saisiddi',
    role: 'Volunteer',
    department: '2nd Year',
    skills: ['Technical Workshops', 'UI/UX Design', 'Event Logistics'],
    image: saisiddiImg,
    linkedinUrl: 'https://www.linkedin.com/in/saisiddi-kalmadi-172672382/',
  },
  {
    id: 'garvit',
    name: 'Garvit',
    role: 'Volunteer',
    department: '2nd Year',
    skills: ['Technical Workshops', 'Content Creation', 'Community Outreach'],
    image: garvitImg,
    linkedinUrl: 'https://www.linkedin.com/in/garvitpahuja98',
  },
  {
    id: 'ishita-mukhopadhyay',
    name: 'Ishita Mukhopadhyay',
    role: 'Volunteer',
    department: '2nd Year',
    skills: ['Technical Workshops', 'UI/UX Design'],
    image: ishitaImg,
    linkedinUrl: 'https://www.linkedin.com/in/ishita-mukhopadhyay',
  },
]
