export interface NoteSection {
  id: string
  title: string
  content: string
  codeSnippet?: {
    language: string
    code: string
  }
}

export interface NoteItem {
  id: string
  slug: string
  title: string
  topic: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  readTime: string
  description: string
  format: 'Markdown' | 'PDF'
  lastUpdated: string
  summary: string
  sections: NoteSection[]
}

export const NOTE_TOPICS = [
  'All',
  'Swift Basics',
  'Control Flow',
  'Functions',
  'Collections',
  'Optionals',
  'Object-Oriented Programming',
  'Protocols',
  'SwiftUI',
  'State Management',
  'Networking',
  'App Architecture',
]

export const NOTES_DATA: NoteItem[] = [
  {
    id: 'note-swift-basics',
    slug: 'swift-basics-and-type-system',
    title: 'Swift Basics & The Type System',
    topic: 'Swift Basics',
    level: 'Beginner',
    readTime: '6 min read',
    description: 'An in-depth introduction to Swift’s strong static type system, immutability with let, and type inference mechanisms.',
    format: 'Markdown',
    lastUpdated: 'Spring 2026',
    summary: 'Master constants, variables, numeric types, strings, and the fundamental philosophy behind Swift safety.',
    sections: [
      {
        id: 'the-core-philosophy',
        title: 'The Core Philosophy: Safe by Default',
        content: `Swift was designed from the ground up to prevent common programming bugs like null pointer dereferences, integer overflows, and accidental state mutation.

In Swift, every constant or variable must have a known type at compile time. By preferring constants declared with **let** over mutable variables declared with **var**, your code becomes self-documenting and intrinsically thread-safe.`,
        codeSnippet: {
          language: 'swift',
          code: `// Declaring an immutable constant
let campusName = "IIT Jodhpur"

// Attempting to reassign will trigger a compiler error:
// campusName = "Another Campus" // ❌ Error: Cannot assign to value: 'campusName' is a 'let' constant

var activeParticipants = 12
activeParticipants += 1 // ✅ Valid mutation`
        }
      },
      {
        id: 'type-inference',
        title: 'Type Inference vs Explicit Annotations',
        content: `You rarely need to write explicit type annotations because the Swift compiler infers types automatically from initial values. However, explicit types are helpful when resolving ambiguity or creating interface contracts.`,
        codeSnippet: {
          language: 'swift',
          code: `// Inferred as Double
let pi = 3.14159

// Explicit Float annotation
let ratio: Float = 1.618

// String interpolation is clean and performant
let clubGreeting = "Hello from \\(campusName)! Current builders: \\(activeParticipants)"
print(clubGreeting)`
        }
      },
      {
        id: 'tuples',
        title: 'Compound Values with Tuples',
        content: `Tuples group multiple values into a single compound value. The values within a tuple can be of any type and do not have to be of the same type. Tuples are especially handy for returning multiple values from a function.`,
        codeSnippet: {
          language: 'swift',
          code: `let httpResponse = (statusCode: 200, message: "OK", timestamp: 1714000000)

print("Code: \\(httpResponse.statusCode)")
print("Status: \\(httpResponse.message)")`
        }
      }
    ]
  },
  {
    id: 'note-optionals',
    slug: 'optionals-and-nil-safety',
    title: 'Optionals & Nil-Safety Architecture',
    topic: 'Optionals',
    level: 'Beginner',
    readTime: '8 min read',
    description: 'Understand the concept that eliminated the billion-dollar null pointer mistake in modern iOS applications.',
    format: 'Markdown',
    lastUpdated: 'Spring 2026',
    summary: 'Deep dive into Wrapped values, optional binding with if let and guard let, nil coalescing, and force unwrapping risks.',
    sections: [
      {
        id: 'what-is-an-optional',
        title: 'What Is an Optional?',
        content: `An optional in Swift is an enum with two cases: **.none** (representing nil) and **.some(value)** (representing the wrapped value).

In most languages, any object reference can unexpectedly be null, leading to runtime crashes. In Swift, non-optional variables are guaranteed by the compiler to always hold a valid instance.`,
        codeSnippet: {
          language: 'swift',
          code: `var regularString: String = "Hello"
// regularString = nil // ❌ Compile error! Non-optional type 'String' cannot be nil

var optionalString: String? = "Hello"
optionalString = nil // ✅ Perfectly valid`
        }
      },
      {
        id: 'unwrapping-patterns',
        title: 'Unwrapping Patterns: if let vs guard let',
        content: `To use the value inside an optional, you must safely unwrap it. Swift provides two primary idiomatic structures:

1. **if let**: Creates a scoped block where the value is non-nil.
2. **guard let**: Unwraps the value for the remainder of the enclosing function, requiring an early exit if nil.`,
        codeSnippet: {
          language: 'swift',
          code: `func processStudentBadge(rollNumber: String?) {
    // Early exit pattern with guard
    guard let roll = rollNumber, !roll.isEmpty else {
        print("Missing or invalid student roll number.")
        return
    }
    
    // 'roll' is now a standard, non-optional String available for the rest of the function!
    print("Issuing digital club pass for: \\(roll.uppercased())")
}`
        }
      },
      {
        id: 'nil-coalescing',
        title: 'The Nil-Coalescing Operator (??)',
        content: `When an optional is nil and you have a reasonable default value, use the nil-coalescing operator **??** to provide fallback values with zero boilerplate.`,
        codeSnippet: {
          language: 'swift',
          code: `let customNickname: String? = nil
let displayName = customNickname ?? "Club Member"

print("Welcome, \\(displayName)!") // Prints: Welcome, Club Member!`
        }
      }
    ]
  },
  {
    id: 'note-control-flow',
    slug: 'control-flow-and-pattern-matching',
    title: 'Control Flow & Pattern Matching',
    topic: 'Control Flow',
    level: 'Beginner',
    readTime: '6 min read',
    description: 'Explore loops, ranges, guard statements, and exhaustive pattern matching using Swift switch syntax.',
    format: 'Markdown',
    lastUpdated: 'Spring 2026',
    summary: 'Write readable branching logic without endless nested if-statements.',
    sections: [
      {
        id: 'switch-statements',
        title: 'Exhaustive Switch Statements',
        content: `Unlike C and Java, Swift switch statements do not fall through by default (no break required). Furthermore, they must be exhaustive: every possible value must be accounted for, eliminating unhandled state bugs.`,
        codeSnippet: {
          language: 'swift',
          code: `enum TrackLevel {
    case beginner
    case intermediate
    case advanced
}

let level = TrackLevel.intermediate

switch level {
case .beginner:
    print("Welcome! Start with Swift Fundamentals.")
case .intermediate:
    print("Jump straight into SwiftUI views and state.")
case .advanced:
    print("Explore Swift concurrency and Core ML.")
}`
        }
      },
      {
        id: 'where-clauses',
        title: 'Pattern Matching with where Clauses',
        content: `A switch case can use a **where** clause to check for additional conditions, giving you expressive filter power.`,
        codeSnippet: {
          language: 'swift',
          code: `let studentScore = (marks: 92, hasCompletedProjects: true)

switch studentScore {
case let (marks, true) where marks >= 90:
    print("Eligible for Swift Student Challenge Mentorship!")
case (75...100, _):
    print("Strong performance. Focus on portfolio projects.")
default:
    print("Keep practicing with weekly club challenges.")
}`
        }
      }
    ]
  },
  {
    id: 'note-swiftui-state',
    slug: 'swiftui-state-management-explained',
    title: 'SwiftUI State Management: @State to @Observable',
    topic: 'State Management',
    level: 'Intermediate',
    readTime: '9 min read',
    description: 'A comprehensive guide to managing reactive data flows in modern SwiftUI using @State, @Binding, and iOS 17+ Observation.',
    format: 'Markdown',
    lastUpdated: 'Spring 2026',
    summary: 'Understand how SwiftUI detects state changes and efficiently re-renders only the affected portions of the view hierarchy.',
    sections: [
      {
        id: 'understanding-state',
        title: 'The Reactive UI Paradigm',
        content: `In traditional imperative UIKit programming, you updated UI elements manually whenever data changed (e.g., label.text = "New").

In SwiftUI, the **UI is a pure function of state**:
\`\`\`
View = f(State)
\`\`\`
When state changes, SwiftUI re-evaluates the view's \`body\` property and diffs the changes on the GPU/display server.`,
        codeSnippet: {
          language: 'swift',
          code: `import SwiftUI

struct LikeButton: View {
    @State private var isBookmarked = false
    
    var body: some View {
        Button {
            isBookmarked.toggle()
        } label: {
            Image(systemName: isBookmarked ? "bookmark.fill" : "bookmark")
                .foregroundStyle(isBookmarked ? .orange : .secondary)
                .font(.title2)
        }
    }
}`
        }
      },
      {
        id: 'observable-macro',
        title: 'The Modern @Observable Macro (Swift 5.9+)',
        content: `Prior to iOS 17, SwiftUI relied on the Combine framework and \`ObservableObject\` with \`@Published\`. Modern Swift replaced this with the lightweight **@Observable** macro.

With **@Observable**, property access is tracked at granular field level—views only update when the specific fields they read actually change!`,
        codeSnippet: {
          language: 'swift',
          code: `import SwiftUI
import Observation

@Observable
final class ClubEventManager {
    var upcomingCount: Int = 3
    var registrationOpen: Bool = true
    
    func registerAttendee() {
        upcomingCount += 1
    }
}`
        }
      }
    ]
  },
  {
    id: 'note-networking',
    slug: 'modern-networking-async-await-swift',
    title: 'Modern Networking with URLSession & async/await',
    topic: 'Networking',
    level: 'Intermediate',
    readTime: '8 min read',
    description: 'How to build an elegant, type-safe API client in Swift using async/await and the Codable protocol.',
    format: 'Markdown',
    lastUpdated: 'Spring 2026',
    summary: 'Say goodbye to completion handlers and callback hell. Write synchronous-looking asynchronous network pipelines.',
    sections: [
      {
        id: 'async-urlsession',
        title: 'Fetching Data with async/await',
        content: `Swift's concurrency model turns clunky completion closures into readable, linear code with proper exception propagation via **try await**.`,
        codeSnippet: {
          language: 'swift',
          code: `struct WorkshopItem: Codable, Identifiable {
    let id: String
    let title: String
    let venue: String
}

func loadWorkshops() async throws -> [WorkshopItem] {
    let endpoint = URL(string: "https://api.club.iitj.ac.in/workshops")!
    
    let (data, response) = try await URLSession.shared.data(from: endpoint)
    
    guard let httpResponse = response as? HTTPURLResponse,
          (200...299).contains(httpResponse.statusCode) else {
        throw URLError(.badServerResponse)
    }
    
    let decoder = JSONDecoder()
    decoder.keyDecodingStrategy = .convertFromSnakeCase
    return try decoder.decode([WorkshopItem].self, from: data)
}`
        }
      }
    ]
  },
  {
    id: 'note-app-architecture',
    slug: 'clean-app-architecture-swiftui',
    title: 'Clean Architecture & MVVM in SwiftUI',
    topic: 'App Architecture',
    level: 'Advanced',
    readTime: '10 min read',
    description: 'Organize production iOS apps with distinct presentation, business logic, domain services, and persistence boundaries.',
    format: 'Markdown',
    lastUpdated: 'Spring 2026',
    summary: 'Best practices for organizing scalable iOS codebases in student and commercial environments.',
    sections: [
      {
        id: 'layer-separation',
        title: 'Structuring App Layers',
        content: `A scalable Swift app separates concerns into:

- **Views**: Declarative SwiftUI views that observe state and emit user intents.
- **View Models / Models**: Manage UI state and coordinate between domain repositories and views.
- **Services / Clients**: Interface with the system (Network, Bluetooth, SwiftData, Core ML).`,
        codeSnippet: {
          language: 'swift',
          code: `// Repository Protocol for Dependency Injection & Unit Testing
protocol ResourceRepositoryProtocol: Sendable {
    func fetchSavedResources() async throws -> [ResourceItem]
}

// Concrete Implementation
final class LocalResourceRepository: ResourceRepositoryProtocol {
    func fetchSavedResources() async throws -> [ResourceItem] {
        // Return cached student items
        return []
    }
}`
        }
      }
    ]
  }
]
