export interface LearningModule {
  id: string
  title: string
  duration: string
  summary: string
  topics: string[]
  learningOutcomes: string[]
  officialDocsUrl: string
  codeSnippet?: {
    filename: string
    code: string
  }
}

export interface LearningTrack {
  id: string
  title: string
  shortDescription: string
  detailedDescription: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  estimatedHours: string
  iconName: string
  modulesCount: number
  featuredOnHome?: boolean
  modules: LearningModule[]
}

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: 'swift-fundamentals',
    title: 'Swift Fundamentals',
    shortDescription: 'Master modern Swift syntax, safe typing, collections, functions, and object-oriented fundamentals.',
    detailedDescription: 'Start your journey with Swift—Apple’s fast, modern, and type-safe language. Learn core variables, control flow, value types, optionals, and protocols with hands-on examples.',
    level: 'Beginner',
    estimatedHours: '12-16 hours',
    iconName: 'Code2',
    modulesCount: 4,
    featuredOnHome: true,
    modules: [
      {
        id: 'swift-mod-1',
        title: 'Variables, Constants & The Type System',
        duration: '2.5 hrs',
        summary: 'Explore type safety, type inference, strings, numeric primitives, and mutability with let and var.',
        topics: ['let vs var mutability', 'Type inference & explicit annotations', 'String interpolation', 'Tuples & Basic operations'],
        learningOutcomes: [
          'Differentiate between immutable constants and mutable variables',
          'Leverage type inference to write expressive, clean code',
          'Prevent unintended state mutation using functional idioms'
        ],
        officialDocsUrl: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/',
        codeSnippet: {
          filename: 'Basics.swift',
          code: `let groupName: String = "Swift Developer Group IIT Jodhpur"
var activeMembers: Int = 42

// Swift encourages immutability:
let welcomeMessage = "Welcome to \\(groupName)!"
print(welcomeMessage)`
        }
      },
      {
        id: 'swift-mod-2',
        title: 'Control Flow & Pattern Matching',
        duration: '3 hrs',
        summary: 'Write structured logic with if/else, guard statements, for-in loops, and exhaustive switch expressions.',
        topics: ['guard let early exits', 'for-in loops & ranges', 'Exhaustive pattern matching with switch', 'where clauses'],
        learningOutcomes: [
          'Eliminate deeply nested code pyramids using early guard returns',
          'Utilize pattern matching on values, tuples, and ranges',
          'Write safe iteration over sequences and intervals'
        ],
        officialDocsUrl: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/controlflow/',
        codeSnippet: {
          filename: 'ControlFlow.swift',
          code: `func evaluateStatus(score: Int) -> String {
    guard score >= 0 else { return "Invalid Score" }
    
    switch score {
    case 90...100: return "Distinction"
    case 75..<90:  return "Merit"
    case 50..<75:  return "Pass"
    default:       return "Needs Review"
    }
}`
        }
      },
      {
        id: 'swift-mod-3',
        title: 'Optionals & Nil-Safety Architecture',
        duration: '3.5 hrs',
        summary: 'Understand the pinnacle of Swift safety: dealing with the presence or absence of a value without null pointer exceptions.',
        topics: ['Optional type wrapping', 'Optional binding (if let / guard let)', 'Nil-coalescing operator (??)', 'Optional chaining (?.)'],
        learningOutcomes: [
          'Design robust code that never crashes on nil values',
          'Safely unpack values using idiomatic Swift patterns',
          'Provide sensible fallbacks with the ?? operator'
        ],
        officialDocsUrl: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/#Optionals',
        codeSnippet: {
          filename: 'Optionals.swift',
          code: `var studentHandle: String? = "jodhpur_dev"

// Safe unwrapping with guard
func greetMember(handle: String?) {
    guard let validHandle = handle else {
        print("Hello, Anonymous Builder!")
        return
    }
    print("Welcome, @\\(validHandle)!")
}

greetMember(handle: studentHandle)`
        }
      },
      {
        id: 'swift-mod-4',
        title: 'Structures, Classes & Protocols',
        duration: '4 hrs',
        summary: 'Compare value types (structs) versus reference types (classes) and design protocol-oriented Swift code.',
        topics: ['Structs vs Classes', 'Mutating methods', 'Protocol definitions & extensions', 'Access control (private, public)'],
        learningOutcomes: [
          'Choose structs by default for thread safety and value semantics',
          'Compose behavior cleanly with protocol extensions',
          'Model domain problems without deep inheritance hierarchies'
        ],
        officialDocsUrl: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/classesandstructures/',
        codeSnippet: {
          filename: 'Protocols.swift',
          code: `protocol Launchable {
    var title: String { get }
    func execute()
}

struct Project: Launchable {
    let title: String
    func execute() {
        print("Deploying \\(title) to iOS simulator...")
    }
}`
        }
      }
    ]
  },
  {
    id: 'swiftui-essentials',
    title: 'SwiftUI Essentials',
    shortDescription: 'Build reactive, adaptive user interfaces across iOS, iPadOS, and macOS using declarative views.',
    detailedDescription: 'SwiftUI transforms UI engineering. Learn how declarative syntax, modifiers, reactive state (@State, @Binding), navigation stacks, and spring animations create delightful interfaces.',
    level: 'Beginner',
    estimatedHours: '14-18 hours',
    iconName: 'Layers',
    modulesCount: 4,
    featuredOnHome: true,
    modules: [
      {
        id: 'swiftui-mod-1',
        title: 'Declarative Views, Stacks & Modifiers',
        duration: '3.5 hrs',
        summary: 'Understand how views are lightweight structs and assemble UI with VStack, HStack, ZStack, and layout modifiers.',
        topics: ['View hierarchy', 'VStack, HStack, ZStack', 'Layout modifiers ordering', 'SF Symbols integration'],
        learningOutcomes: [
          'Build clean hierarchical layouts without manual constraint calculations',
          'Understand how modifier ordering influences the rendered view',
          'Incorporate SF Symbols with dynamic type accessibility'
        ],
        officialDocsUrl: 'https://developer.apple.com/documentation/swiftui/views-and-controls',
        codeSnippet: {
          filename: 'WelcomeCard.swift',
          code: `import SwiftUI

struct WelcomeCard: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Image(systemName: "swift")
                .font(.system(size: 36, weight: .bold))
                .foregroundStyle(.orange)
            
            Text("Swift Developer Group")
                .font(.headline)
            
            Text("IIT Jodhpur Chapter")
                .font(.subheadline)
                .foregroundStyle(.secondary)
        }
        .padding(20)
        .background(Color(.secondarySystemBackground))
        .clipShape(RoundedRectangle(cornerRadius: 16))
    }
}`
        }
      },
      {
        id: 'swiftui-mod-2',
        title: 'State Management: @State, @Binding & @Observable',
        duration: '4 hrs',
        summary: 'Master the single source of truth in SwiftUI. Drive user interfaces reactively with state and the modern @Observable macro.',
        topics: ['@State for local view state', '@Binding for child components', 'Modern @Observable macro (iOS 17+)', 'Environment values'],
        learningOutcomes: [
          'Establish a reliable single source of truth across views',
          'Pass two-way mutable bindings cleanly to reusable subviews',
          'Manage shared domain models with the Observation framework'
        ],
        officialDocsUrl: 'https://developer.apple.com/documentation/swiftui/managing-user-interface-state',
        codeSnippet: {
          filename: 'CounterView.swift',
          code: `import SwiftUI

struct CounterView: View {
    @State private var commitCount = 0
    
    var body: some View {
        Button {
            withAnimation(.spring(response: 0.3)) {
                commitCount += 1
            }
        } label: {
            Label("Commits: \\(commitCount)", systemImage: "sparkles")
                .font(.subheadline.bold())
                .padding()
                .background(.orange.gradient)
                .foregroundStyle(.white)
                .clipShape(Capsule())
        }
    }
}`
        }
      },
      {
        id: 'swiftui-mod-3',
        title: 'NavigationStack, Sheets & Lists',
        duration: '3.5 hrs',
        summary: 'Construct multi-screen mobile experiences with modern type-safe NavigationStack, sheets, and dynamic Lists.',
        topics: ['NavigationStack & navigationDestination', 'Modal presentations with .sheet', 'Dynamic LazyVStack & List', 'Pull-to-refresh & search'],
        learningOutcomes: [
          'Implement programmatic, deep-linkable navigation',
          'Present modal detail views with appropriate dismiss gestures',
          'Display efficient scrolling lists with searchable modifiers'
        ],
        officialDocsUrl: 'https://developer.apple.com/documentation/swiftui/navigationstack',
        codeSnippet: {
          filename: 'AppNavigation.swift',
          code: `NavigationStack {
    List(topics, id: \\.self) { topic in
        NavigationLink(value: topic) {
            Text(topic)
        }
    }
    .navigationTitle("Swift Tracks")
    .navigationDestination(for: String.self) { topic in
        TopicDetailView(title: topic)
    }
}`
        }
      },
      {
        id: 'swiftui-mod-4',
        title: 'Spring Animations & Interactive Gestures',
        duration: '3.5 hrs',
        summary: 'Design fluid Apple-grade micro-interactions using spring physics, matched geometry effects, and drag gestures.',
        topics: ['Implicit vs Explicit animations', 'Custom spring parameters', 'matchedGeometryEffect transitions', 'Drag & Magnification gestures'],
        learningOutcomes: [
          'Create natural-feeling spring physics animations',
          'Seamlessly morph views between grid and full-screen layouts',
          'Implement responsive gesture interactions with visual feedback'
        ],
        officialDocsUrl: 'https://developer.apple.com/documentation/swiftui/animation',
        codeSnippet: {
          filename: 'CardAnimation.swift',
          code: `withAnimation(.spring(response: 0.4, dampingFraction: 0.75)) {
    isExpanded.toggle()
}`
        }
      }
    ]
  },
  {
    id: 'ios-app-development',
    title: 'iOS App Development',
    shortDescription: 'Engineer full-featured applications with Xcode, SwiftData, modern networking, and App Store readiness.',
    detailedDescription: 'Take your ideas into working production apps. Learn Xcode debugging, structured app architecture, URLSession async networking, local persistence with SwiftData, and App Store deployment pipelines.',
    level: 'Intermediate',
    estimatedHours: '16-20 hours',
    iconName: 'Smartphone',
    modulesCount: 4,
    featuredOnHome: true,
    modules: [
      {
        id: 'ios-mod-1',
        title: 'Xcode Mastery & App Lifecycle',
        duration: '3.5 hrs',
        summary: 'Navigate the modern Xcode interface, manage assets and SF Symbols, configure targets, and inspect view hierarchies.',
        topics: ['Xcode 16+ tips & shortcuts', 'Asset Catalogs & Dark Mode assets', 'App lifecycle scene delegates', 'LLVM & View Debugger'],
        learningOutcomes: [
          'Operate Xcode efficiently with keyboard-centric workflows',
          'Diagnose layout bugs using the 3D visual debugger',
          'Structure multi-target iOS projects with clean separation'
        ],
        officialDocsUrl: 'https://developer.apple.com/xcode/',
        codeSnippet: {
          filename: 'AppEntry.swift',
          code: `import SwiftUI

@main
struct SwiftClubApp: App {
    var body: some Scene {
        WindowGroup {
            MainTabView()
        }
    }
}`
        }
      },
      {
        id: 'ios-mod-2',
        title: 'Modern Asynchronous Networking with URLSession',
        duration: '4.5 hrs',
        summary: 'Communicate with external REST APIs using async/await, Codable JSON parsing, error handling, and offline fallbacks.',
        topics: ['async/await syntax with URLSession', 'Decodable protocol parsing', 'Generic API client design', 'Network status awareness'],
        learningOutcomes: [
          'Fetch and serialize remote API data safely with Swift concurrency',
          'Decode complex nested JSON with custom coding keys',
          'Implement graceful network error handling and retry mechanisms'
        ],
        officialDocsUrl: 'https://developer.apple.com/documentation/foundation/urlsession',
        codeSnippet: {
          filename: 'NetworkClient.swift',
          code: `func fetchClubAnnouncements() async throws -> [Announcement] {
    let url = URL(string: "https://api.club.iitj.ac.in/announcements")!
    let (data, response) = try await URLSession.shared.data(from: url)
    
    guard let http = response as? HTTPURLResponse, http.statusCode == 200 else {
        throw NetworkError.serverUnavailable
    }
    return try JSONDecoder().decode([Announcement].self, from: data)
}`
        }
      },
      {
        id: 'ios-mod-3',
        title: 'Local Storage & Persistence with SwiftData',
        duration: '4 hrs',
        summary: 'Persist relational student and app data on-device using Apple’s modern SwiftData framework with zero boilerplate.',
        topics: ['@Model class annotations', 'ModelContainer & ModelContext', '@Query macro for declarative fetch', 'Migration & relationships'],
        learningOutcomes: [
          'Store structured local records without manual Core Data schemas',
          'Filter and sort on-disk data directly inside SwiftUI views',
          'Synchronize persistent models with automatic schema migrations'
        ],
        officialDocsUrl: 'https://developer.apple.com/documentation/swiftdata',
        codeSnippet: {
          filename: 'ClubRecord.swift',
          code: `import SwiftData

@Model
final class WorkshopAttendee {
    var studentId: String
    var name: String
    var checkInTime: Date
    
    init(studentId: String, name: String) {
        self.studentId = studentId
        self.name = name
        self.checkInTime = Date()
    }
}`
        }
      },
      {
        id: 'ios-mod-4',
        title: 'Accessibility (VoiceOver) & App Store Readiness',
        duration: '4 hrs',
        summary: 'Make your app accessible to everyone through VoiceOver audit, Dynamic Type scaling, localized strings, and TestFlight preparation.',
        topics: ['VoiceOver accessibility labels & traits', 'Dynamic Type font scaling', 'Privacy manifests & permissions', 'TestFlight beta distribution'],
        learningOutcomes: [
          'Design fully accessible experiences tested via Accessibility Inspector',
          'Respect user text size preferences across all custom components',
          'Prepare App Store metadata, screenshots, and test builds'
        ],
        officialDocsUrl: 'https://developer.apple.com/accessibility/ios/',
        codeSnippet: {
          filename: 'AccessibleButton.swift',
          code: `Button(action: openNotes) {
    Image(systemName: "book.fill")
}
.accessibilityLabel("Open Swift Notes")
.accessibilityHint("Navigates to the offline study notes reader")`
        }
      }
    ]
  },
  {
    id: 'app-design-prototyping',
    title: 'App Design & Prototyping',
    shortDescription: 'Master Apple Human Interface Guidelines (HIG), spatial layout, typography, and interactive prototyping.',
    detailedDescription: 'Great apps feel natural and effortless. Study Apple’s Human Interface Guidelines, understand SF Pro typographic scale, navigation patterns, iconography, and touch-target ergonomics.',
    level: 'Beginner',
    estimatedHours: '10-14 hours',
    iconName: 'Palette',
    modulesCount: 3,
    featuredOnHome: true,
    modules: [
      {
        id: 'design-mod-1',
        title: 'Apple Human Interface Guidelines (HIG)',
        duration: '3.5 hrs',
        summary: 'Dive deep into the principles of clarity, deference, and depth that define iOS, iPadOS, and macOS aesthetics.',
        topics: ['The 3 Core HIG Principles', 'Clarity, Deference, and Depth', 'Navigation structures (Tabs vs Stacks)', 'Content hierarchy & negative space'],
        learningOutcomes: [
          'Evaluate mobile designs against official Apple quality standards',
          'Choose the right navigation model for varied application domains',
          'Employ negative space and subtle materials to reduce visual clutter'
        ],
        officialDocsUrl: 'https://developer.apple.com/design/human-interface-guidelines/',
        codeSnippet: {
          filename: 'HIGPrinciples.md',
          code: `1. Clarity: Text is legible at every size, icons are precise, adornments are unobtrusive.
2. Deference: Fluid motion and a crisp interface help people understand and interact with content.
3. Depth: Distinct visual layers and realistic motion convey hierarchy.`
        }
      },
      {
        id: 'design-mod-2',
        title: 'Typography, Color Palettes & SF Symbols',
        duration: '3.5 hrs',
        summary: 'Utilize SF Pro typography, system semantic colors, contrast ratios, and the 5,000+ SF Symbols icon library.',
        topics: ['SF Pro Dynamic Type scale', 'Semantic UI colors (.secondary, .tint)', 'SF Symbols variable rendering', 'Dark mode color adaptation'],
        learningOutcomes: [
          'Use semantic colors that automatically invert cleanly in Dark Mode',
          'Animate and color SF Symbols with multicolor and hierarchical modes',
          'Maintain accessible WCAG AAA contrast across all screens'
        ],
        officialDocsUrl: 'https://developer.apple.com/design/human-interface-guidelines/color',
        codeSnippet: {
          filename: 'SymbolsDesign.swift',
          code: `Image(systemName: "bell.badge.fill")
    .symbolRenderingMode(.multicolor)
    .font(.title2)
    .symbolEffect(.bounce, value: notificationCount)`
        }
      },
      {
        id: 'design-mod-3',
        title: 'Prototyping & Motion Micro-Interactions',
        duration: '4 hrs',
        summary: 'Create interactive prototypes that convey real haptic and animated feedback before writing production code.',
        topics: ['Wireframing & interaction flows', 'Haptic feedback (UIImpactFeedbackGenerator)', 'Sheet detents and bottom modals', 'Usability testing heuristics'],
        learningOutcomes: [
          'Map complete user journeys from launch to task completion',
          'Incorporate subtle haptic feedback for user confirmation',
          'Conduct student usability tests and iterate quickly'
        ],
        officialDocsUrl: 'https://developer.apple.com/design/human-interface-guidelines/motion',
        codeSnippet: {
          filename: 'Haptics.swift',
          code: `let generator = UIImpactFeedbackGenerator(style: .medium)
generator.impactOccurred()`
        }
      }
    ]
  },
  {
    id: 'advanced-swift',
    title: 'Advanced Swift & Concurrency',
    shortDescription: 'Deep dive into async/await, Actors, Sendable safety, Generics, and modern architecture patterns.',
    detailedDescription: 'For developers ready to build high-performance, rock-solid applications. Explore modern Swift structured concurrency, actor isolation to eliminate data races, advanced generic constraints, and protocols with associated types.',
    level: 'Advanced',
    estimatedHours: '16-22 hours',
    iconName: 'Cpu',
    modulesCount: 3,
    featuredOnHome: false,
    modules: [
      {
        id: 'adv-mod-1',
        title: 'Structured Concurrency: async/await & Task Groups',
        duration: '5 hrs',
        summary: 'Master async let, structured Task cancellation, TaskGroup concurrency, and continuous AsyncStreams.',
        topics: ['async let parallel execution', 'Task cancellation cooperative checking', 'withTaskGroup dynamic concurrency', 'AsyncStream generators'],
        learningOutcomes: [
          'Run concurrent background tasks without thread deadlocks',
          'Handle task cancellation cleanly when views disappear',
          'Stream continuous event pipelines asynchronously'
        ],
        officialDocsUrl: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/',
        codeSnippet: {
          filename: 'Concurrency.swift',
          code: `func loadDashboardData() async throws -> (User, [Project]) {
    async let user = fetchUserProfile()
    async let projects = fetchUserProjects()
    return try await (user, projects)
}`
        }
      },
      {
        id: 'adv-mod-2',
        title: 'Actors & Data-Race Safety',
        duration: '5 hrs',
        summary: 'Prevent data races at compile time with actor isolation, GlobalActor annotations, and Sendable conformance.',
        topics: ['actor keyword & thread confinement', '@MainActor UI thread binding', 'Sendable types & compiler checking', 'Nonisolated methods'],
        learningOutcomes: [
          'Eliminate synchronization locks and race conditions completely',
          'Safely dispatch updates to the MainActor UI thread',
          'Comply with Swift 6 strict concurrency checks'
        ],
        officialDocsUrl: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/#Actors',
        codeSnippet: {
          filename: 'SafeCache.swift',
          code: `actor ClubAssetCache {
    private var cache: [String: Data] = [:]
    
    func store(_ data: Data, for key: String) {
        cache[key] = data
    }
    
    func get(_ key: String) -> Data? {
        cache[key]
    }
}`
        }
      },
      {
        id: 'adv-mod-3',
        title: 'Generics, Opaque Types & Protocol Extensions',
        duration: '5 hrs',
        summary: 'Harness the full power of the Swift type system with parameterized types, some vs any, and type constraints.',
        topics: ['Generic functions & types', 'some View opaque return types', 'any Protocol existential containers', 'where type constraints'],
        learningOutcomes: [
          'Write reusable, high-performance algorithms for any data type',
          'Understand performance trade-offs between some and any',
          'Design expressive Domain-Specific Languages (DSLs) in Swift'
        ],
        officialDocsUrl: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/generics/',
        codeSnippet: {
          filename: 'Generics.swift',
          code: `func findFirst<T: Equatable>(in items: [T], matching target: T) -> Int? {
    for (index, item) in items.enumerated() {
        if item == target { return index }
    }
    return nil
}`
        }
      }
    ]
  },
  {
    id: 'machine-learning-swift',
    title: 'Machine Learning with Core ML',
    shortDescription: 'Deploy fast, private on-device machine learning models with Core ML, Vision, and Create ML.',
    detailedDescription: 'Harness the Apple Neural Engine. Discover how to train lightweight models in Create ML, run low-latency computer vision and natural language models locally on device, and respect user privacy.',
    level: 'Advanced',
    estimatedHours: '12-16 hours',
    iconName: 'Sparkles',
    modulesCount: 3,
    featuredOnHome: false,
    modules: [
      {
        id: 'ml-mod-1',
        title: 'Introduction to Core ML & Neural Engine',
        duration: '4 hrs',
        summary: 'Understand on-device AI advantages: zero network latency, zero server costs, and complete user privacy.',
        topics: ['Apple Silicon & Neural Engine architecture', '.mlmodelc compilation & inspection', 'Core ML performance optimizations', 'Privacy-first computing'],
        learningOutcomes: [
          'Integrate pre-trained Core ML models into Xcode projects',
          'Analyze model execution time across CPU, GPU, and Neural Engine',
          'Deliver offline AI features that never upload data to servers'
        ],
        officialDocsUrl: 'https://developer.apple.com/machine-learning/core-ml/',
        codeSnippet: {
          filename: 'CoreMLInference.swift',
          code: `import CoreML

let config = MLModelConfiguration()
config.computeUnits = .all // Neural Engine + GPU + CPU
let model = try MobileNetV2(configuration: config)`
        }
      },
      {
        id: 'ml-mod-2',
        title: 'Vision Framework & Real-Time Detection',
        duration: '4.5 hrs',
        summary: 'Detect objects, classify images, recognize handwritten text, and track body poses directly in live camera feeds.',
        topics: ['VNRecognizeTextRequest', 'VNCoreMLRequest integration', 'Real-time AVCaptureSession piping', 'Bounding box coordinate mapping'],
        learningOutcomes: [
          'Perform OCR on campus signboards or student ID badges',
          'Map Vision normalized coordinates to SwiftUI screen pixels',
          'Achieve smooth 60 FPS vision processing pipelines'
        ],
        officialDocsUrl: 'https://developer.apple.com/documentation/vision',
        codeSnippet: {
          filename: 'TextRecognition.swift',
          code: `import Vision

let request = VNRecognizeTextRequest { request, error in
    guard let observations = request.results as? [VNRecognizedTextObservation] else { return }
    for observation in observations {
        let candidate = observation.topCandidates(1).first?.string
        print("Recognized: \\(candidate ?? "")")
    }
}`
        }
      },
      {
        id: 'ml-mod-3',
        title: 'Training Custom Models with Create ML',
        duration: '4 hrs',
        summary: 'Use the no-code/low-code Create ML tool on macOS to train custom image classifiers and text classifiers using local data.',
        topics: ['Create ML dataset preparation', 'Transfer learning fundamentals', 'Evaluating precision and recall metrics', 'Exporting models to Xcode'],
        learningOutcomes: [
          'Collect and label clean training datasets',
          'Train a custom image classification model in minutes on a Mac',
          'Benchmark validation metrics before deploying into production'
        ],
        officialDocsUrl: 'https://developer.apple.com/machine-learning/create-ml/',
        codeSnippet: {
          filename: 'ModelOutput.md',
          code: `Create ML Workflow:
1. Prepare labeled image folders (e.g., CampusBuildings/LHC, CampusBuildings/Library)
2. Drag dataset into Create ML Mac app
3. Evaluate test accuracy metrics
4. Drag generated .mlmodel directly into Xcode`
        }
      }
    ]
  }
]
