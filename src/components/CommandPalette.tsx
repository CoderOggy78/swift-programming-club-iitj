import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, BookOpen, Layers, ExternalLink, Calendar, Code2, Users, FileText, ArrowRight, CornerDownLeft } from 'lucide-react'
import { MAIN_NAV_ITEMS } from '@/data/navigation'
import { LEARNING_TRACKS } from '@/data/tracks'
import { RESOURCES_DATA } from '@/data/resources'
import { NOTES_DATA } from '@/data/notes'

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

interface CommandItem {
  id: string
  title: string
  subtitle?: string
  category: 'Pages' | 'Tracks' | 'Resources' | 'Notes'
  icon: React.ReactNode
  action: () => void
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50)
      setQuery('')
      setSelectedIndex(0)
    }
  }, [isOpen])

  // Build searchable items list
  const allItems: CommandItem[] = [
    // Pages
    ...MAIN_NAV_ITEMS.map(item => ({
      id: `page-${item.href}`,
      title: item.title,
      subtitle: `Navigate to ${item.title} page`,
      category: 'Pages' as const,
      icon: <ArrowRight className="w-4 h-4 text-neutral-400" />,
      action: () => {
        navigate(item.href)
        onClose()
      },
    })),
    // Learning Tracks
    ...LEARNING_TRACKS.map(track => ({
      id: `track-${track.id}`,
      title: track.title,
      subtitle: `${track.level} · ${track.estimatedHours}`,
      category: 'Tracks' as const,
      icon: <Layers className="w-4 h-4 text-[#F05138]" />,
      action: () => {
        navigate(`/learn#${track.id}`)
        onClose()
      },
    })),
    // Notes
    ...NOTES_DATA.map(note => ({
      id: `note-${note.slug}`,
      title: note.title,
      subtitle: `${note.topic} · ${note.readTime}`,
      category: 'Notes' as const,
      icon: <FileText className="w-4 h-4 text-emerald-500" />,
      action: () => {
        navigate(`/notes?note=${note.slug}`)
        onClose()
      },
    })),
    // Resources
    ...RESOURCES_DATA.slice(0, 8).map(res => ({
      id: `res-${res.id}`,
      title: res.title,
      subtitle: `${res.category} · ${res.source}`,
      category: 'Resources' as const,
      icon: <ExternalLink className="w-4 h-4 text-blue-500" />,
      action: () => {
        window.open(res.url, '_blank', 'noopener,noreferrer')
        onClose()
      },
    })),
  ]

  const filteredItems = query.trim() === ''
    ? allItems.slice(0, 10)
    : allItems.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(query.toLowerCase())) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      )

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  // Keyboard controls
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(prev => (prev < filteredItems.length - 1 ? prev + 1 : prev))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action()
      }
    }
  }

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command search palette"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/50 dark:bg-black/70 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#151518] border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-neutral-200 dark:border-neutral-800 gap-3">
          <Search className="w-4 h-4 text-neutral-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type a command, page, note, or resource..."
            className="w-full bg-transparent text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="p-1 rounded-md text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[360px] overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-sm text-neutral-400 dark:text-neutral-500">
              No results found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <div className="space-y-1">
              {filteredItems.map((item, index) => {
                const isSelected = index === selectedIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-neutral-100 dark:bg-neutral-800/90 text-neutral-900 dark:text-white'
                        : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 shrink-0">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-medium truncate">
                          {item.title}
                        </div>
                        {item.subtitle && (
                          <div className="text-[11px] text-neutral-400 dark:text-neutral-500 truncate">
                            {item.subtitle}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 ml-3">
                      <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded-md bg-neutral-200/60 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-400">
                        {item.category}
                      </span>
                      {isSelected && (
                        <CornerDownLeft className="w-3.5 h-3.5 text-neutral-400" />
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Palette Footer Shortcuts */}
        <div className="px-4 py-2.5 border-t border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#121215] flex items-center justify-between text-[11px] text-neutral-400 dark:text-neutral-500 font-mono">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>esc Close</span>
          </div>
          <div>
            <span>Swift Coding Club · IIT Jodhpur</span>
          </div>
        </div>
      </div>
    </div>
  )
}
