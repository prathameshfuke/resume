import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import LandingPage from './components/LandingPage'
import PortfolioPage from './pages/PortfolioPage'
import Cursor3D from './components/Cursor3D'
import HyperspaceLoader from './components/HyperspaceLoader'
import PageTransition from './components/PageTransition'
import ErrorBoundary from './components/ErrorBoundary'

function CursorWrapper() {
  const location = useLocation()
  if (location.pathname.startsWith('/portfolio')) return null
  return <Cursor3D />
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <LandingPage />
            </PageTransition>
          }
        />
        <Route
          path="/portfolio"
          element={<PortfolioPage />}
        />
        {/* Redirect old routes to consolidated portfolio page */}
        <Route path="/experience" element={<Navigate to="/portfolio#experience" replace />} />
        <Route path="/projects" element={<Navigate to="/portfolio#projects" replace />} />
        <Route path="/skills" element={<Navigate to="/portfolio#skills" replace />} />
        <Route path="/education" element={<Navigate to="/portfolio#education" replace />} />
        <Route path="/achievements" element={<Navigate to="/portfolio#achievements" replace />} />
        <Route path="/open-source" element={<Navigate to="/portfolio#open-source" replace />} />
        <Route path="/interests" element={<Navigate to="/portfolio#interests" replace />} />
        <Route path="/contact" element={<Navigate to="/portfolio#contact" replace />} />
        <Route path="/about" element={<Navigate to="/portfolio" replace />} />
        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  const [showLoader, setShowLoader] = useState(() => {
    // Respect prefers-reduced-motion — skip loader entirely if active
    if (typeof window === 'undefined') return false
    if (window.location.pathname.startsWith('/portfolio')) return false
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return false
    return true
  })

  const handleLoaderComplete = () => {
    setShowLoader(false)
  }

  // During loading, only render the loader — prevents 3D scene HTML portals from bleeding through
  if (showLoader) {
    return <HyperspaceLoader onComplete={handleLoaderComplete} />
  }

  return (
    <MotionConfig reducedMotion="user">
    <Router>
      <ErrorBoundary>
        <CursorWrapper />
        <AnimatedRoutes />
      </ErrorBoundary>
    </Router>
    </MotionConfig>
  )
}

export default App
