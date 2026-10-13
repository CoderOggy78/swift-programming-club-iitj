export type CredentialType = 'Global Challenge' | 'Official Certification' | 'Learning Pathway' | 'Digital Recognition'

export interface CertificationProgram {
  id: string
  program: string
  issuer: string
  type: CredentialType
  description: string
  eligibility: string
  officialUrl: string
  status: 'Open Annually' | 'Available On-Demand' | 'Accredited Exam'
  badgeText: string
}

export const CERTIFICATIONS_DATA: CertificationProgram[] = [
  {
    id: 'swift-student-challenge',
    program: 'Swift Student Challenge',
    issuer: 'Apple Inc.',
    type: 'Global Challenge',
    description: 'Apple’s premier annual global competition inviting student developers worldwide to showcase their coding and design talent by creating an interactive Swift Playgrounds app playground.',
    eligibility: 'Enrolled students (high school, college, or STEM program) worldwide, aged 13+ (or minimum age in jurisdiction).',
    officialUrl: 'https://developer.apple.com/swift-student-challenge/',
    status: 'Open Annually',
    badgeText: 'WWDC Distinguished Winners',
  },
  {
    id: 'develop-in-swift-pathway',
    program: 'Develop in Swift Curriculum',
    issuer: 'Apple Education',
    type: 'Learning Pathway',
    description: 'A comprehensive, multi-course curriculum designed by Apple education specialists to take students through Swift Explorations, AP CS Principles alignment, and Data Collections in SwiftUI.',
    eligibility: 'Free and open to all students, educators, and independent learners with a Mac or iPad.',
    officialUrl: 'https://developer.apple.com/tutorials/develop-in-swift',
    status: 'Available On-Demand',
    badgeText: 'Apple Official Curriculum',
  },
  {
    id: 'app-dev-with-swift-certified',
    program: 'App Development with Swift Certified User',
    issuer: 'Certiport (in collaboration with Apple)',
    type: 'Official Certification',
    description: 'An industry-recognized certification exam verifying foundational knowledge of Swift, Xcode development environments, and basic iOS app architecture.',
    eligibility: 'Available through accredited Certiport testing centers and university certification testing portals.',
    officialUrl: 'https://certiport.pearsonvue.com/Certifications/Apple/App-Dev-With-Swift/Overview',
    status: 'Accredited Exam',
    badgeText: 'Industry Credential',
  },
  {
    id: 'apple-developer-academy',
    program: 'Apple Developer Academy Pathways',
    issuer: 'Apple & Partner Universities',
    type: 'Learning Pathway',
    description: 'Immersive global training program focused on coding, design, and entrepreneurial skills, preparing university students to launch their own tech startups or join world-class software teams.',
    eligibility: 'Students and recent graduates who pass the regional application and challenge rounds.',
    officialUrl: 'https://developer.apple.com/academies/',
    status: 'Open Annually',
    badgeText: 'Global Academy Network',
  },
  {
    id: 'swift-playgrounds-badges',
    program: 'Swift Playgrounds: Learn to Code',
    issuer: 'Apple',
    type: 'Digital Recognition',
    description: 'Interactive puzzle environments teaching fundamental programming concepts (loops, conditional logic, operators) through engaging gamified 3D puzzles.',
    eligibility: 'Available for free on iPad and Mac via the App Store for learners of all ages.',
    officialUrl: 'https://www.apple.com/swift/playgrounds/',
    status: 'Available On-Demand',
    badgeText: 'Foundational Interactive Coding',
  },
]
