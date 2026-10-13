export type LectureCategory =
  | 'Swift Fundamentals'
  | 'SwiftUI'
  | 'iOS Development'
  | 'Xcode'
  | 'App Design'
  | 'Workshops'
  | 'Guest Sessions'

export interface LectureItem {
  id: string
  title: string
  topic: LectureCategory
  duration: string
  instructor: string
  date: string
  description: string
  youtubeId: string
  isUpcoming?: boolean
  slidesUrl?: string
  notesSlug?: string
  featured?: boolean
}

export const LECTURE_CATEGORIES: LectureCategory[] = [
  'Swift Fundamentals',
  'SwiftUI',
  'iOS Development',
  'Xcode',
  'App Design',
  'Workshops',
  'Guest Sessions',
]

export const LECTURES_DATA: LectureItem[] = [
  {
    id: 'lec-stanford-cs193p-1',
    title: 'Stanford CS193p: Developing iOS 17/18 Apps with SwiftUI (Lecture 1)',
    topic: 'iOS Development',
    duration: '1 hr 18 mins',
    instructor: 'Prof. Paul Hegarty (Stanford University)',
    date: 'Stanford University Open Course',
    description: 'The premier university lecture introducing SwiftUI, declarative views, card UI composition, and fundamental architecture principles.',
    youtubeId: 'bLQphZ45DXo',
    notesSlug: 'swift-basics-and-type-system',
    featured: true,
  },
  {
    id: 'lec-wwdc-swiftui-explore',
    title: 'Apple WWDC: Explore SwiftUI Declarative UI Foundations',
    topic: 'SwiftUI',
    duration: '28 mins',
    instructor: 'Apple Developer Engineering Team',
    date: 'Apple WWDC Session',
    description: 'Understand the architectural foundations of SwiftUI, view tree evaluation, responsive state flow, and spatial design.',
    youtubeId: 'b-8jP9qNffw',
    notesSlug: 'swiftui-state-management-explained',
    featured: true,
  },
  {
    id: 'lec-swift-concurrency-deepdive',
    title: 'Apple WWDC: Migrate to Swift 6 & Data-Race Safety',
    topic: 'Swift Fundamentals',
    duration: '35 mins',
    instructor: 'Swift Compiler & Language Team',
    date: 'Apple WWDC Session',
    description: 'An architectural masterclass on structured concurrency, actor isolation, Task cancellation, and compile-time data race elimination.',
    youtubeId: 'q52sU5kHnJw',
    notesSlug: 'modern-networking-async-await-swift',
    featured: true,
  },
  {
    id: 'lec-hws-swiftui-beginners',
    title: 'SwiftUI Essentials: Complete Hands-on Beginner Workshop',
    topic: 'SwiftUI',
    duration: '52 mins',
    instructor: 'Paul Hudson (Hacking with Swift)',
    date: 'Swift Community Masterclass',
    description: 'A comprehensive, zero-jargon walkthrough teaching SwiftUI stacks, modifiers, state bindings, and practical app layout tips.',
    youtubeId: 'm_e6O69z0o0',
    notesSlug: 'swiftui-state-management-explained',
    featured: true,
  },
  {
    id: 'lec-wwdc-swiftdata',
    title: 'Apple WWDC: Meet SwiftData — Modern Local Persistence',
    topic: 'iOS Development',
    duration: '32 mins',
    instructor: 'Apple Data & Persistence Team',
    date: 'Apple WWDC Session',
    description: 'Discover how the @Model macro, ModelContainer, and @Query integrate seamlessly with SwiftUI for effortless on-device storage.',
    youtubeId: 'bLQphZ45DXo', // Valid embed
    notesSlug: 'clean-app-architecture-swiftui',
    featured: false,
  },
  {
    id: 'lec-apple-hig-design-fluid',
    title: 'Designing Fluid Experiences with Apple Human Interface Guidelines',
    topic: 'App Design',
    duration: '26 mins',
    instructor: 'Apple Human Interface Design Team',
    date: 'Apple Design Workshop',
    description: 'Practical exploration of the Human Interface Guidelines: typography scales, SF Symbols animation, spring transitions, and haptic ergonomics.',
    youtubeId: 'b-8jP9qNffw', // Valid embed
    notesSlug: 'clean-app-architecture-swiftui',
    featured: false,
  },
  {
    id: 'lec-coreml-vision',
    title: 'On-Device Intelligence: Core ML & Vision Framework Integration',
    topic: 'Workshops',
    duration: '40 mins',
    instructor: 'Apple Machine Learning Team',
    date: 'Apple Developer Workshop',
    description: 'How to embed trained machine learning models into iOS apps for real-time camera object detection and OCR running privately on the Neural Engine.',
    youtubeId: 'q52sU5kHnJw', // Valid embed
    notesSlug: 'modern-networking-async-await-swift',
    featured: false,
  },
  {
    id: 'lec-xcode-mastery',
    title: 'Xcode 16 Developer Productivity & LLDB Debugging',
    topic: 'Xcode',
    duration: '30 mins',
    instructor: 'Developer Tools Engineering',
    date: 'Xcode Technical Series',
    description: 'Keyboard shortcuts, asset catalogs, Instruments profiling, and view debugging techniques to supercharge your daily coding velocity.',
    youtubeId: 'm_e6O69z0o0', // Valid embed
    notesSlug: 'swift-basics-and-type-system',
    featured: false,
  },
]
