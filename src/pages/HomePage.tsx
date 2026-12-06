import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Compass,
  Users,
  Calendar,
  MapPin,
  Terminal,
} from 'lucide-react'
import { CodePreview } from '@/components/CodePreview'
import { LEARNING_TRACKS } from '@/data/tracks'
import { EVENTS_DATA } from '@/data/events'
import { RESOURCES_DATA } from '@/data/resources'
import { CLUB_INFO } from '@/data/navigation'

export const HomePage: React.FC = () => {
  const upcomingEvents = EVENTS_DATA.filter(e => e.status === 'upcoming').slice(0, 3)
  const featuredResources = RESOURCES_DATA.filter(r => r.featured).slice(0, 6)

  const pillars = [
    {
      index: '01',
      title: 'Learn',
      description: 'Structured learning resources, workshops, and technical sessions',
      icon: <BookOpen className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      index: '02',
      title: 'Build',
      description: 'Hands-on application development and real-world projects',
      icon: <Code2 className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      index: '03',
      title: 'Explore',
      description: 'Discover Swift, SwiftUI, application architecture, and modern tools',
      icon: <Compass className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      index: '04',
      title: 'Connect',
      description: 'Meet developers, exchange ideas, and collaborate on projects',
      icon: <Users className="w-4 h-4" strokeWidth={1.5} />,
    },
  ]

  const swiftTopics = [
    { label: '01', title: 'Swift Fundamentals', detail: 'Syntax, type safety, and modern language design' },
    { label: '02', title: 'Variables & Data Types', detail: 'Constants, mutability, collections, and optionals' },
    { label: '03', title: 'Control Flow', detail: 'Conditionals, guard statements, loops, and pattern matching' },
    { label: '04', title: 'Functions', detail: 'Parameters, closures, higher-order functions, and generics' },
    { label: '05', title: 'Object-Oriented Programming', detail: 'Classes, structs, protocols, and value semantics' },
    { label: '06', title: 'SwiftUI', detail: 'Declarative views, state management, and adaptive layouts' },
    { label: '07', title: 'Application Development', detail: 'Navigation, persistence with SwiftData, and HIG' },
    { label: '08', title: 'Projects & Exercises', detail: 'Practical campus utilities and open-source builds' },
  ]

  const communityHighlights = [
    'Explore the Swift programming language from first principles.',
    'Learn native application development for iOS, iPadOS, and macOS.',
    'Build practical projects solving real campus and engineering problems.',
    'Collaborate with fellow developers through peer reviews and sprints.',
    'Explore Apple’s development ecosystem, frameworks, and design guidelines.',
    'Participate in technical sessions, study jams, and community activities.',
  ]

  return (
    <div className="divide-y divide-[#D9D9D9] dark:divide-[#262626]">
      {/* SECTION 1 — HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#777777] dark:text-[#888888]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F05138]" />
              <span>Student developer community · IIT Jodhpur</span>
            </div>

            <h1 className="font-mono text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-black dark:text-white leading-[1.08]">
              Build with Swift
              <br />
              <span className="text-[#333333] dark:text-[#A3A3A3]">
                Create what’s next
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#333333] dark:text-[#D4D4D4] max-w-xl leading-relaxed">
              {CLUB_INFO.heroSubheadline}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                to="/team"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-black dark:bg-white text-white dark:text-black font-mono text-xs font-semibold hover:bg-[#222222] dark:hover:bg-[#E5E5E5] transition-colors cursor-pointer"
              >
                <span>Explore the Community</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                to="/learn"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-black text-black dark:text-white font-mono text-xs font-semibold hover:border-black dark:hover:border-white transition-colors cursor-pointer"
              >
                <span>Start Learning Swift</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </Link>
            </div>

            <div className="pt-4 border-t border-[#D9D9D9] dark:border-[#262626] flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-[#777777] dark:text-[#888888]">
              <span>SDG IITJ</span>
              <span>·</span>
              <span>{CLUB_INFO.tagline}</span>
              <span>·</span>
              <span>Open Student Community</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <CodePreview />
          </div>
        </div>
      </section>

      {/* SECTION 2 — INTRODUCTION */}
      <section className="bg-[#F7F7F7] dark:bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="section-eyebrow">01 · Introduction</p>
              <h2 className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-black dark:text-white leading-snug">
                More than just learning to code
              </h2>
              <p className="text-sm sm:text-base text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
                Swift Developer Group at IIT Jodhpur is a student-driven technical community dedicated to software craft, native application engineering, and collaborative problem solving.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-black dark:text-white hover:text-[#F05138] transition-colors"
                >
                  <span>Read about our mission</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#D9D9D9] dark:bg-[#262626] border border-[#D9D9D9] dark:border-[#262626] rounded-lg overflow-hidden">
              {communityHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-black p-5 flex items-start gap-3"
                >
                  <span className="font-mono text-[11px] text-[#F05138] font-semibold mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — WHAT WE DO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="space-y-2 mb-10">
          <p className="section-eyebrow">02 · What we do</p>
          <h2 className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-black dark:text-white">
            Four pillars of the community
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map(pillar => (
            <div
              key={pillar.index}
              className="p-6 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] flex flex-col justify-between space-y-6 hover:border-black dark:hover:border-white transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#777777] dark:text-[#888888]">
                  {pillar.index}
                </span>
                <span className="p-2 rounded-md border border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-black text-black dark:text-white">
                  {pillar.icon}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-mono text-lg font-bold text-black dark:text-white">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#777777] dark:text-[#888888] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4 — LEARN SWIFT */}
      <section className="bg-[#F7F7F7] dark:bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="section-eyebrow">03 · Learn Swift</p>
              <h2 className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-black dark:text-white">
                Your journey into Swift starts here
              </h2>
              <p className="text-sm text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
                Navigate core language concepts, SwiftUI architecture, and practical application engineering through {LEARNING_TRACKS.length} structured learning tracks and technical study notes.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/notes"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-black font-mono text-xs font-semibold text-black dark:text-white hover:border-black dark:hover:border-white transition-colors"
              >
                <span>Study Notes</span>
              </Link>
              <Link
                to="/learn"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-black dark:bg-white font-mono text-xs font-semibold text-white dark:text-black hover:bg-[#222222] dark:hover:bg-[#E5E5E5] transition-colors"
              >
                <span>Open Curriculum</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {swiftTopics.map(topic => (
              <Link
                key={topic.label}
                to="/learn"
                className="group p-5 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-black hover:border-black dark:hover:border-white transition-colors space-y-2"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#777777] dark:text-[#888888]">
                  <span>{topic.label}</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:text-[#F05138] transition-opacity" />
                </div>
                <h3 className="font-mono text-sm font-bold text-black dark:text-white">
                  {topic.title}
                </h3>
                <p className="text-xs text-[#777777] dark:text-[#888888] leading-relaxed">
                  {topic.detail}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — RESOURCES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="section-eyebrow">04 · Resources</p>
            <h2 className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-black dark:text-white">
              Verified documentation & tools
            </h2>
            <p className="text-sm text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
              Direct links to official Swift.org references, Apple Developer documentation, SwiftUI tutorials, and developer tools.
            </p>
          </div>

          <Link
            to="/resources"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-black dark:text-white hover:text-[#F05138] transition-colors shrink-0"
          >
            <span>Browse all {RESOURCES_DATA.length} resources</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredResources.map(res => (
            <a
              key={res.id}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] hover:border-black dark:hover:border-white transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#777777] dark:text-[#888888]">
                  <span className="uppercase tracking-wider">{res.category}</span>
                  <span>{res.source}</span>
                </div>
                <h3 className="font-mono text-sm font-bold text-black dark:text-white group-hover:text-[#F05138] transition-colors">
                  {res.title}
                </h3>
                <p className="text-xs text-[#777777] dark:text-[#888888] leading-relaxed line-clamp-2">
                  {res.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#D9D9D9] dark:border-[#262626] flex items-center justify-between font-mono text-[11px] text-[#333333] dark:text-[#D4D4D4]">
                <span>{res.type}</span>
                <span className="inline-flex items-center gap-1">
                  Open <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* SECTION 6 — COMMUNITY / EVENTS */}
      <section className="bg-[#F7F7F7] dark:bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="section-eyebrow">05 · Events & community</p>
              <h2 className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-black dark:text-white">
                Campus sessions & gatherings
              </h2>
            </div>

            <Link
              to="/events"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-black dark:text-white hover:text-[#F05138] transition-colors shrink-0"
            >
              <span>View events schedule</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map(evt => (
                <div
                  key={evt.id}
                  className="p-6 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-black flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[#F05138] font-semibold uppercase">{evt.category}</span>
                      <span className="text-[#777777]">{evt.date}</span>
                    </div>
                    <h3 className="font-mono text-base font-bold text-black dark:text-white">
                      {evt.title}
                    </h3>
                    <p className="text-xs text-[#777777] dark:text-[#888888] leading-relaxed">
                      {evt.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#D9D9D9] dark:border-[#262626] flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#777777] font-mono text-[11px]">
                      <MapPin className="w-3.5 h-3.5" />
                      {evt.venue}
                    </span>
                    {evt.registrationUrl && evt.registrationOpen && (
                      <a
                        href={evt.registrationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs font-semibold text-black dark:text-white hover:text-[#F05138]"
                      >
                        Register →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-10 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-black flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#777777]">
                  <Calendar className="w-3.5 h-3.5 text-[#F05138]" />
                  <span>No confirmed upcoming sessions scheduled yet</span>
                </div>
                <h3 className="font-mono text-lg font-bold text-black dark:text-white">
                  Collaborate on upcoming workshops and study jams.
                </h3>
                <p className="text-xs sm:text-sm text-[#777777] dark:text-[#888888] leading-relaxed">
                  Follow our LinkedIn page or submit your interest to be notified when the next IIT Jodhpur Swift workshop, WWDC session, or project sprint is announced.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#D9D9D9] dark:border-[#262626] font-mono text-xs font-semibold text-black dark:text-white hover:border-black dark:hover:border-white transition-colors"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Project Ideas</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-black dark:bg-white font-mono text-xs font-semibold text-white dark:text-black hover:bg-[#222222] dark:hover:bg-[#E5E5E5] transition-colors"
                >
                  <span>Get Notified</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 7 — JOIN THE COMMUNITY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="max-w-3xl space-y-6">
          <p className="section-eyebrow">06 · Join us</p>
          <h2 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-black dark:text-white leading-tight">
            Build something worth sharing
          </h2>
          <p className="text-base sm:text-lg text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
            Join fellow developers at IIT Jodhpur and explore what you can create with Swift.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-black dark:bg-white text-white dark:text-black font-mono text-xs font-semibold hover:bg-[#222222] dark:hover:bg-[#E5E5E5] transition-colors"
            >
              <span>Become Part of the Community</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={CLUB_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-[#D9D9D9] dark:border-[#262626] text-black dark:text-white font-mono text-xs font-semibold hover:border-black dark:hover:border-white transition-colors"
            >
              <span>Follow on LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
