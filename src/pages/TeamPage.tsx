import React from 'react'
import { Users, ExternalLink, ArrowRight, ArrowUpRight, Sparkles, Code2, Palette, Megaphone } from 'lucide-react'
import { LinkedinIcon } from '@/components/SocialIcons'
import { TEAM_DATA } from '@/data/team'
import { Link } from 'react-router-dom'

const RECRUITMENT_FORM_URL = 'https://forms.gle/5hM3TFF3Xtuqyz8n8'

export const TeamPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-xs font-mono font-semibold text-[#F05138]">
          <Users className="w-3.5 h-3.5" />
          <span>CLUB LEADERSHIP · IIT JODHPUR</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
          Meet the Leads
        </h1>

        <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          Guiding the Swift Coding Club chapter at the Indian Institute of Technology Jodhpur—fostering software craft, design principles, and native iOS development across campus.
        </p>
      </div>

      {/* 2. Concise Two-Leader Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {TEAM_DATA.map(member => (
          <div
            key={member.id}
            className="group rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] overflow-hidden flex flex-col justify-between hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-200"
          >
            <div className="p-8 space-y-6">
              {/* Photo & Identity Header */}
              <div className="flex items-center gap-5">
                {/* Real Profile Photo */}
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-orange-500/20 shadow-md shrink-0 bg-neutral-100 dark:bg-neutral-800">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="eager"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full bg-orange-500/10 text-[#F05138]">
                    {member.role}
                  </span>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white group-hover:text-[#F05138] transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                    {member.department}
                  </p>
                </div>
              </div>

              {/* Bio */}
              {member.bio && (
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {member.bio}
                </p>
              )}

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {member.skills.map(skill => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-neutral-100 dark:bg-neutral-800/80 text-neutral-700 dark:text-neutral-300 font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Social Links Bar (LinkedIn) */}
            <div className="p-6 border-t border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#151518] flex items-center justify-between text-xs">
              <span className="text-[11px] font-mono text-neutral-400">
                Connect Directly
              </span>
              <a
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} LinkedIn`}
                className="inline-flex items-center gap-1.5 font-medium px-4 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-[#0077B5] dark:hover:bg-[#0077B5] text-neutral-700 dark:text-neutral-300 hover:text-white dark:hover:text-white transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Dedicated Core Team Recruitment Section */}
      <div className="relative overflow-hidden rounded-3xl border border-orange-500/30 dark:border-orange-500/30 bg-gradient-to-br from-orange-50/60 via-white to-neutral-50/60 dark:from-orange-950/20 dark:via-[#121215] dark:to-[#17171d] p-8 sm:p-12 shadow-lg shadow-orange-500/5">
        {/* Glow decoration */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-[#F05138]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative space-y-6 max-w-3xl">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 dark:bg-orange-500/20 border border-orange-500/20 text-xs font-mono font-semibold text-[#F05138]">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>CORE TEAM RECRUITMENT IS ON</span>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
              We are looking for Core Team Members
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Passionate about Swift, Apple platforms, app design, or community initiatives? We are expanding the core team at IIT Jodhpur across technical development, design, events, and outreach. Shape hands-on bootcamps, mentor fellow students, and lead campus projects.
            </p>
          </div>

          {/* Core Roles Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-neutral-900/60 border border-neutral-200/60 dark:border-neutral-800/80 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-orange-500/10 text-[#F05138]">
                <Code2 className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-bold text-neutral-900 dark:text-white">App & Tech Leads</h4>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400">SwiftUI, Swift 6, iOS dev & workshops</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-neutral-900/60 border border-neutral-200/60 dark:border-neutral-800/80 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
                <Palette className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-bold text-neutral-900 dark:text-white">UI/UX & HIG Designers</h4>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Apple HIG, Figma, prototypes</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-neutral-900/60 border border-neutral-200/60 dark:border-neutral-800/80 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-purple-500/10 text-purple-500">
                <Megaphone className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-bold text-neutral-900 dark:text-white">Outreach & Events</h4>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Jams, hackathons, communications</p>
              </div>
            </div>
          </div>

          {/* Action Button to Google Form */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <a
              href={RECRUITMENT_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F05138] hover:bg-[#d9422b] text-white text-sm font-semibold shadow-md shadow-orange-500/20 active:scale-95 transition-all duration-150 cursor-pointer"
            >
              <span>Apply for Core Team</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-200 text-sm font-medium transition-all"
            >
              <span>Have Questions? Contact Us</span>
              <ArrowRight className="w-4 h-4 opacity-70" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
