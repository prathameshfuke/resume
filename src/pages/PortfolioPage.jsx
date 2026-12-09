import { useState, useEffect, useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import RevealText from '../components/RevealText'
import MotionCard from '../components/MotionCard'
import CountUp from '../components/CountUp'
import { resumeData } from '../data/resumeData'
import ProjectDossierDrawer from '../components/ProjectDossierDrawer'
import SGPATrajectoryChart from '../components/SGPATrajectoryChart'
import ProjectLogo from '../components/ProjectLogo'
import ProjectGallery from '../components/ProjectGallery'
import {
  ArrowLeft, ArrowUpRight, ExternalLink, Github, Mail, Phone, MapPin,
  Linkedin, Download, Terminal, Cpu, Database, Layout, Cloud,
  ShieldCheck, Award, Sparkles, ChevronRight, CheckCircle2,
  Copy, Check, GitMerge, FileText, Layers, Grid, List, Trophy, BadgeCheck
} from 'lucide-react'

const NAV_LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' }
]

// Credentials: honors get an icon by kind; certifications are grouped by issuer.
function honorIcon(title) {
  const t = title.toLowerCase()
  if (t.includes('patent')) return FileText
  if (t.includes('codeforces')) return Terminal
  if (t.includes('rank')) return Award
  if (t.includes('award') || t.includes('finalist') || t.includes('vibecon')) return Trophy
  return Sparkles
}

function certIssuer(title) {
  const i = title.indexOf(':')
  return i > 0
    ? { issuer: title.slice(0, i), name: title.slice(i + 1).trim() }
    : { issuer: title.split(' ')[0], name: title }
}

const PROJECT_CATEGORIES = ['All', 'AI/ML', 'Full Stack', 'Research', 'IoT & Hardware']

