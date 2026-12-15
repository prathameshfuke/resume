import { useState, useCallback } from 'react'
import { IntroContext } from './introContext'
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
  // 'warp' (landing mounted under the opaque intro, warming up its 3D scene) -> 'fade' -> 'done'
  const [phase, setPhase] = useState(() => {
    // Respect prefers-reduced-motion and deep links to the portfolio: no intro.
    if (typeof window === 'undefined') return 'done'
    if (window.location.pathname.startsWith('/portfolio')) return 'done'
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'warp'
  })
  const fade = useCallback(() => setPhase((p) => (p === 'warp' ? 'fade' : p)), [])
  const done = useCallback(() => setPhase('done'), [])

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={phase !== 'warp'}>
        <Router>
          <ErrorBoundary>
            <CursorWrapper />
            <AnimatedRoutes />
          </ErrorBoundary>
        </Router>
      </IntroContext.Provider>
      {phase !== 'done' && <HyperspaceLoader onFade={fade} onDone={done} />}
    </MotionConfig>
  )
}

export default App
