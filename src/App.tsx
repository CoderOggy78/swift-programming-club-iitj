import React, { useEffect } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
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

// Helper component that automatically scrolls to top on navigation change
function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
    } else {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100)
      }
    }
  }, [pathname, hash])

  return null
}

export function App() {
  return (
    <ThemeProvider>
      <HashRouter>
      <ScrollToTopOnRoute />
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#09090b] text-[#141414] dark:text-[#f4f4f5] transition-colors duration-200">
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

            {/* 404 Catch-All Page */}
            <Route
              path="*"
              element={
                <div className="py-24 px-4 text-center">
                  <EmptyState
                    title="404 — Page Not Found"
                    description="The page or chapter you are looking for does not exist or has been relocated."
                    actionLabel="Return to Home"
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
