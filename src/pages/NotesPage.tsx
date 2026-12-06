import React, { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search, FileText, BookOpen, Clock, Tag, ArrowRight, ArrowLeft, Share2, Check, Download, ExternalLink, ChevronRight, Hash } from 'lucide-react'
import { NOTES_DATA, NOTE_TOPICS, NoteItem } from '@/data/notes'
import { CopyButton } from '@/components/CopyButton'
import { ReadingProgress } from '@/components/ReadingProgress'
import { EmptyState } from '@/components/EmptyState'

export const NotesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeSlug = searchParams.get('note')

  const [selectedTopic, setSelectedTopic] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [copiedLink, setCopiedLink] = useState(false)

  // Find active note if query param present
  const activeNote = activeSlug
    ? NOTES_DATA.find(n => n.slug === activeSlug)
    : null

  const filteredNotes = NOTES_DATA.filter(note => {
    const matchesSearch =
      searchQuery.trim() === '' ||
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.topic.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesTopic = selectedTopic === 'All' || note.topic === selectedTopic

    return matchesSearch && matchesTopic
  })

  const relatedNotes = activeNote
    ? NOTES_DATA.filter(n => n.id !== activeNote.id).slice(0, 3)
    : []

  const handleShareNote = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2000)
    } catch {}
  }

  // Scroll to section helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* If an active note is selected: Display Markdown Reading Interface */}
      {activeNote ? (
        <div className="space-y-10">
          <ReadingProgress />

          {/* Back Navigation Bar */}
          <div className="flex items-center justify-between border-b border-neutral-200/80 dark:border-neutral-800 pb-4">
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="inline-flex items-center gap-2 text-xs font-mono font-medium text-neutral-500 hover:text-[#F05138] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to all notes</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleShareNote}
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 text-neutral-600 dark:text-neutral-300 transition-colors cursor-pointer"
              >
                {copiedLink ? <Check className="w-3 h-3 text-emerald-500" /> : <Share2 className="w-3 h-3" />}
                <span>{copiedLink ? 'Link Copied' : 'Share Note'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Main Note Reader Content */}
            <main className="lg:col-span-8 space-y-10">
              {/* Header Info */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="px-2.5 py-0.5 rounded-full bg-orange-500/10 text-[#F05138] font-bold">
                    {activeNote.topic}
                  </span>
                  <span className="text-neutral-400">·</span>
                  <span className="text-neutral-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {activeNote.readTime}
                  </span>
                  <span className="text-neutral-400">·</span>
                  <span className="text-neutral-400">{activeNote.lastUpdated}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-950 dark:text-white tracking-tight">
                  {activeNote.title}
                </h1>

                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed italic border-l-2 border-[#F05138] pl-4">
                  {activeNote.summary}
                </p>
              </div>

              {/* Sections Breakdown */}
              <div className="space-y-12">
                {activeNote.sections.map((section, idx) => (
                  <section key={section.id} id={section.id} className="space-y-4 pt-2">
                    <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                      <span className="text-[#F05138] font-mono text-base font-normal">#{idx + 1}</span>
                      <span>{section.title}</span>
                    </h2>

                    <div className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed whitespace-pre-line space-y-3">
                      {section.content}
                    </div>

                    {section.codeSnippet && (
                      <div className="space-y-2 mt-4">
                        <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                          <span className="uppercase tracking-wider font-semibold">
                            {section.codeSnippet.language}
                          </span>
                          <CopyButton textToCopy={section.codeSnippet.code} />
                        </div>
                        <div className="rounded-2xl bg-neutral-900 dark:bg-black p-4 sm:p-5 font-mono text-xs sm:text-sm text-neutral-200 overflow-x-auto border border-neutral-800 shadow-md">
                          <pre>{section.codeSnippet.code}</pre>
                        </div>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Related Notes Footer */}
              <div className="pt-10 border-t border-neutral-200/80 dark:border-neutral-800 space-y-4">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                  Continue Reading
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedNotes.map(rel => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => setSearchParams({ note: rel.slug })}
                      className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:border-orange-500/40 text-left transition-all cursor-pointer bg-neutral-50/50 dark:bg-neutral-900/40"
                    >
                      <span className="text-[10px] font-mono uppercase text-[#F05138] font-semibold">
                        {rel.topic}
                      </span>
                      <h4 className="text-sm font-bold text-neutral-900 dark:text-white mt-1">
                        {rel.title}
                      </h4>
                      <p className="text-xs text-neutral-500 mt-1 line-clamp-2">
                        {rel.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </main>

            {/* Sticky Table of Contents Sidebar */}
            <aside className="lg:col-span-4 hidden lg:block">
              <div className="sticky top-24 p-6 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#121215] space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
                  Table of Contents
                </h4>
                <nav className="space-y-1.5 text-xs">
                  {activeNote.sections.map((sec, idx) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className="w-full text-left py-1 text-neutral-500 hover:text-[#F05138] transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <span className="font-mono text-[10px] text-neutral-400">0{idx + 1}</span>
                      <span className="truncate">{sec.title}</span>
                    </button>
                  ))}
                </nav>

                <div className="pt-4 border-t border-neutral-200/60 dark:border-neutral-800/80 space-y-2 text-xs text-neutral-500 font-mono">
                  <div>Campus Chapter: IIT Jodhpur</div>
                  <div>Format: {activeNote.format}</div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      ) : (
        /* Notes Listing Directory */
        <div className="space-y-12">
          {/* Header */}
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-xs font-mono font-semibold text-[#F05138]">
              <FileText className="w-3.5 h-3.5" />
              <span>STUDY NOTES & HANDOUTS</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
              Original Swift Notes
            </h1>

            <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Synthesized, original reference guides covering language semantics, SwiftUI architectures, and modern concurrency. Authored and reviewed by Swift Developer Group IIT Jodhpur coordinators.
            </p>
          </div>

          {/* Search & Topic Filter */}
          <div className="p-6 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] shadow-xs space-y-5">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search notes by concept, syntax, or keyword..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-neutral-100/80 dark:bg-neutral-800/80 border border-neutral-200/60 dark:border-neutral-700/60 text-xs sm:text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#F05138]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {NOTE_TOPICS.map(topic => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                    selectedTopic === topic
                      ? 'bg-[#F05138] text-white font-semibold'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {/* Notes Grid */}
          {filteredNotes.length === 0 ? (
            <EmptyState
              title="No notes match your query"
              description="Try searching for another topic such as 'Optionals', 'State', or 'Networking'."
              actionLabel="Show All Notes"
              actionHref="/notes"
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNotes.map(note => (
                <div
                  key={note.id}
                  className="group p-6 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] flex flex-col justify-between hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                        {note.topic}
                      </span>
                      <span className="text-[11px] font-mono text-neutral-400">
                        {note.readTime}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-[#F05138] transition-colors">
                      {note.title}
                    </h3>

                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-6">
                      {note.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-neutral-400">
                      {note.format}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSearchParams({ note: note.slug })}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F05138] hover:text-[#d9422b] transition-colors cursor-pointer"
                    >
                      <span>Read Note</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
