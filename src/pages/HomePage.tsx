import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Sparkles, BookOpen, Layers, Smartphone, Palette, Code2, Calendar, MapPin, CheckCircle2, Terminal } from 'lucide-react'
import { CodePreview } from '@/components/CodePreview'
import { LEARNING_TRACKS } from '@/data/tracks'
import { EVENTS_DATA } from '@/data/events'
import { RESOURCES_DATA } from '@/data/resources'
import { PROJECT_IDEAS } from '@/data/projects'
import { CLUB_INFO } from '@/data/navigation'

export const HomePage: React.FC = () => {
  const featuredTracks = LEARNING_TRACKS.filter(t => t.featuredOnHome).slice(0, 4)
  const upcomingEvents = EVENTS_DATA.filter(e => e.status === 'upcoming').slice(0, 2)
  const featuredResources = RESOURCES_DATA.filter(r => r.featured).slice(0, 3)
  const featuredIdeas = PROJECT_IDEAS.slice(0, 3)

  const journeySteps = [
    {
      step: '01',
      title: 'Discover Swift',
      description: 'Explore the modern syntax, safe type system, and developer tooling on macOS, Linux, or iPad.',
    },
    {
      step: '02',
      title: 'Learn the fundamentals',
      description: 'Master control flow, functions, collections, optionals, and value semantics with hands-on exercises.',
    },
    {
      step: '03',
      title: 'Build with SwiftUI',
      description: 'Create adaptive, declarative mobile views with spring animations and reactive state management.',
    },
    {
      step: '04',
      title: 'Create your own project',
      description: 'Team up with fellow IIT Jodhpur students to engineer a functional iOS, iPadOS, or macOS app.',
    },
    {
      step: '05',
      title: 'Share your work',
      description: 'Publish your open-source repository or prepare your submission for the Apple Swift Student Challenge.',
    },
  ]

  const getTrackIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-[#F05138]" />
      case 'Layers':
        return <Layers className="w-5 h-5 text-[#FF8A35]" />
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-[#F05138]" />
      case 'Palette':
        return <Palette className="w-5 h-5 text-[#FF8A35]" />
      default:
        return <Code2 className="w-5 h-5 text-[#F05138]" />
    }
  }

  return (
    <div className="space-y-24 sm:space-y-32 pb-24 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 sm:pt-20 lg:pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-to-tr from-[#F05138]/15 to-[#FF8A35]/15 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline and Pitch */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Small Label Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-orange-500/25 bg-orange-500/5 dark:bg-orange-500/10 text-xs font-mono font-semibold text-[#F05138]">
              <span className="w-2 h-2 rounded-full bg-[#F05138] animate-pulse" />
              <span>SWIFT CODING CLUB · IIT JODHPUR</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-950 dark:text-white leading-[1.1]">
              Learn Swift. <br />
              <span className="bg-gradient-to-r from-[#F05138] via-[#FF6D2C] to-[#FF8A35] bg-clip-text text-transparent">
                Build what’s next.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              A community of curious builders exploring Swift, designing apps, and creating meaningful experiences together.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                to="/learn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F05138] hover:bg-[#d9422b] text-white text-sm font-semibold shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 active:scale-95 transition-all duration-150 cursor-pointer"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 text-sm font-medium border border-neutral-200/80 dark:border-neutral-700/80 transition-all duration-150 cursor-pointer"
              >
                <span>Explore Our Community</span>
                <ArrowUpRight className="w-4 h-4 opacity-70" />
              </Link>
            </div>

            {/* Campus Micro Badges */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-neutral-500 dark:text-neutral-400 font-mono">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>100% Free & Open</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Official Apple Club Guidelines</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>IIT Jodhpur Student Chapter</span>
              </div>
            </div>
          </div>

          {/* Right Column: Polished Visual Composition */}
          <div className="lg:col-span-6 w-full flex justify-center lg:justify-end">
            <CodePreview />
          </div>
        </div>
      </section>

      {/* 2. FEATURED LEARNING TRACKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05138]">
              Curated Curriculum
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white mt-1">
              Everything you need to start building.
            </h2>
          </div>
          <Link
            to="/learn"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F05138] hover:text-[#d9422b] transition-colors"
          >
            <span>View all 6 learning tracks</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTracks.map(track => (
            <div
              key={track.id}
              className="group relative flex flex-col justify-between p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] hover:border-orange-500/40 dark:hover:border-orange-500/40 shadow-xs hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-200"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 dark:bg-orange-500/15 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  {getTrackIcon(track.iconName)}
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">
                    {track.level}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500">
                    {track.estimatedHours}
                  </span>
                </div>

                <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-[#F05138] transition-colors">
                  {track.title}
                </h3>

                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-6">
                  {track.shortDescription}
                </p>
              </div>

              <Link
                to={`/learn#${track.id}`}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold rounded-xl bg-neutral-100 hover:bg-orange-500/10 text-neutral-800 dark:text-neutral-200 hover:text-[#F05138] dark:bg-neutral-800/80 dark:hover:bg-orange-500/20 transition-all duration-150 cursor-pointer"
              >
                <span>Explore Track</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 3. LEARNING JOURNEY TIMELINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#111114]/90 p-8 sm:p-12 lg:p-16">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05138]">
              Step-By-Step Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white mt-1">
              From your first line of code to your first app.
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
              Our structured path takes you from complete newcomer to confident developer with real projects.
            </p>
          </div>

          {/* Desktop Horizontal Journey / Mobile Vertical Layout */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {journeySteps.map((step, idx) => (
              <div
                key={step.step}
                className="relative flex flex-col p-5 rounded-2xl bg-white dark:bg-[#17171a] border border-neutral-200/80 dark:border-neutral-800 shadow-xs hover:border-orange-500/30 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-extrabold font-mono text-[#F05138]">
                    {step.step}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-[#F05138]/40" />
                </div>
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. UPCOMING EVENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05138]">
              Campus Gatherings
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white mt-1">
              Upcoming Workshops & Jams
            </h2>
          </div>
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F05138] hover:text-[#d9422b] transition-colors"
          >
            <span>All club events</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {upcomingEvents.length === 0 ? (
          <div className="p-10 text-center rounded-3xl border border-dashed border-neutral-300 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 flex flex-col items-center justify-center space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-[#F05138] flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">
              New sessions are on the way. Stay tuned.
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-md">
              We announce hands-on weekend workshops, WWDC watch parties, and Swift coding jams on campus. Check back soon or explore our study notes.
            </p>
            <Link
              to="/notes"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F05138] hover:underline pt-2"
            >
              <span>Explore Study Notes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingEvents.map(event => (
              <div
                key={event.id}
                className="p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] flex flex-col justify-between hover:border-orange-500/30 transition-all shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono font-semibold text-[#F05138] bg-orange-500/10 px-2.5 py-0.5 rounded-full">
                      {event.category}
                    </span>
                    <span className="text-xs text-neutral-400 dark:text-neutral-500 font-mono">
                      {event.date}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
                    {event.title}
                  </h3>

                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-4">
                    {event.description}
                  </p>

                  <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 mb-6">
                    <MapPin className="w-3.5 h-3.5 text-[#F05138] shrink-0" />
                    <span>{event.venue}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-neutral-100 dark:border-neutral-800">
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-medium">
                    {event.capacity || 'Open for IITJ Students'}
                  </span>
                  <Link
                    to="/events"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F05138] hover:underline"
                  >
                    <span>Session Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 5. FEATURED RESOURCES & DOCUMENTATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05138]">
              Official Documentation
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white mt-1">
              Essential Swift & Apple Guides
            </h2>
          </div>
          <Link
            to="/resources"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F05138] hover:text-[#d9422b] transition-colors"
          >
            <span>Search all resources</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredResources.map(resource => (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] flex flex-col justify-between hover:border-orange-500/40 hover:shadow-lg transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3 text-xs">
                  <span className="font-mono text-neutral-400 dark:text-neutral-500">
                    {resource.source}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-[10px] font-mono uppercase">
                    {resource.type}
                  </span>
                </div>

                <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-[#F05138] transition-colors flex items-center justify-between">
                  <span>{resource.title}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#F05138]" />
                </h3>

                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-6">
                  {resource.description}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-medium text-[#F05138]">
                <span>Open Official Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 6. PROJECT IDEAS INCUBATOR PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05138]">
              Project Incubator
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white mt-1">
              Project Ideas for Builders
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F05138] hover:text-[#d9422b] transition-colors"
          >
            <span>Explore all ideas</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredIdeas.map(idea => (
            <div
              key={idea.id}
              className="p-6 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] flex flex-col justify-between hover:border-orange-500/30 transition-all shadow-xs group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-500/10 text-[#F05138] font-bold">
                    {idea.difficulty}
                  </span>
                  <span className="text-xs text-neutral-400 dark:text-neutral-500 font-mono">
                    {idea.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-1 group-hover:text-[#F05138] transition-colors">
                  {idea.name}
                </h3>
                <p className="text-xs font-medium text-neutral-600 dark:text-neutral-300 mb-3">
                  {idea.tagline}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-6">
                  {idea.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {idea.technologies.slice(0, 4).map(tech => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-neutral-100 dark:border-neutral-800 text-xs">
                <Link
                  to="/projects"
                  className="text-neutral-500 hover:text-neutral-900 dark:hover:text-white font-medium"
                >
                  View Blueprint
                </Link>
                <a
                  href="https://forms.gle/5hM3TFF3Xtuqyz8n8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#F05138] hover:text-[#d9422b]"
                >
                  <span>Build This</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. COMMUNITY PHILOSOPHY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-gradient-to-br from-neutral-50 to-orange-50/30 dark:from-[#111113] dark:to-orange-950/10 p-8 sm:p-12 lg:p-16">
          <div className="max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05138]">
              About the Movement
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white mt-1 mb-6">
              A collaborative space for makers at IIT Jodhpur.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">
              We believe great software is born at the intersection of technology and liberal arts. Whether you are building an indie iOS app, fine-tuning an on-device machine learning model, or preparing for the Apple Swift Student Challenge, you will find peers, code reviews, and mentorship here.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-neutral-900 dark:text-white">
                  Zero Entry Barrier
                </h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Open to all engineering and design students, from complete beginners to experienced app architects.
                </p>
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-neutral-900 dark:text-white">
                  Hands-on Sessions
                </h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Weekly interactive coding workshops and collaborative hack sessions on campus.
                </p>
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-neutral-900 dark:text-white">
                  Open Knowledge
                </h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  All original notes, code examples, and project repositories are free and open source.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="py-16 sm:py-20 rounded-3xl bg-neutral-950 dark:bg-[#141417] text-white p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          {/* Subtle Accent Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F05138]/20 via-[#FF8A35]/15 to-transparent pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#FF8A35]">
              Get Started Today
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Your first app starts here.
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              Explore our curated library of official documentation, study notes, and hands-on beginner tracks.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/resources"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#F05138] hover:bg-[#d9422b] text-white text-sm font-semibold shadow-lg shadow-orange-500/25 active:scale-95 transition-all duration-150 cursor-pointer"
              >
                <span>Explore Swift Resources →</span>
              </Link>
              <Link
                to="/learn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium border border-white/15 transition-all duration-150 cursor-pointer"
              >
                <span>Browse Learning Tracks</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
