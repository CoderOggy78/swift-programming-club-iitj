import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, CheckCircle, Circle, ExternalLink, Clock, Filter, Code2, ArrowRight } from 'lucide-react'
import { LEARNING_TRACKS } from '@/data/tracks'
import { useProgress } from '@/hooks/useProgress'
import { CopyButton } from '@/components/CopyButton'

export const LearnPage: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<string>('All')
  const [expandedTrackId, setExpandedTrackId] = useState<string>(LEARNING_TRACKS[0].id)
  const [expandedModuleId, setExpandedModuleId] = useState<string>('swift-mod-1')
  const { completedModules, toggleModuleCompletion, isModuleCompleted } = useProgress()

  const totalModules = LEARNING_TRACKS.reduce((acc, t) => acc + t.modules.length, 0)
  const completedCount = completedModules.length
  const progressPercentage = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0

  const filteredTracks = selectedLevel === 'All'
    ? LEARNING_TRACKS
    : LEARNING_TRACKS.filter(t => t.level === selectedLevel)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
      {/* Header */}
      <header className="space-y-4 max-w-3xl border-b border-[#D9D9D9] dark:border-[#262626] pb-10">
        <p className="section-eyebrow">Curriculum & Learning Pathways</p>
        <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-black dark:text-white">
          Learn Swift. Build your craft.
        </h1>
        <p className="text-base text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
          Structured learning stages organized from Swift fundamentals to SwiftUI, application architecture, and practical projects, linking directly to official Apple and Swift.org documentation.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            to="/notes"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#D9D9D9] dark:border-[#262626] font-mono text-xs font-semibold text-black dark:text-white hover:border-black dark:hover:border-white transition-colors"
          >
            <span>Study Notes</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/lectures"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#D9D9D9] dark:border-[#262626] font-mono text-xs font-semibold text-black dark:text-white hover:border-black dark:hover:border-white transition-colors"
          >
            <span>Lectures & Talks</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Device Local Progress Tracker */}
      <div className="p-6 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-[#0D0D0D] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-mono text-sm font-bold text-black dark:text-white">
                Local Study Progress
              </h2>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-black text-[#777777]">
                Saved on this device
              </span>
            </div>
            <p className="text-xs text-[#777777] dark:text-[#888888] mt-1">
              Check off modules as you review them. Progress is stored locally in your browser.
            </p>
          </div>

          <div className="flex items-baseline gap-2 shrink-0 font-mono">
            <span className="text-2xl font-bold text-black dark:text-white">
              {progressPercentage}%
            </span>
            <span className="text-xs text-[#777777]">
              ({completedCount}/{totalModules})
            </span>
          </div>
        </div>

        <div className="w-full h-1.5 bg-[#D9D9D9] dark:bg-[#262626] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#F05138] transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Level Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-[#777777] mr-1 inline-flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> Level:
        </span>
        {['All', 'Beginner', 'Intermediate', 'Advanced'].map(lvl => (
          <button
            key={lvl}
            type="button"
            onClick={() => setSelectedLevel(lvl)}
            className={`px-3 py-1.5 rounded-md font-mono text-xs transition-colors cursor-pointer ${
              selectedLevel === lvl
                ? 'bg-black dark:bg-white text-white dark:text-black font-semibold'
                : 'bg-[#F7F7F7] dark:bg-[#0D0D0D] border border-[#D9D9D9] dark:border-[#262626] text-[#777777] hover:text-black dark:hover:text-white'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      {/* Tracks & Expandable Modules */}
      <div className="space-y-6">
        {filteredTracks.map((track, idx) => {
          const isTrackExpanded = expandedTrackId === track.id
          const trackCompletedModules = track.modules.filter(m => isModuleCompleted(m.id)).length

          return (
            <div
              key={track.id}
              id={track.id}
              className="rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedTrackId(isTrackExpanded ? '' : track.id)}
                className="w-full text-left p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F7F7F7] dark:hover:bg-[#111111] transition-colors cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                    <span className="text-[#F05138] font-semibold">0{idx + 1}</span>
                    <span className="px-2 py-0.5 rounded border border-[#D9D9D9] dark:border-[#262626] text-[#333333] dark:text-[#D4D4D4] uppercase">
                      {track.level}
                    </span>
                    <span className="text-[#777777] inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {track.estimatedHours}
                    </span>
                    <span className="text-[#777777]">
                      · {track.modules.length} Modules
                    </span>
                  </div>

                  <h2 className="font-mono text-xl sm:text-2xl font-bold text-black dark:text-white">
                    {track.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#777777] dark:text-[#888888] max-w-2xl leading-relaxed">
                    {track.detailedDescription}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="hidden sm:inline font-mono text-xs text-[#777777]">
                    {trackCompletedModules}/{track.modules.length} Done
                  </span>
                  <span className="p-2 rounded-md border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-black text-black dark:text-white">
                    {isTrackExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </div>
              </button>

              {isTrackExpanded && (
                <div className="border-t border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-black p-4 sm:p-6 space-y-3">
                  {track.modules.map(module => {
                    const isCompleted = isModuleCompleted(module.id)
                    const isModExpanded = expandedModuleId === module.id

                    return (
                      <div
                        key={module.id}
                        className="rounded-md border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] overflow-hidden"
                      >
                        <div className="p-4 sm:p-5 flex items-start sm:items-center justify-between gap-4">
                          <div className="flex items-start sm:items-center gap-3">
                            <button
                              type="button"
                              onClick={() => toggleModuleCompletion(module.id)}
                              aria-label={isCompleted ? 'Mark incomplete' : 'Mark completed'}
                              className="mt-0.5 sm:mt-0 text-[#777777] hover:text-[#F05138] transition-colors cursor-pointer"
                            >
                              {isCompleted ? (
                                <CheckCircle className="w-4 h-4 text-[#F05138]" />
                              ) : (
                                <Circle className="w-4 h-4 text-[#777777]" />
                              )}
                            </button>

                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setExpandedModuleId(isModExpanded ? '' : module.id)}
                                  className={`text-left font-mono text-sm font-semibold cursor-pointer hover:text-[#F05138] transition-colors ${
                                    isCompleted
                                      ? 'text-[#777777] line-through'
                                      : 'text-black dark:text-white'
                                  }`}
                                >
                                  {module.title}
                                </button>
                                <span className="text-[11px] font-mono text-[#777777]">
                                  ({module.duration})
                                </span>
                              </div>
                              <p className="text-xs text-[#777777] dark:text-[#888888] mt-1">
                                {module.summary}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => setExpandedModuleId(isModExpanded ? '' : module.id)}
                            className="p-1.5 rounded border border-[#D9D9D9] dark:border-[#262626] text-[#777777] hover:text-black dark:hover:text-white font-mono text-[11px] flex items-center gap-1 shrink-0 cursor-pointer"
                          >
                            <span>{isModExpanded ? 'Hide' : 'Details'}</span>
                            {isModExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                          </button>
                        </div>

                        {isModExpanded && (
                          <div className="px-5 pb-5 pt-4 border-t border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-black space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                              <div className="space-y-1.5">
                                <h4 className="font-mono font-semibold uppercase text-[#777777] tracking-wider text-[10px]">
                                  Topics Covered
                                </h4>
                                <ul className="space-y-1 list-disc list-inside text-[#333333] dark:text-[#D4D4D4]">
                                  {module.topics.map((t, tIdx) => (
                                    <li key={tIdx}>{t}</li>
                                  ))}
                                </ul>
                              </div>

                              <div className="space-y-1.5">
                                <h4 className="font-mono font-semibold uppercase text-[#777777] tracking-wider text-[10px]">
                                  Learning Outcomes
                                </h4>
                                <ul className="space-y-1 list-disc list-inside text-[#333333] dark:text-[#D4D4D4]">
                                  {module.learningOutcomes.map((o, oIdx) => (
                                    <li key={oIdx}>{o}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {module.codeSnippet && (
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-xs font-mono text-[#777777]">
                                  <span className="flex items-center gap-1.5">
                                    <Code2 className="w-3.5 h-3.5 text-[#F05138]" />
                                    <span>{module.codeSnippet.filename}</span>
                                  </span>
                                  <CopyButton textToCopy={module.codeSnippet.code} />
                                </div>
                                <div className="rounded-md bg-black p-4 font-mono text-xs text-[#E5E5E5] overflow-x-auto border border-[#262626]">
                                  <pre>{module.codeSnippet.code}</pre>
                                </div>
                              </div>
                            )}

                            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
                              <a
                                href={module.officialDocsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-mono font-semibold text-black dark:text-white hover:text-[#F05138]"
                              >
                                <span>Official Documentation</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>

                              <button
                                type="button"
                                onClick={() => toggleModuleCompletion(module.id)}
                                className="font-mono text-xs text-[#777777] hover:text-black dark:hover:text-white cursor-pointer"
                              >
                                {isCompleted ? 'Mark as Incomplete' : 'Mark as Completed'}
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
