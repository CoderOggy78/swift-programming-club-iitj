import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, Menu, X, ArrowRight } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { CommandPalette } from './CommandPalette'
import { BrandLogo } from './BrandLogo'
import { HEADER_NAV_ITEMS, MAIN_NAV_ITEMS } from '@/data/navigation'

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandPaletteOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-white/92 dark:bg-black/92 backdrop-blur-md border-[#D9D9D9] dark:border-[#262626]'
            : 'bg-white/80 dark:bg-black/80 backdrop-blur-sm border-[#D9D9D9]/70 dark:border-[#262626]/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Approved Swift Bird + SWIFT DEVELOPER GROUP */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F05138] rounded-md py-1"
          >
            <BrandLogo size="md" />
            <div className="flex flex-col leading-none">
              <span className="font-mono text-xs sm:text-[13px] font-semibold text-black dark:text-white">
                Swift Developer Group
              </span>
              <span className="font-mono text-[11px] text-[#777777] dark:text-[#888888] mt-1">
                IIT Jodhpur
              </span>
            </div>
          </Link>

          {/* Center/Right: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
            {HEADER_NAV_ITEMS.map(item => {
              const isActive =
                item.href === '/'
                  ? location.pathname === '/'
                  : location.pathname === item.href ||
                    (item.href === '/team' && location.pathname === '/projects')
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  data-active={isActive}
                  className={`mono-nav-link font-mono text-xs tracking-wide py-1 transition-colors ${
                    isActive
                      ? 'text-black dark:text-white font-semibold'
                      : 'text-[#777777] dark:text-[#888888] hover:text-black dark:hover:text-white'
                  }`}
                >
                  {item.title}
                </Link>
              )
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              aria-label="Search site (Command K)"
              className="flex items-center gap-2 px-2.5 py-1.5 text-xs font-mono text-[#777777] dark:text-[#888888] bg-[#F7F7F7] dark:bg-[#111111] hover:text-black dark:hover:text-white rounded-md border border-[#D9D9D9] dark:border-[#262626] transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="hidden sm:inline-block px-1 py-0.5 text-[10px] font-mono rounded bg-white dark:bg-black border border-[#D9D9D9] dark:border-[#262626]">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-semibold rounded-md bg-black dark:bg-white text-white dark:text-black hover:bg-[#222222] dark:hover:bg-[#E5E5E5] transition-colors cursor-pointer"
            >
              <span>Join the Community</span>
              <ArrowRight className="w-3 h-3" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-md text-[#333333] dark:text-[#D4D4D4] hover:bg-[#F0F0F0] dark:hover:bg-[#161616] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F05138] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#D9D9D9] dark:border-[#262626] bg-white dark:bg-black px-4 pt-3 pb-6 space-y-3">
            <div className="grid grid-cols-2 gap-1.5">
              {MAIN_NAV_ITEMS.map(item => {
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`px-3 py-2.5 rounded-md font-mono text-xs transition-colors border ${
                      isActive
                        ? 'bg-[#F0F0F0] dark:bg-[#161616] border-black dark:border-white text-black dark:text-white font-semibold'
                        : 'border-transparent text-[#333333] dark:text-[#D4D4D4] hover:bg-[#F7F7F7] dark:hover:bg-[#111111]'
                    }`}
                  >
                    {item.title}
                  </Link>
                )
              })}
            </div>

            <div className="pt-3 border-t border-[#D9D9D9] dark:border-[#262626]">
              <Link
                to="/contact"
                className="w-full py-2.5 px-4 rounded-md text-center font-mono text-xs font-semibold bg-black dark:bg-white text-white dark:text-black flex items-center justify-center gap-1.5"
              >
                <span>Join the Community</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </header>

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
    </>
  )
}
