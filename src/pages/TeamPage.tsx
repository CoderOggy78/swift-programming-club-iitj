import React from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { LinkedinIcon } from '@/components/SocialIcons'
import { TEAM_DATA } from '@/data/team'
import { CLUB_INFO } from '@/data/navigation'
import { Link } from 'react-router-dom'

export const TeamPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-14">
      {/* Header */}
      <header className="space-y-4 max-w-3xl border-b border-[#D9D9D9] dark:border-[#262626] pb-10">
        <p className="section-eyebrow">Community & Leadership · IIT Jodhpur</p>
        <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-black dark:text-white">
          Meet the Community Leads
        </h1>
        <p className="text-base text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
          Guiding Swift Developer Group at the Indian Institute of Technology Jodhpur—fostering software craft, design discipline, and native Apple platform development across campus.
        </p>
      </header>

      {/* Leadership Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TEAM_DATA.map(member => (
          <div
            key={member.id}
            className="rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] flex flex-col justify-between overflow-hidden hover:border-black dark:hover:border-white transition-colors"
          >
            <div className="p-7 space-y-5">
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-lg overflow-hidden border border-[#D9D9D9] dark:border-[#262626] shrink-0 bg-[#F7F7F7] dark:bg-black">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="eager"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="space-y-1 min-w-0">
                  <span className="font-mono text-xs font-medium text-[#F05138]">
                    {member.role}
                  </span>
                  <h2 className="font-mono text-lg font-semibold text-black dark:text-white truncate">
                    {member.name}
                  </h2>
                  <p className="font-mono text-[11px] text-[#777777] dark:text-[#888888]">
                    {member.department}
                  </p>
                </div>
              </div>

              {member.bio && (
                <p className="text-xs sm:text-sm text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
                  {member.bio}
                </p>
              )}

              <div className="flex flex-wrap gap-1.5 pt-1">
                {member.skills.map(skill => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 text-[11px] font-mono rounded border border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-black text-[#333333] dark:text-[#D4D4D4]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="px-7 py-4 border-t border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-black flex items-center justify-between">
              <a
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-black dark:text-white hover:text-[#F05138] transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </div>
        ))}
      </section>

      {/* Explore Community Sections */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          to="/projects"
          className="p-5 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] hover:border-black dark:hover:border-white transition-colors space-y-1.5"
        >
          <div className="font-mono text-xs font-bold text-black dark:text-white flex items-center justify-between">
            <span>Project Incubator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
          <p className="text-xs text-[#777777]">Explore campus utility and Swift Student Challenge ideas.</p>
        </Link>

        <Link
          to="/events"
          className="p-5 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] hover:border-black dark:hover:border-white transition-colors space-y-1.5"
        >
          <div className="font-mono text-xs font-bold text-black dark:text-white flex items-center justify-between">
            <span>Events & Jams</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
          <p className="text-xs text-[#777777]">Check upcoming workshops and campus sessions.</p>
        </Link>

        <Link
          to="/contact"
          className="p-5 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] hover:border-black dark:hover:border-white transition-colors space-y-1.5"
        >
          <div className="font-mono text-xs font-bold text-black dark:text-white flex items-center justify-between">
            <span>Contact & FAQ</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
          <p className="text-xs text-[#777777]">Questions about joining or hardware requirements.</p>
        </Link>
      </section>

      {/* Core Team / Join CTA */}
      <section className="p-8 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-[#0D0D0D] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="section-eyebrow">Get Involved</p>
          <h2 className="font-mono text-xl font-bold text-black dark:text-white">
            Contribute to Swift Developer Group
          </h2>
          <p className="text-xs sm:text-sm text-[#777777] dark:text-[#888888] leading-relaxed">
            Interested in helping organize technical sessions, mentor peers, or build open-source campus apps? Submit your interest or reach out to our coordinators.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={CLUB_INFO.joinFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-black dark:bg-white text-white dark:text-black font-mono text-xs font-semibold hover:bg-[#222222] dark:hover:bg-[#E5E5E5] transition-colors"
          >
            <span>Join / Apply</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  )
}
