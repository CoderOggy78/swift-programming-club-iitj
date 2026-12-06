import React from 'react'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'

interface ThemeToggleProps {
  className?: string
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className={`inline-flex items-center justify-center p-2 rounded-md border border-[#D9D9D9] dark:border-[#262626] bg-[#F7F7F7] dark:bg-[#111111] text-[#333333] dark:text-[#D4D4D4] hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F05138] cursor-pointer ${className}`}
      title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {theme === 'dark' ? (
        <Sun className="w-3.5 h-3.5" />
      ) : (
        <Moon className="w-3.5 h-3.5" />
      )}
    </button>
  )
}
