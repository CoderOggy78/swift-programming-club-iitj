import { useState, useEffect } from 'react'

const PROGRESS_STORAGE_KEY = 'sdg_learning_progress'
const LEGACY_PROGRESS_KEY = 'scc_learning_progress'

export function useProgress() {
  const [completedModules, setCompletedModules] = useState<string[]>(() => {
    if (typeof window === 'undefined') return []
    try {
      const stored =
        localStorage.getItem(PROGRESS_STORAGE_KEY) || localStorage.getItem(LEGACY_PROGRESS_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(completedModules))
    } catch (e) {
      console.error('Failed to save learning progress', e)
    }
  }, [completedModules])

  const toggleModuleCompletion = (moduleId: string) => {
    setCompletedModules(prev =>
      prev.includes(moduleId) ? prev.filter(id => id !== moduleId) : [...prev, moduleId]
    )
  }

  const isModuleCompleted = (moduleId: string) => completedModules.includes(moduleId)

  return { completedModules, toggleModuleCompletion, isModuleCompleted }
}
