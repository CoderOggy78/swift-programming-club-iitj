import React, { useState } from 'react'
import { Play, Video, Clock, Calendar, User, Search, ExternalLink, X, BookOpen, AlertCircle } from 'lucide-react'
import { LECTURES_DATA, LECTURE_CATEGORIES, LectureItem } from '@/data/lectures'
import { Link } from 'react-router-dom'
import { EmptyState } from '@/components/EmptyState'

export const LecturesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeVideoModal, setActiveVideoModal] = useState<LectureItem | null>(null)

  const filteredLectures = LECTURES_DATA.filter(lec => {
    const matchesSearch =
      searchQuery.trim() === '' ||
      lec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lec.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lec.instructor && lec.instructor.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCategory =
      selectedCategory === 'All' || lec.topic === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-xs font-mono font-semibold text-[#F05138]">
          <Video className="w-3.5 h-3.5" />
          <span>WORKSHOPS & TECHNICAL SESSIONS</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
          Lectures & Recordings
        </h1>

        <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          Watch recorded developer sessions, WWDC breakdowns, and explore upcoming in-person campus workshops hosted at IIT Jodhpur.
        </p>
      </div>

      {/* 2. Controls & Categories */}
      <div className="p-6 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] shadow-xs space-y-5">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search lectures by topic, instructor, or concept..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-neutral-100/80 dark:bg-neutral-800/80 border border-neutral-200/60 dark:border-neutral-700/60 text-xs sm:text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#F05138]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#F05138] text-white font-semibold'
                : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            All Topics
          </button>
          {LECTURE_CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#F05138] text-white font-semibold'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Lectures Cards Grid */}
      {filteredLectures.length === 0 ? (
        <EmptyState
          title="No lectures match your filters"
          description="Check back soon as new workshop sessions are scheduled."
          actionLabel="View All Topics"
          actionHref="/lectures"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLectures.map(lecture => (
            <div
              key={lecture.id}
              className="group rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] overflow-hidden flex flex-col justify-between hover:border-orange-500/40 hover:shadow-xl transition-all"
            >
              <div>
                {/* Visual Video Thumbnail Placeholder */}
                <div className="relative aspect-video bg-gradient-to-tr from-neutral-900 to-neutral-800 flex items-center justify-center p-4 overflow-hidden">
                  <div className="absolute inset-0 bg-black/40" />

                  {/* Icon / Action Play Circle */}
                  {lecture.isUpcoming ? (
                    <div className="relative z-10 px-3 py-1.5 rounded-full bg-neutral-800/90 text-neutral-300 text-xs font-mono border border-neutral-700">
                      Live Campus Workshop
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveVideoModal(lecture)}
                      className="relative z-10 w-12 h-12 rounded-full bg-[#F05138] hover:bg-[#d9422b] text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 cursor-pointer"
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </button>
                  )}

                  {/* Duration Tag */}
                  {lecture.duration && (
                    <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/80 text-[10px] font-mono text-neutral-300">
                      {lecture.duration}
                    </div>
                  )}

                  {/* Category Tag */}
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded-md bg-neutral-900/80 text-[10px] font-mono text-white border border-neutral-700/80">
                    {lecture.topic}
                  </div>
                </div>

                {/* Details Body */}
                <div className="p-6 space-y-3">
                  <h3 className="text-base font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-[#F05138] transition-colors">
                    {lecture.title}
                  </h3>

                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    {lecture.description}
                  </p>

                  <div className="pt-2 flex flex-col gap-1 text-[11px] font-mono text-neutral-400">
                    {lecture.instructor && (
                      <div className="flex items-center gap-1.5">
                        <User className="w-3 h-3 text-[#F05138]" />
                        <span>{lecture.instructor}</span>
                      </div>
                    )}
                    {lecture.date && (
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-neutral-400" />
                        <span>{lecture.date}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-6 pt-0 flex items-center justify-between border-t border-neutral-100 dark:border-neutral-800/80 text-xs">
                {lecture.notesSlug ? (
                  <Link
                    to={`/notes?note=${lecture.notesSlug}`}
                    className="inline-flex items-center gap-1 text-[#F05138] font-semibold hover:underline"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Study Notes</span>
                  </Link>
                ) : (
                  <span className="text-[11px] font-mono text-neutral-400">
                    {lecture.isUpcoming ? 'Scheduled Session' : 'Recording'}
                  </span>
                )}

                {lecture.isUpcoming ? (
                  <span className="text-xs font-mono text-neutral-400">
                    Registration via Events
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveVideoModal(lecture)}
                    className="inline-flex items-center gap-1 font-semibold text-[#F05138] hover:text-[#d9422b] cursor-pointer"
                  >
                    <span>Watch Recording</span>
                    <Play className="w-3 h-3 fill-current" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Video Modal Player */}
      {activeVideoModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveVideoModal(null)}
        >
          <div
            className="w-full max-w-3xl rounded-3xl bg-neutral-900 border border-neutral-800 overflow-hidden shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-neutral-800">
              <h3 className="text-sm font-bold text-white truncate max-w-xl">
                {activeVideoModal.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveVideoModal(null)}
                className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              {activeVideoModal.youtubeId ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${activeVideoModal.youtubeId}?autoplay=1`}
                  title={activeVideoModal.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-neutral-400">
                  <AlertCircle className="w-8 h-8 text-[#F05138] mb-2" />
                  <p className="text-sm font-medium">Recording is currently being archived.</p>
                  <p className="text-xs text-neutral-500 mt-1">Please refer to the linked study notes or check back soon.</p>
                </div>
              )}
            </div>

            <div className="p-4 bg-neutral-950 flex items-center justify-between text-xs text-neutral-400 font-mono">
              <span>{activeVideoModal.instructor || 'Swift Community'}</span>
              <span>{activeVideoModal.duration || 'Session'}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
