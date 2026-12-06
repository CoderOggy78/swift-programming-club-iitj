import React, { useEffect, useRef } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { ThemeProvider } from '@/hooks/useTheme'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { BackToTop } from '@/components/BackToTop'
import { HomePage } from '@/pages/HomePage'
import { AboutPage } from '@/pages/AboutPage'
import { LearnPage } from '@/pages/LearnPage'
import { ResourcesPage } from '@/pages/ResourcesPage'
import { NotesPage } from '@/pages/NotesPage'
import { LecturesPage } from '@/pages/LecturesPage'
import { CertificationsPage } from '@/pages/CertificationsPage'
import { EventsPage } from '@/pages/EventsPage'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { TeamPage } from '@/pages/TeamPage'
import { ContactPage } from '@/pages/ContactPage'
import { EmptyState } from '@/components/EmptyState'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    })
    lenisRef.current = lenis

    let rafId = 0
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!hash) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo(0, 0)
      }
    } else {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: -72 })
          } else {
            el.scrollIntoView({ behavior: 'smooth' })
          }
        }, 80)
      }
    }
  }, [pathname, hash])

  return null
}

export function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <ScrollManager />
        <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white transition-colors duration-200">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/learn" element={<LearnPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/notes" element={<NotesPage />} />
              <Route path="/lectures" element={<LecturesPage />} />
              <Route path="/certifications" element={<CertificationsPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/contact" element={<ContactPage />} />

              <Route
                path="*"
                element={
                  <div className="py-24 px-4 text-center">
                    <EmptyState
                      title="404 — Page not found"
                      description="The page or chapter you are looking for does not exist or has been relocated."
                      actionLabel="Return to home"
                      actionHref="/"
                    />
                  </div>
                }
              />
            </Routes>
          </main>
          <Footer />
          <BackToTop />
        </div>
      </HashRouter>
    </ThemeProvider>
  )
}

export default App
