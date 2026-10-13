import React, { useState } from 'react'
import {
  Lightbulb,
  Sparkles,
  Smartphone,
  Laptop,
  Terminal,
  Brain,
  Eye,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
} from 'lucide-react'
import { PROJECT_IDEAS, PROJECT_CATEGORIES, ProjectCategory, ProjectIdea } from '@/data/projects'
import { EmptyState } from '@/components/EmptyState'
import { Link } from 'react-router-dom'

const COLLABORATION_FORM_URL = 'https://forms.gle/5hM3TFF3Xtuqyz8n8'

export const ProjectsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const filteredIdeas = selectedCategory === 'All'
    ? PROJECT_IDEAS
    : PROJECT_IDEAS.filter(p => p.category === selectedCategory)

  const getCategoryIcon = (category: ProjectCategory) => {
    switch (category) {
      case 'Campus Utilities':
        return <Compass className="w-4 h-4 text-[#F05138]" />
      case 'Core ML & AI':
        return <Brain className="w-4 h-4 text-emerald-500" />
      case 'macOS & Tools':
        return <Laptop className="w-4 h-4 text-blue-500" />
      case 'Student Challenge':
        return <Sparkles className="w-4 h-4 text-pink-500" />
      case 'Accessibility':
        return <Eye className="w-4 h-4 text-purple-500" />
      default:
        return <Code2 className="w-4 h-4 text-[#FF8A35]" />
    }
  }

  const getDifficultyBadge = (difficulty: ProjectIdea['difficulty']) => {
    switch (difficulty) {
      case 'Beginner Friendly':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Beginner Friendly
          </span>
        )
      case 'Intermediate':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Intermediate
          </span>
        )
      case 'Advanced':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            Advanced
          </span>
        )
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-xs font-mono font-semibold text-[#F05138]">
          <Lightbulb className="w-3.5 h-3.5" />
          <span>PROJECT INCUBATOR · IDEAS FOR BUILDERS</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
          Project Ideas for Builders
        </h1>

        <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          Looking for inspiration, forming a team, or preparing an entry for the Apple Swift Student Challenge? Explore curated native Apple platform project blueprints engineered for IIT Jodhpur builders.
        </p>
      </div>

      {/* 2. Category Filter Pills */}
      <div className="p-4 sm:p-5 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#F05138] text-white font-semibold shadow-xs'
                : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            All Ideas ({PROJECT_IDEAS.length})
          </button>
          {PROJECT_CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#F05138] text-white font-semibold shadow-xs'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Project Ideas Grid */}
      {filteredIdeas.length === 0 ? (
        <EmptyState
          title="No project ideas in this category"
          description="Have an idea you'd like to pitch? Join our build sprints or contact the club leads."
          actionLabel="View All Ideas"
          actionHref="/projects"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredIdeas.map(idea => (
            <div
              key={idea.id}
              className="group rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] overflow-hidden flex flex-col justify-between hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-200"
            >
              <div>
                {/* Visual Accent Header */}
                <div
                  className="p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${idea.accentColor}12, ${idea.accentColor}03)`,
                    borderBottom: `1px solid ${idea.accentColor}20`,
                  }}
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-white/90 dark:bg-black/60 shadow-xs">
                        {getCategoryIcon(idea.category)}
                      </div>
                      <span className="text-xs font-mono font-semibold text-neutral-700 dark:text-neutral-300">
                        {idea.category}
                      </span>
                    </div>

                    {getDifficultyBadge(idea.difficulty)}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white group-hover:text-[#F05138] transition-colors">
                      {idea.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {idea.tagline}
                    </p>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-7 space-y-6">
                  {/* Detailed Description */}
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {idea.description}
                  </p>

                  {/* Key Features */}
                  <div className="space-y-2">
                    <h4 className="text-[11px] font-mono uppercase font-bold text-neutral-400 tracking-wider">
                      Key Capabilities to Build
                    </h4>
                    <ul className="space-y-2">
                      {idea.keyFeatures.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#F05138] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Recommended Stack */}
                  <div className="space-y-2">
                    <h4 className="text-[11px] font-mono uppercase font-bold text-neutral-400 tracking-wider">
                      Recommended Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {idea.technologies.map(tech => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Architecture Starter Tip */}
                  <div className="p-3.5 rounded-2xl bg-orange-500/5 dark:bg-orange-500/10 border border-orange-500/20 space-y-1">
                    <span className="text-[10px] font-mono uppercase font-bold text-[#F05138] tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>Architecture Tip</span>
                    </span>
                    <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                      {idea.starterTip}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer: Action to Build Idea */}
              <div className="p-6 sm:p-7 pt-4 border-t border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/40 dark:bg-[#151518] flex items-center justify-between text-xs">
                <span className="font-mono text-[11px] text-neutral-400">
                  Ready to develop?
                </span>

                <a
                  href={COLLABORATION_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F05138] hover:bg-[#d9422b] text-white font-medium text-xs shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  <span>Build This Idea</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. Bottom Pitch / Propose an Idea Banner */}
      <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-[#121215] dark:to-[#17171d] border border-neutral-200/80 dark:border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2 text-center md:text-left max-w-xl">
          <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
            Have a project idea of your own?
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Whether you want to build an iOS app for campus life, experiment with Apple Intelligence, or build a Swift package, our club provides peer mentors, design reviews, and collaborative team members.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={COLLABORATION_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F05138] hover:bg-[#d9422b] text-white text-xs sm:text-sm font-semibold shadow-md shadow-orange-500/20 active:scale-95 transition-all cursor-pointer"
          >
            <span>Pitch Idea or Join a Team</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-200 text-xs sm:text-sm font-medium border border-neutral-200/60 dark:border-neutral-700 transition-all"
          >
            <span>Contact Leads</span>
            <ArrowRight className="w-4 h-4 opacity-70" />
          </Link>
        </div>
      </div>
    </div>
  )
}
