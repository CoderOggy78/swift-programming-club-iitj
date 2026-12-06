import React, { useState, useMemo } from 'react'
import { Search, Bookmark, BookmarkCheck, ExternalLink, X } from 'lucide-react'
import { RESOURCES_DATA, RESOURCE_CATEGORIES } from '@/data/resources'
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
      const matchesSearch =
        searchQuery.trim() === '' ||
        res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.category.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory = selectedCategory === 'All' || res.category === selectedCategory
      const matchesDifficulty =
        selectedDifficulty === 'All' ||
        res.difficulty === selectedDifficulty ||
        res.difficulty === 'All Levels'
      const matchesType = selectedType === 'All' || res.type === selectedType
      const matchesBookmark = !onlyBookmarked || isBookmarked(res.id)

      return matchesSearch && matchesCategory && matchesDifficulty && matchesType && matchesBookmark
    }).sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      if (sortBy === 'category') return a.category.localeCompare(b.category)
      return a.source.localeCompare(b.source)
    })
  }, [searchQuery, selectedCategory, selectedDifficulty, selectedType, onlyBookmarked, sortBy, bookmarks])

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
      {/* Header */}
      <header className="space-y-4 max-w-3xl border-b border-[#D9D9D9] dark:border-[#262626] pb-10">
        <p className="section-eyebrow">Verified Documentation & Tools</p>
        <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-black dark:text-white">
          Swift Developer Library
        </h1>
        <p className="text-base text-[#333333] dark:text-[#D4D4D4] leading-relaxed">
          Curated official documentation, interactive tools, API references, and Human Interface Guidelines from Swift.org and Apple Developer.
        </p>
      </header>

      {/* Search & Filter Controls */}
      <div className="p-5 sm:p-6 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-[#0D0D0D] space-y-5">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#777777]" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by title, topic, or keyword (e.g. HIG, SwiftUI, Xcode)..."
              className="w-full pl-10 pr-9 py-2.5 rounded-md bg-white dark:bg-black border border-[#D9D9D9] dark:border-[#262626] text-xs sm:text-sm text-black dark:text-white placeholder-[#777777] focus:outline-none focus:ring-2 focus:ring-[#F05138]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777777] hover:text-black dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setOnlyBookmarked(prev => !prev)}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-md font-mono text-xs border transition-colors cursor-pointer ${
                onlyBookmarked
                  ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white font-semibold'
                  : 'bg-white dark:bg-black border-[#D9D9D9] dark:border-[#262626] text-[#333333] dark:text-[#D4D4D4] hover:border-black dark:hover:border-white'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${onlyBookmarked ? 'text-[#F05138] fill-[#F05138]' : ''}`} />
              <span>Saved ({bookmarks.length})</span>
            </button>

            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as 'title' | 'category' | 'source')}
              aria-label="Sort resources"
              className="px-3 py-2.5 rounded-md bg-white dark:bg-black border border-[#D9D9D9] dark:border-[#262626] text-xs font-mono text-[#333333] dark:text-[#D4D4D4] focus:outline-none cursor-pointer"
            >
              <option value="title">Sort: Title (A-Z)</option>
              <option value="category">Sort: Category</option>
              <option value="source">Sort: Source</option>
            </select>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-2.5 py-1 rounded font-mono text-[11px] transition-colors cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-black dark:bg-white text-white dark:text-black font-semibold'
                : 'bg-white dark:bg-black border border-[#D9D9D9] dark:border-[#262626] text-[#777777] hover:text-black dark:hover:text-white'
            }`}
          >
            All ({RESOURCES_DATA.length})
          </button>
          {RESOURCE_CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded font-mono text-[11px] transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-black dark:bg-white text-white dark:text-black font-semibold'
                  : 'bg-white dark:bg-black border border-[#D9D9D9] dark:border-[#262626] text-[#777777] hover:text-black dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Secondary Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#D9D9D9] dark:border-[#262626] text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5 font-mono text-[#777777]">
              <span>Level:</span>
              {['All', 'Beginner', 'Intermediate', 'Advanced'].map(diff => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`px-1.5 py-0.5 rounded cursor-pointer ${
                    selectedDifficulty === diff
                      ? 'text-[#F05138] font-semibold underline'
                      : 'hover:text-black dark:hover:text-white'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[#777777]">
              <span>Type:</span>
              {['All', 'Documentation', 'Tutorial', 'Guide', 'Book'].map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedType(t)}
                  className={`px-1.5 py-0.5 rounded cursor-pointer ${
                    selectedType === t
                      ? 'text-[#F05138] font-semibold underline'
                      : 'hover:text-black dark:hover:text-white'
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
              className="text-xs font-mono text-[#777777] hover:text-[#F05138] underline cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Resources Grid */}
      {filteredResources.length === 0 ? (
        <EmptyState
          title="No resources match your filters"
          description="Try broadening your search query or reset the active category and level filters."
          actionLabel="View All Resources"
          actionHref="/resources"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredResources.map(res => {
            const bookmarked = isBookmarked(res.id)

            return (
              <div
                key={res.id}
                className="group p-6 rounded-lg border border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-[#0D0D0D] flex flex-col justify-between hover:border-black dark:hover:border-white transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded border border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-black text-[#333333] dark:text-[#D4D4D4]">
                      {res.category}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleBookmark(res.id)}
                      aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark resource'}
                      className="p-1 rounded text-[#777777] hover:text-[#F05138] transition-colors cursor-pointer"
                      title={bookmarked ? 'Saved locally' : 'Save bookmark'}
                    >
                      {bookmarked ? (
                        <BookmarkCheck className="w-4 h-4 text-[#F05138]" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <h2 className="font-mono text-sm font-bold text-black dark:text-white mb-2 group-hover:text-[#F05138] transition-colors">
                    {res.title}
                  </h2>

                  <p className="text-xs text-[#777777] dark:text-[#888888] leading-relaxed mb-6">
                    {res.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D9D9D9] dark:border-[#262626] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-[#777777]">
                    <span>{res.source}</span>
                    <span>·</span>
                    <span>{res.difficulty}</span>
                  </div>

                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-black dark:text-white hover:text-[#F05138] transition-colors"
                  >
                    <span>Open</span>
                    <ExternalLink className="w-3 h-3" />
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
