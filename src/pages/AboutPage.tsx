import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Compass, Users, Code2, Lightbulb, BookOpen } from 'lucide-react'
import { TEAM_DATA } from '@/data/team'

export const AboutPage: React.FC = () => {
  const values = [
    {
      index: '01',
      title: 'Learn by Doing',
      description:
        'Reading documentation is only the first step. True understanding comes from building real interfaces, debugging in Xcode, and shipping working software.',
      icon: <Code2 className="w-4 h-4" />,
    },
    {
      index: '02',
      title: 'Build Together',
      description:
        'Software engineering is collaborative. We pair-program on campus, conduct peer code reviews, and support learners across engineering and design disciplines.',
      icon: <Users className="w-4 h-4" />,
    },
    {
      index: '03',
      title: 'Share Knowledge',
      description:
        'Every architectural pattern and lesson learned is documented openly through study notes, technical talks, and peer mentorship.',
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      index: '04',
      title: 'Think Creatively',
      description:
        'Thoughtful applications combine solid engineering with interface clarity. We study Apple Human Interface Guidelines, typography, and accessibility.',
      icon: <Lightbulb className="w-4 h-4" />,
    },
    {
      index: '05',
      title: 'Keep Exploring',
      description:
        'From SwiftUI and SwiftData to Core ML and server-side Swift, we stay curious about modern software tooling and Apple’s ecosystem.',
      icon: <Compass className="w-4 h-4" />,
    },
  ]

  const pillars = [
    {
      title: 'Hands-on Workshops',
      detail:
        'Campus sessions at IIT Jodhpur where students build functional Swift and SwiftUI projects together from first principles.',
    },
    {
      title: 'Swift Student Challenge Mentorship',
      detail:
        'Design critiques, ideation sessions, and peer code reviews for students preparing submissions for Apple’s annual Swift Student Challenge.',
    },
    {
      title: 'Open-Source Campus Utilities',
      detail:
        'Collaborative student-led projects engineered to solve practical campus problems, from navigation to transit tracking.',
    },
    {
      title: 'Design & HIG Discussions',
      detail:
        'Technical breakdowns of native applications, focusing on typography scale, layout discipline, and VoiceOver accessibility.',
    },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-20">
      {/* Header */}
      <header className="space-y-5 border-b border-[#D9D9D9] dark:border-[#262626] pb-12">
        <p className="section-eyebrow">About · IIT Jodhpur</p>
        <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-black dark:text-white leading-tight">
          About Swift Developer Group
        </h1>
        <p className="text-base sm:text-lg text-[#333333] dark:text-[#D4D4D4] leading-relaxed max-w-3xl">
          Swift Developer Group at the Indian Institute of Technology Jodhpur (SDG IITJ) is a student-driven developer community focused on Apple’s Swift programming language, native application development, and real-world software engineering.
        </p>
      </header>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-8 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-[#0D0D0D] space-y-4">
          <span className="font-mono text-xs font-medium text-[#F05138]">01 · Mission</span>
          <h2 className="font-mono text-xl font-semibold text-black dark:text-white">Our Purpose</h2>
          <p className="text-sm text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
            Make Swift programming and native application development approachable through practical learning, structured resources, and collaborative engineering.
          </p>
          <p className="text-xs text-[#777777] dark:text-[#888888] leading-relaxed">
            We lower the barrier to entry by providing clear learning pathways, verified documentation, and supportive peer mentorship from day one.
          </p>
        </div>

        <div className="p-8 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-[#0D0D0D] space-y-4">
          <span className="font-mono text-xs font-medium text-[#F05138]">02 · Vision</span>
          <h2 className="font-mono text-xl font-semibold text-black dark:text-white">Our Approach</h2>
          <p className="text-sm text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
            Create an environment at IIT Jodhpur where students confidently turn ideas into well-crafted, working software.
          </p>
          <p className="text-xs text-[#777777] dark:text-[#888888] leading-relaxed">
            We encourage disciplined engineering, thoughtful interface design, and open-source collaboration across academic backgrounds.
          </p>
        </div>
      </section>

      {/* Identity & Connection with IIT Jodhpur */}
      <section className="space-y-5">
        <p className="section-eyebrow">03 / Identity & Institution</p>
        <h2 className="font-mono text-2xl sm:text-3xl font-bold text-black dark:text-white">
          A student-governed technical community at IIT Jodhpur.
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-[#333333] dark:text-[#D4D4D4] leading-relaxed max-w-3xl">
          <p>
            Swift Developer Group is initiated and run by students at the Indian Institute of Technology Jodhpur. Whether your background is in Computer Science, Electrical Engineering, Mechanical Engineering, or Design, the group provides an open environment to explore Swift and modern application architecture without academic pressure.
          </p>
          <p>
            We operate independently as a university developer community and do not claim official sponsorship or endorsement from Apple Inc. Our curriculum and sessions reference publicly available Swift.org and Apple Developer documentation.
          </p>
        </div>
      </section>

      {/* What We Do */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="section-eyebrow">04 / Technical Interests</p>
          <h2 className="font-mono text-2xl sm:text-3xl font-bold text-black dark:text-white">
            Activities & Initiatives
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className="p-6 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] space-y-2"
            >
              <h3 className="font-mono text-base font-bold text-black dark:text-white">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#777777] dark:text-[#888888] leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Philosophy */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="section-eyebrow">05 / Learning Philosophy</p>
          <h2 className="font-mono text-2xl sm:text-3xl font-bold text-black dark:text-white">
            Core Principles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {values.map(v => (
            <div
              key={v.index}
              className="p-5 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] flex items-start gap-4"
            >
              <div className="p-2 rounded-md border border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-black text-black dark:text-white shrink-0">
                {v.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-mono text-sm font-bold text-black dark:text-white">
                  {v.index} — {v.title}
                </h3>
                <p className="text-xs text-[#777777] dark:text-[#888888] leading-relaxed">
                  {v.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Community Leadership */}
      <section className="space-y-6 pt-4 border-t border-[#D9D9D9] dark:border-[#262626]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="section-eyebrow">06 / Leadership</p>
            <h2 className="font-mono text-2xl font-bold text-black dark:text-white">
              Community Coordinators
            </h2>
          </div>
          <Link
            to="/team"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-black dark:text-white hover:text-[#F05138] transition-colors"
          >
            <span>View full community page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {TEAM_DATA.map(member => (
            <div
              key={member.id}
              className="p-5 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] flex items-center gap-4"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-14 h-14 rounded-md object-cover border border-[#D9D9D9] dark:border-[#262626] shrink-0"
              />
              <div className="min-w-0">
                <div className="font-mono text-[11px] text-[#F05138] font-semibold uppercase">
                  {member.role}
                </div>
                <div className="font-mono text-sm font-bold text-black dark:text-white truncate">
                  {member.name}
                </div>
                <div className="text-xs text-[#777777] truncate">{member.department}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
