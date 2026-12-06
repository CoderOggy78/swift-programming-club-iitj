import { useState, useEffect } from 'react'

const BOOKMARKS_STORAGE_KEY = 'sdg_resource_bookmarks'
const LEGACY_BOOKMARKS_KEY = 'scc_resource_bookmarks'

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    if (typeof window === 'undefined') return []
    try {
      const stored =
        localStorage.getItem(BOOKMARKS_STORAGE_KEY) || localStorage.getItem(LEGACY_BOOKMARKS_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks))
    } catch (e) {
      console.error('Failed to save bookmarks to localStorage', e)
    }
  }, [bookmarks])

  const toggleBookmark = (id: string) => {
    setBookmarks(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  const isBookmarked = (id: string) => bookmarks.includes(id)

  return { bookmarks, toggleBookmark, isBookmarked }
}
