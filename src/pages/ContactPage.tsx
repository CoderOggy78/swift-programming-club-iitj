import React, { useState } from 'react'
import { MapPin, ExternalLink, ArrowUpRight, Sparkles, ChevronDown, ChevronUp } from 'lucide-react'
import { LinkedinIcon } from '@/components/SocialIcons'
import { CLUB_INFO } from '@/data/navigation'
import { TEAM_DATA } from '@/data/team'
import { FAQ_DATA } from '@/data/faq'
import { Link } from 'react-router-dom'

const RECRUITMENT_FORM_URL = 'https://forms.gle/5hM3TFF3Xtuqyz8n8'

export const ContactPage: React.FC = () => {
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-xs font-mono font-semibold text-[#F05138]">
          <LinkedinIcon className="w-3.5 h-3.5 text-[#0077B5]" />
          <span>CONNECT & COLLABORATE · IIT JODHPUR</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
          Get in touch with the club.
        </h1>

        <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          Connect with us directly on LinkedIn. Follow our official club organization page for announcements or message the club leads.
        </p>
      </div>

      {/* 2. Featured Official LinkedIn Page Card */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-[#0077B5]/30 bg-gradient-to-br from-[#0077B5]/10 via-white to-neutral-50/60 dark:from-[#0077B5]/15 dark:via-[#121215] dark:to-[#17171d] p-8 sm:p-10 shadow-lg shadow-[#0077B5]/5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-5">
            <div className="p-3.5 rounded-2xl bg-[#0077B5] text-white shadow-md shrink-0">
              <LinkedinIcon className="w-8 h-8 fill-current" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-[#0077B5]/15 text-[#0077B5]">
                  Official Page
                </span>
                <span className="text-xs text-neutral-400 font-mono">IIT Jodhpur</span>
              </div>
              <h2 className="text-2xl font-bold text-neutral-950 dark:text-white">
                Swift Coding Club — IIT Jodhpur
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 max-w-xl leading-relaxed">
                Follow our official LinkedIn page for regular updates on hands-on iOS bootcamps, speaker sessions, Apple Swift Student Challenge guidance, and club recruitment.
              </p>
            </div>
          </div>

          <div className="shrink-0 pt-2 md:pt-0">
            <a
              href={CLUB_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0077B5] hover:bg-[#006097] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#0077B5]/20 active:scale-95 transition-all cursor-pointer"
            >
              <span>Follow on LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* 3. Connect Directly with Club Leads on LinkedIn */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05138]">
            Direct Leadership
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white mt-1">
            Connect with the Leads
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Reach out directly on LinkedIn for mentorship, questions, or ideas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TEAM_DATA.map(member => (
            <div
              key={member.id}
              className="p-6 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] flex flex-col justify-between hover:border-[#0077B5]/40 transition-all shadow-xs group"
            >
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 shrink-0">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase font-bold text-[#F05138]">
                    {member.role}
                  </span>
                  <h3 className="text-lg font-bold text-neutral-950 dark:text-white group-hover:text-[#0077B5] transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs text-neutral-400 font-mono">
                    {member.department}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                <span className="text-[11px] font-mono text-neutral-400">
                  LinkedIn Profile
                </span>
                <a
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-neutral-100 hover:bg-[#0077B5] text-neutral-700 hover:text-white dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-[#0077B5] dark:hover:text-white text-xs font-semibold transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>Connect</span>
                  <ArrowUpRight className="w-3 h-3 opacity-70" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Campus Location & Recruitment Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Campus Location Card */}
        <div className="p-8 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-[#F05138] flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
              Campus Location
            </h3>
            <div className="space-y-1 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              <p className="font-semibold text-neutral-900 dark:text-white">
                Indian Institute of Technology Jodhpur
              </p>
              <p>NH 62, Nagaur Road, Karwar, Jodhpur</p>
              <p className="font-mono text-neutral-400">Rajasthan 342030, India</p>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800">
            <a
              href="https://maps.google.com/?q=IIT+Jodhpur+Rajasthan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F05138] hover:underline"
            >
              <span>Open on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Core Team Recruitment Callout */}
        <div className="p-8 rounded-3xl border border-orange-500/20 bg-orange-500/5 dark:bg-orange-500/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-[#F05138] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-orange-500/20 text-[#F05138]">
                Recruitment Live
              </span>
            </div>
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
              Join the Core Team
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              We are actively looking for student developers, UI/UX designers, and event coordinators to join our core team.
            </p>
          </div>

          <div className="pt-4 border-t border-orange-500/20">
            <a
              href={RECRUITMENT_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F05138] hover:bg-[#d9422b] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
            >
              <span>Apply for Core Team</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>



      {/* 6. Concise FAQ Accordion Section */}
      <section className="space-y-6 pt-4">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05138]">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white mt-1">
            Common Inquiries
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_DATA.map((faq, idx) => {
            const isExpanded = expandedFaqIndex === idx

            return (
              <div
                key={idx}
                className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setExpandedFaqIndex(isExpanded ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-neutral-50/50 dark:hover:bg-neutral-800/20 transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-white">
                    {faq.question}
                  </span>
                  <div className="p-1 rounded-full text-neutral-400 shrink-0">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed border-t border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/30 dark:bg-[#0f0f12]">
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
