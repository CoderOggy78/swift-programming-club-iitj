export type ProjectDifficulty = 'Beginner Friendly' | 'Intermediate' | 'Advanced'

export type ProjectCategory =
  | 'Campus Utilities'
  | 'Core ML & AI'
  | 'macOS & Tools'
  | 'Student Challenge'
  | 'Accessibility'

export interface ProjectIdea {
  id: string
  name: string
  tagline: string
  description: string
  category: ProjectCategory
  difficulty: ProjectDifficulty
  technologies: string[]
  keyFeatures: string[]
  whyBuildThis: string
  starterTip: string
  accentColor: string
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Campus Utilities',
  'Core ML & AI',
  'macOS & Tools',
  'Student Challenge',
  'Accessibility',
]

/**
 * Curated Project Ideas for Builders at Swift Developer Group IIT Jodhpur
 * Designed for campus hacks, learning sprints, and the Swift Student Challenge.
 */
export const PROJECT_IDEAS: ProjectIdea[] = [
  {
    id: 'idea-jodhpur-compass',
    name: 'Jodhpur Compass',
    tagline: 'Accessible offline campus navigation & mess timetables for IIT Jodhpur.',
    description: 'A native iOS companion designed to solve the everyday challenges of navigating the 852-acre IIT Jodhpur campus, providing offline vector maps, classroom directions, shuttle schedules, and daily mess menus.',
    category: 'Campus Utilities',
    difficulty: 'Beginner Friendly',
    technologies: ['Swift 6', 'SwiftUI', 'MapKit', 'SwiftData', 'CoreLocation'],
    keyFeatures: [
      'Offline interactive campus map with custom department pins',
      'Classroom & lecture hall finder with step-by-step walking routes',
      'Daily mess menu schedules and hostel meal notifications',
      'Campus shuttle departure countdown timer',
    ],
    whyBuildThis: 'Solves an immediate, high-impact problem for freshers, campus visitors, and faculty while teaching fundamental iOS architecture: navigation, offline caching, and location services.',
    starterTip: 'Use SwiftData with pre-bundled JSON seed data for instant offline map rendering with zero network latency.',
    accentColor: '#F05138',
  },
  {
    id: 'idea-hostel-crafter',
    name: 'Hostel Crafter',
    tagline: 'On-device meal recognition and nutritional insights powered by Core ML.',
    description: 'An intelligent dietary logging iOS app that uses on-device computer vision to identify regional mess dishes and track daily nutritional intake with complete privacy.',
    category: 'Core ML & AI',
    difficulty: 'Intermediate',
    technologies: ['SwiftUI', 'Core ML', 'Vision Framework', 'Swift Charts', 'WidgetKit'],
    keyFeatures: [
      'Camera-based instant meal recognition using on-device ML models',
      'Macro and micronutrient trend analysis with Swift Charts',
      'Interactive Lock Screen and Home Screen daily calorie widgets',
      '100% private processing with zero data leaving the user device',
    ],
    whyBuildThis: 'Experience end-to-end Apple Intelligence workflows: train your own image classification model with Create ML on a Mac, and deploy it inside a fluid SwiftUI application.',
    starterTip: 'Export a MobileNetV2 or YOLOv8 model directly to Core ML (.mlpackage) format and run inference via Vision VNCoreMLRequest.',
    accentColor: '#10B981',
  },
  {
    id: 'idea-shuttle-pulse',
    name: 'ShuttlePulse',
    tagline: 'Real-time campus transit radar with Dynamic Island & Live Activities.',
    description: 'A lightweight transit tracker that broadcasts departure times and estimated arrival updates for IIT Jodhpur electric shuttles directly to the Lock Screen and Dynamic Island.',
    category: 'Campus Utilities',
    difficulty: 'Intermediate',
    technologies: ['SwiftUI', 'ActivityKit', 'CoreLocation', 'watchOS', 'SwiftData'],
    keyFeatures: [
      'Live Activities with real-time countdown on the Dynamic Island',
      'Geofenced alerts when the next shuttle is 2 minutes from your hostel',
      'Companion watchOS complication for wrist-glance departure times',
      'Low-power background location updates',
    ],
    whyBuildThis: 'Master modern iOS capabilities like ActivityKit, Dynamic Island animations, and watchOS complications that distinguish top-tier Apple platform engineers.',
    starterTip: 'Design custom ActivityKit views for both compact leading/trailing Dynamic Island states and expanded Lock Screen presentations.',
    accentColor: '#F59E0B',
  },
  {
    id: 'idea-swift-pulse-mac',
    name: 'SwiftPulse macOS',
    tagline: 'Ultra-lightweight menu bar hardware telemetry for Apple Silicon.',
    description: 'A native macOS menu-bar utility written in pure Swift that displays Apple Silicon CPU/GPU thermal states, Unified Memory pressure, and battery cycle health with near-zero resource consumption.',
    category: 'macOS & Tools',
    difficulty: 'Intermediate',
    technologies: ['SwiftUI', 'MenuBarExtra', 'IOKit', 'OSLog', 'macOS SDK'],
    keyFeatures: [
      'Compact menu bar icon displaying real-time memory pressure and SoC temperature',
      'Interactive dropdown with sparkline graphs and top process consumers',
      'Native Apple Silicon architecture without Rosetta translation',
      'Zero background battery drain using efficient event notifications',
    ],
    whyBuildThis: 'Dive into native macOS development and low-level Darwin/IOKit C-interop within modern Swift, moving beyond mobile apps into desktop engineering.',
    starterTip: 'Use SwiftUI MenuBarExtra API introduced in macOS 13+ along with host_processor_info kernel statistics for low-overhead sampling.',
    accentColor: '#3B82F6',
  },
  {
    id: 'idea-desert-ecocycle',
    name: 'Desert Eco-Cycle',
    tagline: 'Interactive Thar water conservation playground for Swift Student Challenge.',
    description: 'An educational Swift Playgrounds experience demonstrating regional desert water stewardship, traditional Bawari stepwells, and groundwater retention algorithms through gamified physics simulations.',
    category: 'Student Challenge',
    difficulty: 'Beginner Friendly',
    technologies: ['Swift Playgrounds', 'SpriteKit', 'AVFoundation', 'SwiftUI'],
    keyFeatures: [
      'Interactive 3-minute storytelling experience conforming to WWDC guidelines',
      'SpriteKit water particle physics simulation showing rainwater collection',
      'Spatial audio soundscape created with AVFoundation',
      'Accessible high-contrast UI with VoiceOver labels for educational impact',
    ],
    whyBuildThis: 'Ideal candidate project for winning the Apple Swift Student Challenge! Apple judges look for regional cultural relevance, innovative storytelling, and playful user interactivity.',
    starterTip: 'Keep the experience fully contained within a single .swiftpm playground book that executes smoothly on both iPad and Mac within 3 minutes.',
    accentColor: '#EC4899',
  },
  {
    id: 'idea-bionic-typography',
    name: 'Bionic Typography Lab',
    tagline: 'Accessible reading assistant & typography playground for neurodivergent learners.',
    description: 'An accessibility-first reading tool that uses variable font weighting, syllable isolation, and text-to-speech to enhance reading speed and comprehension for dyslexic and ADHD readers.',
    category: 'Accessibility',
    difficulty: 'Beginner Friendly',
    technologies: ['SwiftUI', 'Apple HIG Accessibility', 'Dynamic Type', 'AVSpeechSynthesizer'],
    keyFeatures: [
      'Real-time typographic text transformation highlighting fixation points',
      'Customizable reading pace slider with synchronous audio narration',
      'High contrast dark and light modes adhering to Apple Accessibility Guidelines',
      'PDF and EPUB import with on-device text parsing',
    ],
    whyBuildThis: 'Build empathy-driven software that showcases deep mastery of Apple Accessibility APIs, Dynamic Type scaling, and human-centered design principles.',
    starterTip: 'Leverage AttributedString in Swift 6 to style specific substrings dynamically without incurring layout recomputation penalties.',
    accentColor: '#8B5CF6',
  },
  {
    id: 'idea-snippet-stash',
    name: 'SwiftStash macOS',
    tagline: 'Global hotkey SwiftUI snippet and regex stash designed for Xcode developers.',
    description: 'A keyboard-first developer companion that enables instant searching, previewing, and inserting of frequent SwiftUI modifiers, custom layout math, and concurrency patterns via a global shortcut.',
    category: 'macOS & Tools',
    difficulty: 'Advanced',
    technologies: ['SwiftUI', 'AppKit', 'Accessibility APIs', 'KeychainAccess', 'Swift 6'],
    keyFeatures: [
      'Global keyboard summon (Cmd+Shift+S) with instant fuzzy search',
      'Live syntax-highlighted code preview with copy-to-clipboard formatting',
      'Pre-populated collection of idiomatic Swift 6 concurrency patterns (Actors, Tasks)',
      'Local encrypted snippet database using SQLite or SwiftData',
    ],
    whyBuildThis: 'Build a tool that you and your fellow club members will actually use every single day during Xcode development workshops and hackathons.',
    starterTip: 'Integrate CGEventTap or NSEvent global monitors with proper macOS Accessibility permissions to capture global keyboard shortcuts.',
    accentColor: '#06B6D4',
  },
  {
    id: 'idea-whisper-notes',
    name: 'WhisperClass Audio Notes',
    tagline: 'Private, 100% on-device lecture recording and intelligent transcription.',
    description: 'A student study companion that records classroom lectures and transcribes spoken audio into searchable, structured Markdown notes using on-device speech models with complete data privacy.',
    category: 'Core ML & AI',
    difficulty: 'Advanced',
    technologies: ['AVFoundation', 'Speech Framework', 'SwiftData', 'Create ML'],
    keyFeatures: [
      'Live audio waveform visualizer synced to recording timestamps',
      'On-device speech-to-text transcription with zero server uploads',
      'Automated key-concept extraction and chapter bookmarking',
      'Export notes directly as Markdown or Apple Notes compatible format',
    ],
    whyBuildThis: 'Tackles an essential student pain point while putting the power of Apple Silicon neural engines and modern AVFoundation audio processing into practice.',
    starterTip: 'Use SFSpeechRecognizer with requiresOnDeviceRecognition enabled to guarantee that audio never leaves the device and works without Wi-Fi.',
    accentColor: '#6366F1',
  },
]