export default function PortfolioPage() {
  const location = useLocation()
  const [activeSection, setActiveSection] = useState('projects')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeProjectIndex, setActiveProjectIndex] = useState(0)
  const [viewMode, setViewMode] = useState('interactive') // 'interactive', 'catalog' or 'gallery'
  const [selectedProject, setSelectedProject] = useState(null)
  const [isDossierOpen, setIsDossierOpen] = useState(false)
  const [copiedKey, setCopiedKey] = useState(null)
  const [toastMessage, setToastMessage] = useState(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  // Scroll to anchor on load or hash change
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          setActiveSection(id)
        }, 120)
      }
    }
  }, [location.hash])

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-20% 0px -55% 0px' }
    )

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const copyToClipboard = (text, key, message = 'Copied to clipboard') => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setToastMessage(message)
    setTimeout(() => {
      setCopiedKey(null)
      setToastMessage(null)
    }, 2200)
  }

  const openDossier = (project) => {
    setSelectedProject(project)
    setIsDossierOpen(true)
  }

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveSection(id)
    }
  }

  // Filter projects by category
  const filteredProjects = useMemo(() => {
    const list = resumeData.projects || []
    if (selectedCategory === 'All') return list
    if (selectedCategory === 'Full Stack') {
      return list.filter((p) => (p.tags || []).includes('Web Dev'))
    }
    if (selectedCategory === 'IoT & Hardware') {
      return list.filter((p) => (p.tags || []).includes('IoT') || (p.tags || []).includes('Hackathon'))
    }
    return list.filter((p) => (p.tags || []).includes(selectedCategory))
  }, [selectedCategory])

  const activeProject = filteredProjects[activeProjectIndex] || filteredProjects[0]

  return (
    <div className="min-h-screen bg-[#07070a] text-neutral-100 font-sans selection:bg-orange-300 selection:text-neutral-950 relative">

      {/* Black-hole sky: warm glow from above and a sparse starfield. */}
      <div className="pointer-events-none fixed inset-0 z-0 bh-sky" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 z-0 bh-stars" aria-hidden="true" />

      {/* ═══ FLOATING STUDIO NAVIGATION ═══ */}
      {/* Reading progress */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left bg-gradient-to-r from-amber-300 via-orange-400 to-rose-500"
        style={{ scaleX: progress }}
      />
      <header className="sticky top-0 z-40 px-4 sm:px-6 pt-5 pb-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-4 py-2.5 rounded-full bg-[#0c0a0a]/80 border border-white/10 backdrop-blur-xl shadow-2xl">
          
          {/* Left: Return to 3D Orbit Gateway */}
          <Link
            to="/"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/[0.08] transition-colors shrink-0 group cursor-pointer"
          >
            <ArrowLeft size={14} className="text-neutral-400 group-hover:text-white group-hover:-translate-x-0.5 transition-transform" />
            <span className="font-mono text-xs uppercase tracking-wider">3D Orbit</span>
          </Link>

          {/* Center: In-page navigation links */}
          <nav className="hidden md:flex items-center gap-1 text-xs">
            {NAV_LINKS.map(({ id, label }) => {
              const isActive = activeSection === id
              return (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className={`relative px-3.5 py-1.5 rounded-full transition-colors cursor-pointer font-medium ${
                    isActive ? 'text-white' : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-indicator"
                      className="absolute inset-0 rounded-full bg-orange-400/[0.12] border border-orange-300/25 shadow-[0_0_18px_rgba(251,146,60,0.18)] -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {label}
                </button>
              )
            })}
          </nav>

          {/* Right: Direct Resume / CV Action */}
          <div className="flex items-center gap-2">
            <a
              href={resumeData.resumeLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-neutral-950 hover:bg-neutral-200 transition-colors text-xs font-semibold shrink-0 cursor-pointer"
            >
              <Download size={13} />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </header>

      {/* ═══ MAIN STUDIO WORKSPACE ═══ */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-36 flex flex-col gap-28">

        {/* ═══ 1. EDITORIAL HERO SECTION ═══ */}
        <motion.section className="pt-6 sm:pt-12 border-b border-white/10 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8"
          >
            {/* Candidate Identity Title */}
            <div>
              <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.05]">
                <RevealText text={resumeData.name} stagger={0.025} />
              </h1>
              <p className="mt-3 text-xl sm:text-2xl text-neutral-300 font-medium">
                {resumeData.role}
              </p>
            </div>

            {/* Editorial Biography */}
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl font-normal">
              {resumeData.personal?.bio}
            </p>

            {/* High-Status Verified Provenance Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                <span className="text-xs font-mono text-neutral-400 block uppercase tracking-wider">
                  Academic Rank 1
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white"><CountUp to={9.56} decimals={2} /></span>
                  <span className="text-xs text-neutral-400 font-mono">/ 10 CGPA</span>
                </div>
                <span className="text-xs text-neutral-300 block mt-1">
                  MMCOE Pune (2 Consecutive Years)
                </span>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                <span className="text-xs font-mono text-neutral-400 block uppercase tracking-wider">
                  Government Patent
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white"><CountUp to={1} duration={0.8} /></span>
                  <span className="text-xs text-neutral-400 font-mono">Filing</span>
                </div>
                <span className="text-xs text-neutral-300 block mt-1">
                  Govt. of India App. 202621035936
                </span>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                <span className="text-xs font-mono text-neutral-400 block uppercase tracking-wider">
                  Elite Trainee
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white">Top 0.1%</span>
                </div>
                <span className="text-xs text-neutral-300 block mt-1">
                  Amazon ML Summer School 2026
                </span>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                <span className="text-xs font-mono text-neutral-400 block uppercase tracking-wider">
                  Competitive Coding
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white">Specialist</span>
                </div>
                <span className="text-xs text-neutral-300 block mt-1 font-mono">
                  Codeforces: shuracodes
                </span>
              </div>
            </div>

            {/* Quick Action Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {resumeData.personal?.links?.github && (
                <a
                  href={resumeData.personal.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-neutral-200 hover:text-white hover:bg-white/[0.08] transition-colors"
                >
                  <Github size={15} /> GitHub
                </a>
              )}
              {resumeData.personal?.links?.linkedin && (
                <a
                  href={resumeData.personal.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-neutral-200 hover:text-white hover:bg-white/[0.08] transition-colors"
                >
                  <Linkedin size={15} /> LinkedIn
                </a>
              )}
              {resumeData.personal?.links?.gcp && (
                <a
                  href={resumeData.personal.links.gcp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-neutral-200 hover:text-white hover:bg-white/[0.08] transition-colors"
                >
                  <Cloud size={15} /> GCP (47 Skill Badges)
                </a>
              )}
              <button
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-neutral-200 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                <Mail size={15} /> Contact Directly
              </button>
            </div>
          </motion.div>
        </motion.section>

        {/* ═══ 2. FEATURED PROJECTS (INTERACTIVE SHOWCASE) ═══ */}
        <motion.section initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} id="projects" className="scroll-mt-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 warm-rule mb-8">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Featured Projects
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-neutral-400">
                Architectural breakdowns, quantitative benchmarks, and live deployments
              </p>
            </div>

            {/* View Mode Toggle & Category Filters */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center p-1 rounded-lg bg-white/[0.03] border border-white/10">
                <button
                  onClick={() => setViewMode('interactive')}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                    viewMode === 'interactive' ? 'bg-white text-neutral-950 font-bold' : 'text-neutral-400 hover:text-white'
                  }`}
                  aria-label="Interactive showcase view"
                >
                  <Layers size={13} />
                  <span>Showcase</span>
                </button>
                <button
                  onClick={() => setViewMode('catalog')}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                    viewMode === 'catalog' ? 'bg-white text-neutral-950 font-bold' : 'text-neutral-400 hover:text-white'
                  }`}
                  aria-label="Full catalog list view"
                >
                  <List size={13} />
                  <span>List</span>
                </button>
                <button
                  onClick={() => setViewMode('gallery')}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                    viewMode === 'gallery' ? 'bg-white text-neutral-950 font-bold' : 'text-neutral-400 hover:text-white'
                  }`}
                  aria-label="Infinite gallery view"
                >
                  <Grid size={13} />
                  <span>Gallery</span>
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat)
                  setActiveProjectIndex(0)
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-neutral-950 font-semibold'
                    : 'bg-white/[0.02] border border-white/10 text-neutral-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* INTERACTIVE SHOWCASE VIEW */}
          {viewMode === 'interactive' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Project Selector List */}
              <div className="lg:col-span-5 flex flex-col gap-2">
                {filteredProjects.map((project, idx) => {
                  const isSelected = (filteredProjects[activeProjectIndex]?.title || filteredProjects[0]?.title) === project.title
                  return (
                    <button
                      key={project.title}
                      onClick={() => setActiveProjectIndex(idx)}
                      className={`w-full text-left p-4 rounded-xl transition-all border cursor-pointer group ${
                        isSelected
                          ? 'bg-white/[0.06] border-white/25 text-white'
                          : 'bg-transparent border-white/5 text-neutral-400 hover:text-neutral-200 hover:bg-white/[0.02] hover:border-white/10'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                      <ProjectLogo project={project} size={40} className="mt-0.5" />
                      <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                          0{idx + 1}
                        </span>
                        <span className="font-mono text-xs text-neutral-400">
                          {project.year || '2026'}
                        </span>
                      </div>
                      <div className="font-heading text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-white flex items-center justify-between">
                        <span>{project.title}</span>
                        {project.patent && (
                          <span className="px-2 py-0.5 rounded text-xs font-mono bg-amber-500/10 text-amber-300 border border-amber-500/25">
                            Patent
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-400 mt-1 line-clamp-1">
                        {project.subtitle}
                      </p>
                      </div>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Right Column: Active Project Case Study Stage */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  {activeProject && (
                    <motion.div
                      key={activeProject.title}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/15 flex flex-col justify-between gap-6"
                    >
                      <div>
                        {/* Header Row */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                          <div className="flex flex-wrap gap-2">
                            {(activeProject.tags || []).map((t) => (
                              <span key={t} className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-white/[0.05] text-neutral-300 border border-white/10">
                                {t}
                              </span>
                            ))}
                            {activeProject.patent && (
                              <span className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-amber-500/10 text-amber-300 border border-amber-500/25 flex items-center gap-1">
                                <ShieldCheck size={12} /> Patent App. 202621035936
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-xs text-neutral-400">
                            {activeProject.year}
                          </span>
                        </div>

                        {/* Title & Subtitle */}
                        <div className="mt-6 flex items-center gap-4">
                          <ProjectLogo project={activeProject} size={64} />
                          <div>
                          <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                            {activeProject.title}
                          </h3>
                          {activeProject.subtitle && (
                            <p className="text-base text-neutral-300 font-medium mt-1">
                              {activeProject.subtitle}
                            </p>
                          )}
                          </div>
                        </div>

                        {/* Quantitative Benchmarks */}
                        {activeProject.metrics && Object.keys(activeProject.metrics).length > 0 && (
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-6">
                            {Object.entries(activeProject.metrics).map(([key, val]) => (
                              <div key={key} className="p-3 rounded-xl bg-white/[0.02] border border-white/10">
                                <span className="font-mono text-xs text-neutral-400 block uppercase tracking-wider">
                                  {formatMetricKey(key)}
                                </span>
                                <span className="font-mono text-lg font-bold text-white block mt-1">
                                  {val}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Description & Problem Narrative */}
                        <div className="mt-6">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                            System Architecture
                          </h4>
                          <p className="text-base text-neutral-200 leading-relaxed font-normal">
                            {activeProject.description}
                          </p>
                        </div>

                        {/* Technical Implementation Bullets */}
                        {activeProject.details && activeProject.details.length > 0 && (
                          <div className="mt-6">
                            <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                              Engineering Decisions
                            </h4>
                            <ul className="space-y-2.5">
                              {activeProject.details.map((detail, dIdx) => (
                                <li key={dIdx} className="flex gap-2.5 text-sm text-neutral-300 leading-relaxed items-start">
                                  <span className="text-neutral-500 font-mono mt-0.5">•</span>
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Technology Stack Tags */}
                        {activeProject.tech && (
                          <div className="mt-6 pt-5 border-t border-white/10">
                            <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 block mb-2">
                              Technologies
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {activeProject.tech.map((t) => (
                                <span key={t} className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] border border-white/10 text-neutral-300">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Action Row */}
                      <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          {activeProject.demo && (
                            <a
                              href={activeProject.demo}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:underline"
                            >
                              <ExternalLink size={14} /> Live Demo
                            </a>
                          )}
                          {activeProject.github && (
                            <a
                              href={activeProject.github}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-300 hover:text-white"
                            >
                              <Github size={14} /> Repository
                            </a>
                          )}
                        </div>

                        <button
                          onClick={() => openDossier(activeProject)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-neutral-950 hover:bg-neutral-200 transition-colors text-xs font-bold cursor-pointer"
                        >
                          <span>Full Technical Dossier</span>
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* INFINITE GALLERY VIEW */}
          {viewMode === 'gallery' && <ProjectGallery projects={filteredProjects} onOpen={openDossier} />}

          {/* FULL CATALOG LIST VIEW */}
          {viewMode === 'catalog' && (
            <div className="flex flex-col gap-6">
              {filteredProjects.map((project, idx) => (
                <MotionCard index={idx}
                  key={project.title}
                  className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all flex flex-col gap-6"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                    <ProjectLogo project={project} size={52} />
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-mono text-xs text-neutral-400">
                          0{idx + 1}
                        </span>
                        <span className="text-neutral-600">•</span>
                        <span className="font-mono text-xs text-neutral-400">
                          {project.year || '2026'}
                        </span>
                        {project.patent && (
                          <span className="px-2 py-0.5 rounded text-xs font-mono bg-amber-500/10 text-amber-300 border border-amber-500/25">
                            Govt. Patent App.
                          </span>
                        )}
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-white tracking-tight">
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <p className="text-sm text-neutral-300 font-medium mt-1">
                          {project.subtitle}
                        </p>
                      )}
                    </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-medium text-white hover:bg-white/[0.08]"
                        >
                          <ExternalLink size={13} /> Demo
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-medium text-neutral-300 hover:text-white"
                        >
                          <Github size={13} /> Repo
                        </a>
                      )}
                      <button
                        onClick={() => openDossier(project)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-neutral-950 font-bold text-xs hover:bg-neutral-200 cursor-pointer"
                      >
                        <span>Dossier</span>
                        <ChevronRight size={13} />
                      </button>
                    </div>
                  </div>

                  <p className="text-base text-neutral-300 leading-relaxed font-normal">
                    {project.description}
                  </p>

                  {/* Quantitative Metrics */}
                  {project.metrics && Object.keys(project.metrics).length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(project.metrics).map(([key, val]) => (
                        <span key={key} className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] border border-white/10 text-neutral-200">
                          <span className="text-neutral-400 uppercase">{formatMetricKey(key)}:</span>{' '}
                          <span className="font-bold text-white">{val}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Tech stack */}
                  {project.tech && (
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                      {project.tech.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded text-xs font-mono text-neutral-400 bg-white/[0.02]">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </MotionCard>
              ))}
            </div>
          )}
        </motion.section>

        {/* ═══ OPEN SOURCE ═══ */}
        {resumeData.openSource?.length > 0 && (() => {
          const prs = resumeData.openSource.flatMap((p) => p.prs || [])
          const merged = prs.filter((pr) => pr.status === 'merged').length
          return (
            <motion.section initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} id="open-source" className="scroll-mt-28">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 warm-rule mb-8">
                <div>
                  <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Open Source
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-neutral-400">
                    Upstream pull requests to libraries other people depend on
                  </p>
                </div>
                <p className="font-mono text-xs text-neutral-400 shrink-0">
                  {merged} merged · {prs.length} pull requests · {resumeData.openSource.length} projects
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {resumeData.openSource.map((proj) => (
                  <MotionCard as="article" key={proj.title} className="p-5 sm:p-6 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-heading text-lg font-bold text-white">{proj.title}</h3>
                        <p className="text-xs text-neutral-400 mt-0.5">{proj.subtitle}</p>
                      </div>
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${proj.title} repository on GitHub`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-xs font-mono text-neutral-200 hover:text-white shrink-0"
                        >
                          <Github size={12} /> Repo
                        </a>
                      )}
                    </div>
                    <p className="text-sm text-neutral-300 leading-relaxed">{proj.description}</p>
                    {proj.prs?.length > 0 && (
                      <ul className="flex flex-col gap-1.5 pt-3 border-t border-white/10">
                        {proj.prs.map((pr) => (
                          <li key={pr.number}>
                            <a
                              href={pr.url}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-3 px-2 py-1.5 -mx-2 rounded-md hover:bg-white/[0.04] group"
                            >
                              <GitMerge size={14} className={pr.status === 'merged' ? 'text-amber-300' : 'text-neutral-400'} />
                              <span className="font-mono text-xs text-neutral-400 w-12 shrink-0">#{pr.number}</span>
                              <span className="text-sm leading-snug text-neutral-200 group-hover:text-white flex-1 min-w-0">{pr.title}</span>
                              <span className={`px-2 py-0.5 rounded text-[11px] font-mono border shrink-0 ${
                                pr.status === 'merged'
                                  ? 'bg-amber-400/10 text-amber-200 border-amber-400/30'
                                  : 'bg-white/[0.04] text-neutral-300 border-white/15'
                              }`}>
                                {pr.status === 'merged' ? 'Merged' : 'In review'}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </MotionCard>
                ))}
              </div>
            </motion.section>
          )
        })()}

        {/* ═══ 3. WORK EXPERIENCE ═══ */}
        <motion.section initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} id="experience" className="scroll-mt-28">
          <div className="pb-6 warm-rule mb-8">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Work Experience
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-neutral-400">
              Production systems engineering and applied research roles
            </p>
          </div>

          <div className="flex flex-col divide-y divide-white/10">
            {resumeData.experience?.map((exp, i) => (
              <MotionCard index={i} lift={false} key={exp.company + i} className="py-8 first:pt-0 last:pb-0">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-base font-semibold text-white">
                        {exp.company}
                      </span>
                      {exp.companyLocation && (
                        <span className="text-xs font-mono text-neutral-400">
                          ({exp.companyLocation})
                        </span>
                      )}
                      <span className="text-neutral-600">•</span>
                      <div className="flex items-center gap-1 text-xs font-mono text-neutral-400">
                        <MapPin size={12} className="text-neutral-500" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-xs text-neutral-300 bg-white/[0.04] border border-white/10 px-3 py-1 rounded-md">
                      {exp.duration}
                    </span>
                    {exp.active && (
                      <span className="px-2.5 py-1 rounded-md bg-white text-neutral-950 font-bold text-xs font-mono">
                        Active Role
                      </span>
                    )}
                  </div>
                </div>

                {exp.description && (
                  <p className="text-base text-neutral-300 leading-relaxed mb-4 font-normal">
                    {exp.description}
                  </p>
                )}

                {exp.achievements?.length > 0 && (
                  <ul className="space-y-2 mb-5">
                    {exp.achievements.map((ach, j) => (
                      <li key={j} className="flex gap-2.5 text-sm sm:text-base text-neutral-300 leading-relaxed items-start">
                        <span className="text-neutral-500 font-mono mt-1">•</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {exp.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.skills.map((s) => (
                      <span key={s} className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-white/[0.03] border border-white/10 text-neutral-300">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </MotionCard>
            ))}
          </div>
        </motion.section>

        {/* ═══ 4. TECHNICAL SKILLS MATRIX ═══ */}
        <motion.section initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} id="skills" className="scroll-mt-28">
          <div className="pb-6 warm-rule mb-8">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Technical Skills Matrix
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-neutral-400">
              Core competencies, frameworks, and distributed architecture tooling
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* AI / ML */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-4 text-white">
                  <Sparkles size={18} />
                  <h3 className="font-heading text-lg font-bold">AI / ML & Applied Research</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {resumeData.skills?.ai_ml?.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] border border-white/10 text-neutral-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* LLMs & Agents */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-4 text-white">
                  <Terminal size={18} />
                  <h3 className="font-heading text-lg font-bold">LLMs & Agentic Systems</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {resumeData.skills?.llms_agents?.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] border border-white/10 text-neutral-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Backend & Databases */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-4 text-white">
                  <Database size={18} />
                  <h3 className="font-heading text-lg font-bold">Backend & Databases</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {resumeData.skills?.backend_db?.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] border border-white/10 text-neutral-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Frontend */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-4 text-white">
                  <Layout size={18} />
                  <h3 className="font-heading text-lg font-bold">Frontend Engineering</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {resumeData.skills?.frontend?.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] border border-white/10 text-neutral-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Cloud & DevOps */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-4 text-white">
                  <Cloud size={18} />
                  <h3 className="font-heading text-lg font-bold">Cloud & Infrastructure</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {resumeData.skills?.cloud_devops?.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] border border-white/10 text-neutral-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Embedded & Hardware */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-4 text-white">
                  <Cpu size={18} />
                  <h3 className="font-heading text-lg font-bold">Embedded & Hardware</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {resumeData.skills?.embedded?.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] border border-white/10 text-neutral-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Languages Bar */}
          <div className="mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              Primary Programming Languages:
            </span>
            <div className="flex items-center gap-2">
              {resumeData.skills?.languages?.map((lang) => (
                <span key={lang} className="px-3.5 py-1 rounded-md text-xs font-mono font-bold bg-white text-neutral-950">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </motion.section>

        {/* ═══ 5. EDUCATION & SGPA TRAJECTORY ═══ */}
        <motion.section initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} id="education" className="scroll-mt-28">
          <div className="pb-6 warm-rule mb-8">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Education
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-neutral-400">
              University progression, academic distinctions, and semester SGPA trajectory
            </p>
          </div>

          {resumeData.education && (
            <div className="flex flex-col gap-6">
              {/* Undergraduate Degree */}
              <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/15">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div>
                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {resumeData.education.degree?.name}
                    </h3>
                    <p className="text-base sm:text-lg text-white font-medium mt-1">
                      {resumeData.education.degree?.university}
                    </p>
                    {resumeData.education.degree?.affiliation && (
                      <p className="text-sm text-neutral-400 mt-0.5">
                        {resumeData.education.degree.affiliation} • {resumeData.education.degree.location}
                      </p>
                    )}
                  </div>
                  <span className="font-mono text-xs sm:text-sm text-neutral-300 bg-white/[0.04] border border-white/10 px-3.5 py-1.5 rounded-md self-start">
                    {resumeData.education.degree?.year}
                  </span>
                </div>

                {/* CGPA & Academic Rank */}
                <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 block">
                      Cumulative CGPA
                    </span>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
                        {resumeData.education.degree?.cgpa}
                      </span>
                      <span className="text-sm text-neutral-400 font-mono">/ 10.0</span>
                    </div>
                  </div>
                  <div className="sm:border-l sm:border-white/10 sm:pl-6">
                    <span className="text-base text-neutral-200 font-medium leading-relaxed block">
                      {resumeData.education.degree?.highlight}
                    </span>
                  </div>
                </div>

                {/* Mathematical SGPA Chart */}
                {resumeData.education.degree?.semesters && (
                  <SGPATrajectoryChart
                    semesters={resumeData.education.degree.semesters}
                    cgpa={resumeData.education.degree.cgpa}
                  />
                )}
              </div>

              {/* Secondary Education */}
              {resumeData.education.secondary?.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {resumeData.education.secondary.map((sec, i) => (
                    <div key={i} className="p-5 sm:p-6 rounded-xl bg-white/[0.02] border border-white/10 flex justify-between items-start gap-4">
                      <div>
                        <h4 className="text-base font-bold text-white">{sec.name}</h4>
                        <p className="text-sm text-neutral-400 mt-1">{sec.institution}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono text-xl font-bold text-white">{sec.score}</span>
                        <span className="font-mono text-xs text-neutral-400 block mt-0.5">{sec.year}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </motion.section>

        {/* ═══ 6. CREDENTIALS, PATENTS & HONORS ═══ */}
        {(() => {
          const all = resumeData.achievements || []
          const honors = all.filter((a) => a.kind !== 'certification')
          const patent = honors.find((h) => h.title.toLowerCase().includes('patent'))
          const others = honors.filter((h) => h !== patent)
          const groups = []
          for (const c of all.filter((a) => a.kind === 'certification')) {
            const { issuer, name } = certIssuer(c.title)
            let g = groups.find((x) => x.issuer === issuer)
            if (!g) groups.push((g = { issuer, items: [] }))
            g.items.push({ ...c, name })
          }
          const certCount = groups.reduce((n, g) => n + g.items.length, 0)
          return (
        <motion.section initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} id="credentials" className="scroll-mt-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 warm-rule mb-10">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Honors & Credentials
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-neutral-400">
                Awards, a government patent filing, and verifiable certifications
              </p>
            </div>
            <p className="font-mono text-xs text-neutral-400 shrink-0">
              {honors.length} honors · {certCount} certifications
            </p>
          </div>

          {/* Honors */}
          <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-orange-300/80 mb-4">Honors</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {patent && (
              <MotionCard
                index={0}
                className="sm:col-span-2 lg:col-span-1 lg:row-span-2 p-6 sm:p-7 rounded-2xl border border-orange-300/25 bg-gradient-to-br from-orange-500/[0.10] via-amber-500/[0.03] to-transparent flex flex-col justify-between gap-6 overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-orange-400/20 blur-3xl"
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-orange-200">
                    <FileText size={13} /> Government of India
                  </span>
                  <h4 className="mt-4 font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                    {patent.title}
                  </h4>
                  <p className="mt-3 text-sm sm:text-base text-neutral-300 leading-relaxed">{patent.description}</p>
                </div>
                <span className="relative font-mono text-xs text-orange-200/80">{patent.year}</span>
              </MotionCard>
            )}
            {others.map((h, i) => {
              const Icon = honorIcon(h.title)
              return (
                <MotionCard
                  key={h.title}
                  index={i + 1}
                  className="p-5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-orange-300/25 transition-colors flex gap-4"
                >
                  <span className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-orange-400/[0.08] border border-orange-300/20 text-orange-200">
                    <Icon size={17} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="text-[15px] font-semibold text-white leading-snug">{h.title}</h4>
                      <span className="font-mono text-[11px] text-neutral-500 shrink-0">{h.year}</span>
                    </div>
                    <p className="mt-1 text-sm text-neutral-400 leading-relaxed">{h.description}</p>
                  </div>
                </MotionCard>
              )
            })}
          </div>

          {/* Certifications, grouped by issuer */}
          <h3 className="mt-14 font-mono text-[11px] uppercase tracking-[0.25em] text-orange-300/80 mb-4">Certifications</h3>
          <div className="columns-1 md:columns-2 gap-4">
            {groups.map((g, gi) => (
              <MotionCard
                key={g.issuer}
                index={gi}
                lift={false}
                className="rounded-xl bg-white/[0.02] border border-white/10 overflow-hidden break-inside-avoid mb-4"
              >
                <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-white/[0.015]">
                  <span className="flex items-center gap-2 text-sm font-semibold text-white">
                    <BadgeCheck size={16} className="text-orange-300" /> {g.issuer}
                  </span>
                  <span className="font-mono text-[11px] text-neutral-500">{g.items.length}</span>
                </div>
                <ul className="divide-y divide-white/[0.06]">
                  {g.items.map((c) => (
                    <li key={c.title} className="flex items-center justify-between gap-4 px-5 py-3.5">
                      <div className="min-w-0">
                        <p className="text-sm text-neutral-100 leading-snug">{c.name}</p>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          {c.description.startsWith('Verified credential')
                            ? (c.description.includes('beta') ? 'Beta · ' : '')
                            : `${c.description} · `}
                          <span className="font-mono">{c.year}</span>
                        </p>
                      </div>
                      {c.verifyLink && (
                        <a
                          href={c.verifyLink}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Verify ${c.name}`}
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono text-orange-200 border border-orange-300/25 hover:bg-orange-400/10 hover:border-orange-300/50 transition-colors"
                        >
                          Verify <ArrowUpRight size={11} />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </MotionCard>
            ))}
          </div>
        </motion.section>
          )
        })()}

        {/* ═══ 7. CONTACT & OUTREACH ═══ */}
        <motion.section initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} id="contact" className="scroll-mt-28">
          <div className="p-8 sm:p-12 rounded-2xl bg-white/[0.03] border border-white/15">
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Let's connect.
            </h2>
            <p className="text-base sm:text-lg text-neutral-300 mt-3 mb-8 leading-relaxed max-w-2xl font-normal">
              {resumeData.contact?.availability || 'Open for high-impact AI/ML engineering, research roles, and systems architecture collaborations.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Email */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between group">
                <a
                  href={`mailto:${resumeData.contact?.email}`}
                  className="flex items-center gap-3 text-sm sm:text-base text-neutral-200 group-hover:text-white transition-colors truncate"
                >
                  <Mail size={18} className="text-white shrink-0" />
                  <span className="truncate font-medium">{resumeData.contact?.email}</span>
                </a>
                <button
                  onClick={() => copyToClipboard(resumeData.contact?.email, 'email', 'Copied email')}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  {copiedKey === 'email' ? <Check size={16} className="text-white" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Phone */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between group">
                <a
                  href={`tel:${resumeData.contact?.phone}`}
                  className="flex items-center gap-3 text-sm sm:text-base text-neutral-200 group-hover:text-white transition-colors"
                >
                  <Phone size={18} className="text-white shrink-0" />
                  <span className="font-mono text-sm">{resumeData.contact?.phone}</span>
                </a>
                <button
                  onClick={() => copyToClipboard(resumeData.contact?.phone, 'phone', 'Copied phone number')}
                  aria-label="Copy phone number"
                  className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  {copiedKey === 'phone' ? <Check size={16} className="text-white" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Location */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-center gap-3 text-sm sm:text-base text-neutral-300">
                <MapPin size={18} className="text-neutral-400 shrink-0" />
                <span>{resumeData.contact?.location}</span>
              </div>

              {/* LinkedIn */}
              {resumeData.contact?.links?.linkedin && (
                <a
                  href={resumeData.contact.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/25 flex items-center justify-between text-sm sm:text-base text-neutral-200 hover:text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin size={18} className="text-neutral-400 shrink-0" />
                    <span>LinkedIn Profile</span>
                  </div>
                  <ArrowUpRight size={16} className="text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              )}
            </div>
          </div>
        </motion.section>
      </main>

      {/* ═══ FOOTER ═══ */}
      <footer className="border-t border-white/10 py-10 bg-[#050609] relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-xs text-neutral-400 uppercase tracking-wider">
            {resumeData.name} • {new Date().getFullYear()}
          </span>

          <div className="flex items-center gap-4 text-xs font-mono text-neutral-400">
            <span>October 2026</span>
            <span>•</span>
            <Link to="/" className="text-neutral-300 hover:text-white transition-colors cursor-pointer">
              Return to 3D Orbit Gateway
            </Link>
          </div>
        </div>
      </footer>

      {/* ═══ SLIDE-OUT TECHNICAL DOSSIER DRAWER ═══ */}
      <ProjectDossierDrawer
        project={selectedProject}
        isOpen={isDossierOpen}
        onClose={() => setIsDossierOpen(false)}
      />

      {/* ═══ TOAST NOTIFICATION ═══ */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-white text-neutral-950 font-sans text-xs font-semibold shadow-2xl flex items-center gap-2"
          >
            <Check size={14} />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function formatMetricKey(key) {
  const map = {
    precision: 'Precision',
    recall: 'Recall',
    rings: 'Fraud Rings',
    accuracy: 'Accuracy',
    rSquared: 'R² Score',
    reviewTime: 'Review Time',
    sharpe: 'Sharpe Ratio',
    pnlImprovement: 'PnL Delta',
    ocrAccuracy: 'OCR Accuracy',
    noiseReduction: 'Noise Reduction',
    falseAlerts: 'False Alerts',
    inferenceTime: 'Inference',
    tools: 'MCP Tools',
    responseTime: 'Response Time',
    award: 'Award'
  }
  return map[key] || key
}
