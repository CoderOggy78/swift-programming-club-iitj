import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, Layers, ExternalLink, FileText, ArrowRight, CornerDownLeft } from 'lucide-react'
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
      setTimeout(() => inputRef.current?.focus(), 40)
      setQuery('')
      setSelectedIndex(0)
    }
  }, [isOpen])

  const allItems: CommandItem[] = [
    ...MAIN_NAV_ITEMS.map(item => ({
      id: `page-${item.href}`,
      title: item.title,
      subtitle: `Navigate to ${item.title}`,
      category: 'Pages' as const,
      icon: <ArrowRight className="w-4 h-4 text-[#777777]" />,
      action: () => {
        navigate(item.href)
        onClose()
      },
    })),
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
    ...NOTES_DATA.map(note => ({
      id: `note-${note.slug}`,
      title: note.title,
      subtitle: `${note.topic} · ${note.readTime}`,
      category: 'Notes' as const,
      icon: <FileText className="w-4 h-4 text-[#333333] dark:text-[#D4D4D4]" />,
      action: () => {
        navigate(`/notes?note=${note.slug}`)
        onClose()
      },
    })),
    ...RESOURCES_DATA.slice(0, 8).map(res => ({
      id: `res-${res.id}`,
      title: res.title,
      subtitle: `${res.category} · ${res.source}`,
      category: 'Resources' as const,
      icon: <ExternalLink className="w-4 h-4 text-[#777777]" />,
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
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/50 dark:bg-black/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl bg-white dark:bg-[#0D0D0D] border border-[#D9D9D9] dark:border-[#262626] shadow-lg overflow-hidden"
        onClick={e => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center px-4 py-3.5 border-b border-[#D9D9D9] dark:border-[#262626] gap-3">
          <Search className="w-4 h-4 text-[#777777] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search pages, Swift tracks, notes, or resources..."
            className="w-full bg-transparent text-sm text-black dark:text-white placeholder-[#777777] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="p-1 rounded-md text-[#777777] hover:text-black dark:hover:text-white hover:bg-[#F0F0F0] dark:hover:bg-[#161616] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#777777]">
              No results found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <div className="space-y-0.5">
              {filteredItems.map((item, index) => {
                const isSelected = index === selectedIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#F0F0F0] dark:bg-[#161616] text-black dark:text-white'
                        : 'text-[#333333] dark:text-[#D4D4D4] hover:bg-[#F7F7F7] dark:hover:bg-[#111111]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-1.5 rounded-md bg-[#F7F7F7] dark:bg-black border border-[#D9D9D9] dark:border-[#262626] shrink-0">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-medium truncate">
                          {item.title}
                        </div>
                        {item.subtitle && (
                          <div className="text-[11px] text-[#777777] truncate">
                            {item.subtitle}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 ml-3">
                      <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border border-[#D9D9D9] dark:border-[#262626] text-[#777777]">
                        {item.category}
                      </span>
                      {isSelected && (
                        <CornerDownLeft className="w-3.5 h-3.5 text-[#F05138]" />
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-black flex items-center justify-between text-[11px] text-[#777777] font-mono">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>esc Close</span>
          </div>
          <div>
            <span>Swift Developer Group · IIT Jodhpur</span>
          </div>
        </div>
      </div>
    </div>
  )
}
