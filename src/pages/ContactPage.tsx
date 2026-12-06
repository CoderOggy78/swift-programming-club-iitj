import React, { useState } from 'react'
import { MapPin, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react'
import { LinkedinIcon } from '@/components/SocialIcons'
import { CLUB_INFO } from '@/data/navigation'
import { TEAM_DATA } from '@/data/team'
import { FAQ_DATA } from '@/data/faq'

export const ContactPage: React.FC = () => {
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
      {/* Header */}
      <header className="space-y-4 max-w-3xl border-b border-[#D9D9D9] dark:border-[#262626] pb-10">
        <p className="section-eyebrow">Connect & Join · IIT Jodhpur</p>
        <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-black dark:text-white">
          Join Swift Developer Group
        </h1>
        <p className="text-base text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
          Connect with us on LinkedIn, submit your interest to join upcoming sessions, or reach out directly to our coordinators at IIT Jodhpur.
        </p>
      </header>

      {/* Primary Join & LinkedIn Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-7 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <span className="font-mono text-xs font-medium text-[#F05138]">
              Membership & core team
            </span>
            <h2 className="font-mono text-xl font-semibold text-black dark:text-white">
              Community Interest Form
            </h2>
            <p className="text-xs sm:text-sm text-[#777777] dark:text-[#888888] leading-relaxed">
              Open to all IIT Jodhpur students across disciplines. Register your interest to join workshops, project sprints, or apply for the core team.
            </p>
          </div>
          <div>
            <a
              href={CLUB_INFO.joinFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-black dark:bg-white text-white dark:text-black font-mono text-xs font-semibold hover:bg-[#222222] dark:hover:bg-[#E5E5E5] transition-colors"
            >
              <span>Open Registration Form</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="p-7 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-[#0D0D0D] flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#777777]">
              <LinkedinIcon className="w-3.5 h-3.5 text-black dark:text-white" />
              <span>Official LinkedIn page</span>
            </div>
            <h2 className="font-mono text-xl font-semibold text-black dark:text-white">
              Swift Developer Group — IIT Jodhpur
            </h2>
            <p className="text-xs sm:text-sm text-[#777777] dark:text-[#888888] leading-relaxed">
              Follow our official organization page for announcements on iOS workshops, technical talks, and Swift Student Challenge sessions.
            </p>
          </div>
          <div>
            <a
              href={CLUB_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-black text-black dark:text-white font-mono text-xs font-semibold hover:border-black dark:hover:border-white transition-colors"
            >
              <span>Follow on LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Connect with Coordinators */}
      <section className="space-y-5">
        <div className="space-y-1">
          <p className="section-eyebrow">Coordinators</p>
          <h2 className="font-mono text-2xl font-bold text-black dark:text-white">
            Reach Out Directly
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {TEAM_DATA.map(member => (
            <div
              key={member.id}
              className="p-5 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-12 h-12 rounded-md object-cover border border-[#D9D9D9] dark:border-[#262626] shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-mono text-sm font-bold text-black dark:text-white truncate">
                    {member.name}
                  </div>
                  <div className="font-mono text-[11px] text-[#777777] truncate">
                    {member.role} · IIT Jodhpur
                  </div>
                </div>
              </div>

              <a
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Connect with ${member.name} on LinkedIn`}
                className="p-2.5 rounded-md border border-[#D9D9D9] dark:border-[#262626] text-black dark:text-white hover:border-black dark:hover:border-white transition-colors shrink-0"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-2 pt-2 text-xs text-[#777777] font-mono">
          <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#F05138]" />
          <span>{CLUB_INFO.campus}</span>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-5 pt-6 border-t border-[#D9D9D9] dark:border-[#262626]">
        <div className="space-y-1">
          <p className="section-eyebrow">Frequently Asked Questions</p>
          <h2 className="font-mono text-2xl font-bold text-black dark:text-white">
            Common Questions
          </h2>
        </div>

        <div className="divide-y divide-[#D9D9D9] dark:divide-[#262626] border border-[#D9D9D9] dark:border-[#262626] rounded-lg overflow-hidden">
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = expandedFaqIndex === idx
            return (
              <div key={idx} className="bg-white dark:bg-[#0D0D0D]">
                <button
                  type="button"
                  onClick={() => setExpandedFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F7F7F7] dark:hover:bg-[#111111] transition-colors cursor-pointer"
                >
                  <span className="font-mono text-xs sm:text-sm font-semibold text-black dark:text-white">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#777777] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#777777] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
