import React, { useState } from 'react'
import { ChevronDown, ChevronUp, CheckCircle, Circle, ExternalLink, Clock, BookOpen, Layers, Sparkles, Filter, Code2, AlertCircle } from 'lucide-react'
import { LEARNING_TRACKS, LearningTrack, LearningModule } from '@/data/tracks'
import { useProgress } from '@/hooks/useProgress'
import { CopyButton } from '@/components/CopyButton'

export const LearnPage: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<string>('All')
  const [expandedTrackId, setExpandedTrackId] = useState<string>(LEARNING_TRACKS[0].id)
  const [expandedModuleId, setExpandedModuleId] = useState<string>('swift-mod-1')
  const { completedModules, toggleModuleCompletion, isModuleCompleted } = useProgress()

  const totalModules = LEARNING_TRACKS.reduce((acc, t) => acc + t.modules.length, 0)
  const completedCount = completedModules.length
  const progressPercentage = Math.round((completedCount / totalModules) * 100)

  const filteredTracks = selectedLevel === 'All'
    ? LEARNING_TRACKS
    : LEARNING_TRACKS.filter(t => t.level === selectedLevel)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* 1. Page Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-xs font-mono font-semibold text-[#F05138]">
          <BookOpen className="w-3.5 h-3.5" />
          <span>CURATED LEARNING PATHWAYS</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
          Learn Swift. Build your craft.
        </h1>

        <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          Structured, step-by-step tracks curated from verified Apple Developer documentation and university workshops. Everything you need from first principles to on-device machine learning.
        </p>
      </div>

      {/* 2. Device Local Progress Tracker Card */}
      <div className="p-6 sm:p-8 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-neutral-900 dark:text-white">
                Your Learning Journey
              </h2>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400">
                Saved on this device only
              </span>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
              Check off completed modules as you practice. No account required—all progress stays private in local browser storage.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-2xl font-mono font-extrabold text-[#F05138]">
              {progressPercentage}%
            </span>
            <span className="text-xs text-neutral-400 font-mono">
              ({completedCount}/{totalModules} modules)
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#F05138] to-[#FF8A35] transition-all duration-300 rounded-full"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* 3. Level Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        <span className="text-xs font-mono text-neutral-400 mr-2 flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> Level:
        </span>
        {['All', 'Beginner', 'Intermediate', 'Advanced'].map(lvl => (
          <button
            key={lvl}
            type="button"
            onClick={() => setSelectedLevel(lvl)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              selectedLevel === lvl
                ? 'bg-[#F05138] text-white shadow-xs font-semibold'
                : 'bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      {/* 4. Tracks & Expandable Modules */}
      <div className="space-y-8">
        {filteredTracks.map(track => {
          const isTrackExpanded = expandedTrackId === track.id
          const trackCompletedModules = track.modules.filter(m => isModuleCompleted(m.id)).length

          return (
            <div
              key={track.id}
              id={track.id}
              className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] overflow-hidden transition-all shadow-xs"
            >
              {/* Track Header / Accordion Trigger */}
              <div
                onClick={() => setExpandedTrackId(isTrackExpanded ? '' : track.id)}
                className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-neutral-50/50 dark:hover:bg-neutral-800/20 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-orange-500/10 text-[#F05138]">
                      {track.level}
                    </span>
                    <span className="text-xs font-mono text-neutral-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {track.estimatedHours}
                    </span>
                    <span className="text-xs font-mono text-neutral-400">
                      · {track.modules.length} Modules
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
                    {track.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-2xl">
                    {track.detailedDescription}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right hidden sm:block">
                    <span className="text-xs font-mono font-medium text-neutral-600 dark:text-neutral-300">
                      {trackCompletedModules}/{track.modules.length} Completed
                    </span>
                  </div>
                  <div className="p-2 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                    {isTrackExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </div>
              </div>

              {/* Track Modules List */}
              {isTrackExpanded && (
                <div className="border-t border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/40 dark:bg-[#0f0f12] p-4 sm:p-6 space-y-4">
                  {track.modules.map(module => {
                    const isCompleted = isModuleCompleted(module.id)
                    const isModExpanded = expandedModuleId === module.id

                    return (
                      <div
                        key={module.id}
                        className="rounded-2xl border border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-[#161619] overflow-hidden transition-all"
                      >
                        {/* Module Heading Bar */}
                        <div className="p-4 sm:p-5 flex items-start sm:items-center justify-between gap-4">
                          <div className="flex items-start sm:items-center gap-3">
                            {/* Checkbox */}
                            <button
                              type="button"
                              onClick={() => toggleModuleCompletion(module.id)}
                              aria-label={isCompleted ? 'Mark incomplete' : 'Mark completed'}
                              className="mt-0.5 sm:mt-0 text-neutral-400 hover:text-[#F05138] transition-colors cursor-pointer"
                              title="Toggle completed state on this device"
                            >
                              {isCompleted ? (
                                <CheckCircle className="w-5 h-5 text-emerald-500 fill-emerald-500/10" />
                              ) : (
                                <Circle className="w-5 h-5 text-neutral-300 dark:text-neutral-600" />
                              )}
                            </button>

                            <div>
                              <div className="flex items-center gap-2">
                                <h4
                                  onClick={() => setExpandedModuleId(isModExpanded ? '' : module.id)}
                                  className={`text-sm sm:text-base font-semibold cursor-pointer hover:text-[#F05138] transition-colors ${
                                    isCompleted
                                      ? 'text-neutral-500 line-through'
                                      : 'text-neutral-900 dark:text-white'
                                  }`}
                                >
                                  {module.title}
                                </h4>
                                <span className="text-[11px] font-mono text-neutral-400">
                                  ({module.duration})
                                </span>
                              </div>
                              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                                {module.summary}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => setExpandedModuleId(isModExpanded ? '' : module.id)}
                              className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 text-xs font-mono flex items-center gap-1 cursor-pointer"
                            >
                              <span>{isModExpanded ? 'Hide' : 'Details'}</span>
                              {isModExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>

                        {/* Module Expanded Details */}
                        {isModExpanded && (
                          <div className="px-5 pb-6 pt-2 border-t border-neutral-100 dark:border-neutral-800/60 bg-neutral-50/30 dark:bg-[#121215] space-y-5">
                            {/* Topics & Learning Outcomes */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                              <div className="space-y-1.5">
                                <h5 className="font-mono font-semibold uppercase text-neutral-400 tracking-wider text-[10px]">
                                  Key Topics Covered
                                </h5>
                                <ul className="space-y-1 list-disc list-inside text-neutral-600 dark:text-neutral-300">
                                  {module.topics.map((t, idx) => (
                                    <li key={idx}>{t}</li>
                                  ))}
                                </ul>
                              </div>

                              <div className="space-y-1.5">
                                <h5 className="font-mono font-semibold uppercase text-neutral-400 tracking-wider text-[10px]">
                                  Expected Outcomes
                                </h5>
                                <ul className="space-y-1 list-disc list-inside text-neutral-600 dark:text-neutral-300">
                                  {module.learningOutcomes.map((o, idx) => (
                                    <li key={idx}>{o}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* Code Snippet Preview if present */}
                            {module.codeSnippet && (
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                                  <span className="flex items-center gap-1.5">
                                    <Code2 className="w-3.5 h-3.5 text-[#F05138]" />
                                    <span>{module.codeSnippet.filename}</span>
                                  </span>
                                  <CopyButton textToCopy={module.codeSnippet.code} />
                                </div>
                                <div className="rounded-xl bg-neutral-900 dark:bg-black p-4 font-mono text-xs text-neutral-200 overflow-x-auto border border-neutral-800">
                                  <pre>{module.codeSnippet.code}</pre>
                                </div>
                              </div>
                            )}

                            {/* Official Links Footer */}
                            <div className="pt-2 flex items-center justify-between text-xs">
                              <a
                                href={module.officialDocsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-semibold text-[#F05138] hover:underline"
                              >
                                <span>Official Apple Documentation</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>

                              <button
                                type="button"
                                onClick={() => toggleModuleCompletion(module.id)}
                                className="text-xs font-mono text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
                              >
                                {isCompleted ? 'Mark as Incomplete' : '✓ Mark as Completed'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
