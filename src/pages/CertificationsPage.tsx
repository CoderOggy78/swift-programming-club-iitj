import React from 'react'
import { Award, ExternalLink, ShieldCheck, CheckCircle2, AlertCircle, Info, Sparkles } from 'lucide-react'
import { CERTIFICATIONS_DATA } from '@/data/certifications'

export const CertificationsPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-xs font-mono font-semibold text-[#F05138]">
          <Award className="w-3.5 h-3.5" />
          <span>CREDENTIALS & STUDENT RECOGNITION</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
          Learn. Build. Demonstrate your skills.
        </h1>

        <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          A definitive student guide to verified Apple developer challenges, recognized certifications, and curriculum badges.
        </p>
      </div>

      {/* 2. Official Student Community Disclaimer (Mandatory) */}
      <div className="p-6 rounded-3xl border border-amber-500/30 bg-amber-500/5 dark:bg-amber-500/10 flex items-start gap-4">
        <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
          <p className="font-semibold text-neutral-900 dark:text-white">
            Important Note Regarding Program Credentials
          </p>
          <p className="leading-relaxed">
            Swift Developer Group at IIT Jodhpur is a student-run developer community and <strong>does not independently issue certifications</strong> or academic degrees. All programs and credentials detailed on this page are organized, evaluated, or awarded directly by their official respective authorities (such as Apple Inc., Certiport / Pearson VUE, or partner academic academies).
          </p>
        </div>
      </div>

      {/* 3. Credential Types Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] space-y-2">
          <span className="text-[10px] font-mono uppercase text-[#F05138] font-bold">
            Annual Showcase
          </span>
          <h3 className="text-base font-bold text-neutral-900 dark:text-white">
            Challenges & Competitions
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
            Open worldwide to students, where participants demonstrate creativity, software engineering, and storytelling with interactive Swift playgrounds.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] space-y-2">
          <span className="text-[10px] font-mono uppercase text-[#F05138] font-bold">
            Formal Exams
          </span>
          <h3 className="text-base font-bold text-neutral-900 dark:text-white">
            Accredited Certifications
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
            Proctored, industry-standard exams conducted through authorized testing bodies to validate knowledge of Xcode, Swift syntax, and iOS app development.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] space-y-2">
          <span className="text-[10px] font-mono uppercase text-[#F05138] font-bold">
            Self-Paced
          </span>
          <h3 className="text-base font-bold text-neutral-900 dark:text-white">
            Curriculum Pathways
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
            Structured official Apple Developer tutorials and digital achievements that guide you systematically through real-world app building.
          </p>
        </div>
      </div>

      {/* 4. Programs Directory */}
      <div className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
          Verified Programs & Opportunities
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS_DATA.map(prog => (
            <div
              key={prog.id}
              className="p-6 sm:p-8 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] flex flex-col justify-between hover:border-orange-500/40 hover:shadow-lg transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full bg-orange-500/10 text-[#F05138]">
                    {prog.type}
                  </span>
                  <span className="text-xs font-mono text-neutral-400">
                    {prog.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                    {prog.program}
                  </h3>
                  <span className="text-xs font-mono text-[#F05138]">
                    Issued by: {prog.issuer}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {prog.description}
                </p>

                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-100 dark:border-neutral-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-semibold">
                    Eligibility & Criteria
                  </span>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400">
                    {prog.eligibility}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between mt-6">
                <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-medium">
                  {prog.badgeText}
                </span>

                <a
                  href={prog.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F05138] hover:text-[#d9422b] transition-colors"
                >
                  <span>Official Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
