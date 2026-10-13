import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Compass, Shield, Users, Sparkles, Code2, Heart, Lightbulb, BookOpen, Layers } from 'lucide-react'
import { CLUB_INFO } from '@/data/navigation'

export const AboutPage: React.FC = () => {
  const values = [
    {
      title: 'Learn by Doing',
      description: 'We believe reading documentation is only the first step. True understanding comes from building real interfaces, troubleshooting simulator bugs, and shipping code.',
      icon: <Code2 className="w-5 h-5 text-[#F05138]" />,
    },
    {
      title: 'Build Together',
      description: 'Software development is a team sport. We pair-program on campus, conduct friendly peer code reviews, and help each other level up across disciplines.',
      icon: <Users className="w-5 h-5 text-[#FF8A35]" />,
    },
    {
      title: 'Share Knowledge',
      description: 'Every lesson learned or architectural pattern discovered is shared openly. We create open-source notes, give lighting talks, and mentor younger students.',
      icon: <BookOpen className="w-5 h-5 text-[#F05138]" />,
    },
    {
      title: 'Think Creatively',
      description: 'Great apps marry software engineering with thoughtful design. We study Apple Human Interface Guidelines, user ergonomics, accessibility, and typography.',
      icon: <Lightbulb className="w-5 h-5 text-[#FF8A35]" />,
    },
    {
      title: 'Keep Exploring',
      description: 'From Swift on the server and WebAssembly to Core ML on the Neural Engine and VisionOS spatial computing, we stay endlessly curious about what’s next.',
      icon: <Compass className="w-5 h-5 text-[#F05138]" />,
    },
  ]

  const pillars = [
    {
      title: 'Hands-on Workshops',
      detail: 'Regular weekend sessions at IIT Jodhpur where we build functional SwiftUI projects together from scratch.',
    },
    {
      title: 'Swift Student Challenge Mentorship',
      detail: 'Dedicated guidance, design sprints, and code reviews for students preparing submissions for Apple’s prestigious annual WWDC student challenge.',
    },
    {
      title: 'Open Source Campus Utilities',
      detail: 'Collaborative student-led projects engineered to solve actual problems on campus, from bus tracking to mess nutrition planners.',
    },
    {
      title: 'Apple Design & HIG Reading Jams',
      detail: 'Critical discussions breaking down exemplary apps, discussing typography scale, micro-animations, and VoiceOver accessibility standards.',
    },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
      {/* 1. Header Editorial Banner */}
      <div className="text-center sm:text-left space-y-6 border-b border-neutral-200/80 dark:border-neutral-800 pb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-xs font-mono font-semibold text-[#F05138]">
          <span>OUR COMMUNITY & ETHOS</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950 dark:text-white leading-tight">
          A community built around curiosity and code.
        </h1>

        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-3xl">
          Swift Coding Club at the Indian Institute of Technology Jodhpur brings together students interested in programming, application development, creativity, and collaboration.
        </p>
      </div>

      {/* 2. Mission & Vision Dual Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Mission */}
        <div className="p-8 rounded-3xl bg-neutral-50/70 dark:bg-[#121215] border border-neutral-200/80 dark:border-neutral-800 space-y-4">
          <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-[#F05138] flex items-center justify-center font-mono font-bold text-sm">
            01
          </div>
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
            Our Mission
          </h2>
          <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed">
            &ldquo;Make Swift programming approachable through practical learning, collaborative development, and creative exploration.&rdquo;
          </p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed pt-2">
            We strip away intimidation by providing clear paths, real code previews, and supportive peer learning so any student can begin building on day one.
          </p>
        </div>

        {/* Vision */}
        <div className="p-8 rounded-3xl bg-neutral-50/70 dark:bg-[#121215] border border-neutral-200/80 dark:border-neutral-800 space-y-4">
          <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-[#F05138] flex items-center justify-center font-mono font-bold text-sm">
            02
          </div>
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
            Our Vision
          </h2>
          <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed">
            &ldquo;Create an environment where students confidently transform ideas into working applications.&rdquo;
          </p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed pt-2">
            We envision an active hub of student engineers capable of designing world-class software that addresses real societal and campus challenges.
          </p>
        </div>
      </div>

      {/* 3. Who We Are Section */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05138]">
            The People Behind The Club
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white mt-1">
            Who We Are
          </h2>
        </div>

        <div className="prose dark:prose-invert max-w-none text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed space-y-4">
          <p>
            The Swift Coding Club at IIT Jodhpur is a student-initiated and student-governed technical society. Founded by undergraduate and postgraduate students passionate about Apple technologies, software architecture, and user experience design, we operate under the formal guidelines set forth by Apple for student developer clubs.
          </p>
          <p>
            Whether your background is in Computer Science, Electrical Engineering, Mechanical, or the Department of Design, the club provides an open environment to explore modern Swift without academic pressure.
          </p>
        </div>
      </section>

      {/* 4. What We Do */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05138]">
            Activities & Initiatives
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white mt-1">
            What We Do
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] space-y-2"
            >
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Community Values */}
      <section className="space-y-8">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05138]">
            Guiding Principles
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white mt-1">
            Community Values
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            The core convictions that shape every workshop, review, and interaction.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((val, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-800/80 flex items-center justify-center">
                {val.icon}
              </div>
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                {val.title}
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Why Join & Next Steps */}
      <section className="p-8 sm:p-12 rounded-3xl bg-neutral-100/70 dark:bg-[#151518] border border-neutral-200 dark:border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
            Ready to explore Swift with us?
          </h3>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-lg">
            No membership fee or prior Mac ownership required. Explore our curated tracks or come by our next workshop.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/learn"
            className="px-5 py-2.5 rounded-full bg-[#F05138] hover:bg-[#d9422b] text-white text-xs font-semibold shadow-sm transition-all"
          >
            Start Learning
          </Link>
          <Link
            to="/events"
            className="px-5 py-2.5 rounded-full bg-white dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 text-xs font-medium hover:bg-neutral-50 transition-all"
          >
            Upcoming Events
          </Link>
        </div>
      </section>
    </div>
  )
}
