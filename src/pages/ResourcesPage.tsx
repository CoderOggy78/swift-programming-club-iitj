import React, { useState, useMemo } from 'react'
import { Search, Bookmark, BookmarkCheck, ExternalLink, Filter, Layers, BookOpen, Sparkles, X } from 'lucide-react'
import { RESOURCES_DATA, RESOURCE_CATEGORIES, RESOURCE_TYPES, ResourceItem } from '@/data/resources'
import { useBookmarks } from '@/hooks/useBookmarks'
import { EmptyState } from '@/components/EmptyState'

export const ResourcesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All')
  const [selectedType, setSelectedType] = useState<string>('All')
  const [onlyBookmarked, setOnlyBookmarked] = useState(false)
  const [sortBy, setSortBy] = useState<'title' | 'category' | 'source'>('title')

  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks()

  const filteredResources = useMemo(() => {
    return RESOURCES_DATA.filter(res => {
      // Search text query
      const matchesSearch =
        searchQuery.trim() === '' ||
        res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.category.toLowerCase().includes(searchQuery.toLowerCase())

      // Category filter
      const matchesCategory =
        selectedCategory === 'All' || res.category === selectedCategory

      // Difficulty filter
      const matchesDifficulty =
        selectedDifficulty === 'All' ||
        res.difficulty === selectedDifficulty ||
        res.difficulty === 'All Levels'

      // Type filter
      const matchesType = selectedType === 'All' || res.type === selectedType

      // Bookmarked only
      const matchesBookmark = !onlyBookmarked || isBookmarked(res.id)

      return (
        matchesSearch &&
        matchesCategory &&
        matchesDifficulty &&
        matchesType &&
        matchesBookmark
      )
    }).sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      if (sortBy === 'category') return a.category.localeCompare(b.category)
      return a.source.localeCompare(b.source)
    })
  }, [
    searchQuery,
    selectedCategory,
    selectedDifficulty,
    selectedType,
    onlyBookmarked,
    sortBy,
    bookmarks,
  ])

  const clearAllFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All')
    setSelectedDifficulty('All')
    setSelectedType('All')
    setOnlyBookmarked(false)
  }

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedCategory !== 'All' ||
    selectedDifficulty !== 'All' ||
    selectedType !== 'All' ||
    onlyBookmarked

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* 1. Page Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-xs font-mono font-semibold text-[#F05138]">
          <BookOpen className="w-3.5 h-3.5" />
          <span>VERIFIED DOCUMENTATION & TOOLS</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
          Swift Developer Library
        </h1>

        <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          Curated official documentation, interactive playgrounds, API references, and Human Interface Guidelines. Verified directly from Apple Developer and Swift.org.
        </p>
      </div>

      {/* 2. Search & Controls Bar */}
      <div className="p-6 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] shadow-xs space-y-5">
        {/* Top Search Input & Bookmarked Toggle */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by title, topic, or keyword (e.g. HIG, SwiftUI, Xcode)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-neutral-100/80 dark:bg-neutral-800/80 border border-neutral-200/60 dark:border-neutral-700/60 text-xs sm:text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#F05138]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Bookmarks Filter Button */}
            <button
              type="button"
              onClick={() => setOnlyBookmarked(prev => !prev)}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-medium border transition-all cursor-pointer ${
                onlyBookmarked
                  ? 'bg-orange-500/10 border-orange-500/40 text-[#F05138] font-semibold'
                  : 'bg-neutral-100 dark:bg-neutral-800 border-neutral-200/60 dark:border-neutral-700/60 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${onlyBookmarked ? 'fill-[#F05138]' : ''}`} />
              <span>Saved ({bookmarks.length})</span>
            </button>

            {/* Sort Select */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              aria-label="Sort resources"
              className="px-3 py-2.5 rounded-2xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/60 dark:border-neutral-700/60 text-xs font-mono text-neutral-700 dark:text-neutral-300 focus:outline-none cursor-pointer"
            >
              <option value="title">Sort: Title (A-Z)</option>
              <option value="category">Sort: Category</option>
              <option value="source">Sort: Source</option>
            </select>
          </div>
        </div>

        {/* Categories Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#F05138] text-white font-semibold'
                : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            All Categories ({RESOURCES_DATA.length})
          </button>
          {RESOURCE_CATEGORIES.map(cat => (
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

        {/* Secondary Filter Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-neutral-100 dark:border-neutral-800/80 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {/* Difficulty */}
            <div className="flex items-center gap-1.5 font-mono text-neutral-500">
              <span>Level:</span>
              {['All', 'Beginner', 'Intermediate', 'Advanced'].map(diff => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`px-2 py-0.5 rounded cursor-pointer ${
                    selectedDifficulty === diff
                      ? 'text-[#F05138] font-bold underline'
                      : 'hover:text-neutral-900 dark:hover:text-white'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>

            {/* Type */}
            <div className="flex items-center gap-1.5 font-mono text-neutral-500">
              <span>Type:</span>
              {['All', 'Documentation', 'Tutorial', 'Guide', 'Book'].map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedType(t)}
                  className={`px-2 py-0.5 rounded cursor-pointer ${
                    selectedType === t
                      ? 'text-[#F05138] font-bold underline'
                      : 'hover:text-neutral-900 dark:hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs font-mono text-neutral-400 hover:text-[#F05138] underline cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* 3. Resources Grid */}
      {filteredResources.length === 0 ? (
        <EmptyState
          title="No resources match your filters"
          description="Try broadening your search query or reset the active category and level filters."
          actionLabel="Clear Filters"
          actionHref="/resources"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map(res => {
            const bookmarked = isBookmarked(res.id)

            return (
              <div
                key={res.id}
                className="group relative p-6 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] flex flex-col justify-between hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-200"
              >
                <div>
                  {/* Top Metadata & Bookmark */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                      {res.category}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleBookmark(res.id)}
                      aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark resource'}
                      className="p-1 rounded-full text-neutral-400 hover:text-[#F05138] transition-colors cursor-pointer"
                      title={bookmarked ? 'Saved to this device' : 'Save bookmark locally'}
                    >
                      {bookmarked ? (
                        <BookmarkCheck className="w-4 h-4 text-[#F05138] fill-[#F05138]" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-[#F05138] transition-colors">
                    {res.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-6">
                    {res.description}
                  </p>
                </div>

                {/* Card Footer: Metadata & Action Link */}
                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-400 dark:text-neutral-500">
                    <span>{res.source}</span>
                    <span>·</span>
                    <span>{res.difficulty}</span>
                  </div>

                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F05138] hover:text-[#d9422b] transition-colors"
                  >
                    <span>Open Resource</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
