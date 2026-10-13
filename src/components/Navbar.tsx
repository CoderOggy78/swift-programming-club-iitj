import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, Menu, X, ArrowRight, ExternalLink } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { CommandPalette } from './CommandPalette'
import { HEADER_NAV_ITEMS, MAIN_NAV_ITEMS, CLUB_INFO } from '@/data/navigation'

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Listen for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCommandPaletteOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Detect scroll for border shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? 'bg-white/85 dark:bg-[#09090b]/85 backdrop-blur-md border-b border-neutral-200/80 dark:border-neutral-800 shadow-xs'
            : 'bg-white/60 dark:bg-[#09090b]/60 backdrop-blur-sm border-b border-neutral-200/40 dark:border-neutral-800/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Official Club Brand Mark */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F05138] rounded-lg"
          >
            {/* Authentic Club Logo Icon */}
            <div className="relative w-9 h-9 rounded-xl overflow-hidden shadow-xs border border-neutral-200/80 dark:border-neutral-700/80 group-hover:scale-105 transition-transform duration-200 bg-white">
              <img
                src="./swift-club-logo.png"
                alt="Swift Coding Club IIT Jodhpur"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Typography Branded Heading */}
            <div className="flex flex-col">
              <span className="font-mono text-xs sm:text-sm font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-1 group-hover:text-[#F05138] transition-colors">
                <span>{`{ Swift Coding Club }`}</span>
              </span>
              <span className="text-[10px] font-sans text-neutral-500 dark:text-neutral-400 tracking-wide uppercase font-medium">
                IIT Jodhpur
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5" aria-label="Main Navigation">
            {HEADER_NAV_ITEMS.map(item => {
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`px-3 py-1.5 text-xs lg:text-[13px] font-medium rounded-full transition-all duration-150 ${
                    isActive
                      ? 'text-[#F05138] bg-orange-500/10 font-semibold'
                      : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-neutral-800/80'
                  }`}
                >
                  {item.title}
                </Link>
              )
            })}
          </nav>

          {/* Right Controls: Command Palette Search, Theme Toggle, CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Search Button */}
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              aria-label="Search site (Press Command K)"
              className="flex items-center gap-2 px-2.5 py-1.5 text-xs font-mono text-neutral-500 dark:text-neutral-400 bg-neutral-100/80 dark:bg-neutral-800/80 hover:bg-neutral-200/80 dark:hover:bg-neutral-700/80 rounded-lg border border-neutral-200/60 dark:border-neutral-700/60 transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-neutral-400 dark:text-neutral-500">Search</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 shadow-2xs">
                ⌘K
              </kbd>
            </button>

            {/* Dark/Light Theme Switcher */}
            <ThemeToggle />

            {/* CTA Button */}
            <Link
              to="/resources"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full bg-[#F05138] hover:bg-[#d9422b] text-white shadow-xs hover:shadow-md hover:shadow-orange-500/20 active:scale-95 transition-all duration-150 cursor-pointer"
            >
              <span>Explore Resources</span>
              <ArrowRight className="w-3 h-3" />
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-[#09090b]/95 backdrop-blur-xl px-4 pt-2 pb-6 space-y-1 animate-in slide-in-from-top-2 duration-150">
            <div className="grid grid-cols-2 gap-1.5 py-2">
              {MAIN_NAV_ITEMS.map(item => {
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-orange-500/10 text-[#F05138] font-semibold'
                        : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                    }`}
                  >
                    {item.title}
                  </Link>
                )
              })}
            </div>

            <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800/80 flex flex-col gap-2">
              <Link
                to="/resources"
                className="w-full py-2.5 px-4 rounded-xl text-center text-xs font-semibold bg-[#F05138] text-white flex items-center justify-center gap-1.5"
              >
                <span>Explore Resources</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Global Command Search Dialog */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
    </>
  )
}
