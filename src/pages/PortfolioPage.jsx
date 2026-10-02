import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { resumeData } from '../data/resumeData'
import SpotlightCard from '../components/SpotlightCard'
import ProjectDossierDrawer from '../components/ProjectDossierDrawer'
import SGPATrajectoryChart from '../components/SGPATrajectoryChart'
import {
  ArgusGraphVisual,
  AgeWellTelemetryVisual,
  ScoreSightTacticalVisual,
  TenderExtractPipelineVisual,
  LExecLOBVisual
} from '../components/ProjectTelemetryVisuals'
import {
  ArrowLeft, ExternalLink, Github, Mail, Phone, MapPin,
  Linkedin, Download, Terminal, Cpu, Database, Layout, Cloud,
  ShieldCheck, Award, Sparkles, ChevronRight, CheckCircle2,
  ArrowUpRight, Copy, Check, GitPullRequest, GitMerge,
  FileText, Activity, Layers, Code, Zap, Globe
} from 'lucide-react'

const SECTIONS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Credentials' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'contact', label: 'Connect' }
]

const FILTER_TAGS = ['All', 'AI/ML', 'Web Dev', 'Research', 'Open Source', 'Hackathon', 'IoT']

function getCompanyBadge(company = '') {
  const c = company.toLowerCase()
  if (c.includes('voxai')) {
    return { initials: 'VX', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-[#00f59b]' }
  }
  if (c.includes('agewell')) {
    return { initials: 'AW', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-[#00f59b]' }
  }
  if (c.includes('kraftbase')) {
    return { initials: 'KB', bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-300' }
  }
  if (c.includes('infosys')) {
    return { initials: 'IS', bg: 'bg-sky-500/10', border: 'border-sky-500/30', text: 'text-sky-300' }
  }
  if (c.includes('multiverz')) {
    return { initials: 'MZ', bg: 'bg-indigo-500/10', border: 'border-indigo-500/30', text: 'text-indigo-300' }
  }
  if (c.includes('nelviq')) {
    return { initials: 'NQ', bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-300' }
  }
  if (c.includes('ruvah')) {
    return { initials: 'RV', bg: 'bg-rose-500/10', border: 'border-rose-500/30', text: 'text-rose-300' }
  }
  if (c.includes('iucaa')) {
    return { initials: 'IU', bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-300' }
  }
  const initials = company.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase() || 'SYS'
  return { initials, bg: 'bg-white/[0.04]', border: 'border-white/10', text: 'text-neutral-200' }
}

/* ── Section Heading Component with clean typography ── */
function SectionHeader({ id, title, count, description }) {
  return (
    <div id={id} className="scroll-mt-28 mb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {title}
            </h2>
            {count != null && (
              <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-neutral-400">
                {count}
              </span>
            )}
          </div>
          {description && (
            <p className="mt-1.5 text-sm text-neutral-400 font-sans">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default function PortfolioPage() {
  const location = useLocation()
  const [activeSection, setActiveSection] = useState('experience')
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [isDossierOpen, setIsDossierOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState(null)
  const [copiedKey, setCopiedKey] = useState(null)
  const [cursorPos, setCursorPos] = useState({ x: -1000, y: -1000 })
  const containerRef = useRef(null)

  // Track cursor for page-wide ambient lighting
  useEffect(() => {
    const handlePointerMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  // Smooth scroll to hash on initial load or route transition
  useEffect(() => {
    const hash = location.hash?.substring(1)
    if (hash) {
      const timer = setTimeout(() => {
        const el = document.getElementById(hash)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          setActiveSection(hash)
        }
      }, 150)
      return () => clearTimeout(timer)
    }
  }, [location])

  // Active section observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    )

    SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveSection(id)
    }
  }, [])

  const openDossier = (project) => {
    setSelectedProject(project)
    setIsDossierOpen(true)
  }

  const copyToClipboard = (text, key, message = 'Copied to clipboard') => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setToastMessage(message)
    setTimeout(() => {
      setCopiedKey(null)
      setToastMessage(null)
    }, 2400)
  }

  const filteredProjects = resumeData.projects?.filter((p) => {
    if (activeFilter === 'All') return true
    return (p.tags || []).includes(activeFilter)
  }) || []

  return (
    <div className="cyber-page min-h-screen bg-[#060709] text-neutral-100 font-sans selection:bg-[#00f59b]/25 selection:text-white relative overflow-x-hidden">

      {/* Dynamic Cursor Ambient Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 opacity-60"
        style={{
          background: `radial-gradient(800px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(129, 140, 248, 0.04), transparent 60%)`
        }}
        aria-hidden="true"
      />

      {/* Subtle Architectural Grid Lines */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}
        aria-hidden="true"
      />

      {/* ═══ FLOATING LUXURY NAVBAR ═══ */}
      <header className="sticky top-0 z-40 px-4 sm:px-6 pt-4 pb-2">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 p-2 rounded-2xl bg-[#090a0f]/85 border border-white/[0.08] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.6)]">

          {/* Left: 3D Orbit Gateway Return */}
          <Link
            to="/"
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-neutral-300 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-all text-xs font-medium group cursor-pointer shrink-0"
          >
            <ArrowLeft size={14} className="text-neutral-400 group-hover:text-[#00f59b] group-hover:-translate-x-0.5 transition-all" />
            <span className="font-mono uppercase tracking-wider text-xs hidden sm:inline">
              3D Orbit
            </span>
          </Link>

          {/* Center: Desktop Navigation with Spring Layout Pill */}
          <nav className="hidden lg:flex items-center gap-1 relative">
            {SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id
              return (
                <button
                  key={sec.id}
                  onClick={() => scrollTo(sec.id)}
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-white font-semibold' : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-pill"
                      className="absolute inset-0 rounded-xl bg-white/[0.1] border border-white/[0.15] shadow-sm -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {sec.label}
                </button>
              )
            })}
          </nav>

          {/* Right: Active Role & CV Download */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Live Role Chip */}
            <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono font-medium text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b] shadow-[0_0_8px_#00f59b] animate-pulse" />
              <span>VENXR • PUNE</span>
            </div>

            {/* View CV Primary Action */}
            {resumeData.resumeLink && (
              <a
                href={resumeData.resumeLink}
                target="_blank"
                rel="noreferrer"
                className="relative overflow-hidden inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#00f59b] text-neutral-950 font-bold text-xs sm:text-sm hover:bg-[#22ffad] transition-all shadow-[0_0_18px_rgba(0,245,155,0.25)] hover:shadow-[0_0_26px_rgba(0,245,155,0.4)] group"
              >
                {/* Animated shimmer sheen */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
                <Download size={14} className="shrink-0" />
                <span>View CV</span>
              </a>
            )}
          </div>
        </div>

        {/* Mobile Horizontal Navigation Strip */}
        <div className="flex lg:hidden overflow-x-auto max-w-6xl mx-auto mt-2 px-2 py-1.5 gap-1.5 custom-scrollbar">
          {SECTIONS.map((sec) => (
            <button
              key={sec.id}
              onClick={() => scrollTo(sec.id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                activeSection === sec.id
                  ? 'bg-white/10 text-white font-semibold border border-white/10'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </div>
      </header>

      {/* ═══ HERO / CANDIDATE IDENTITY ═══ */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-16 md:pt-24 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Status Capsule */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-neutral-300 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b] shadow-[0_0_8px_#00f59b]" />
            <span>FULL STACK DEVELOPER INTERN & AI/ML SYSTEMS ENGINEER</span>
          </div>

          {/* Candidate Name in Syne Display */}
          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.08] max-w-4xl">
            {resumeData.name}
          </h1>

          {/* Role Headline */}
          <p className="mt-4 text-lg sm:text-xl md:text-2xl text-neutral-300 font-medium tracking-normal">
            {resumeData.role}
          </p>

          {/* Editorial Bio */}
          <p className="mt-6 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl font-normal">
            {resumeData.personal?.bio}
          </p>

          {/* Quick Links & Verifiable Credentials Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {resumeData.personal?.links?.github && (
              <a
                href={resumeData.personal.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs sm:text-sm font-medium text-neutral-200 hover:text-white hover:bg-white/[0.06] hover:border-white/20 transition-all"
              >
                <Github size={15} /> GitHub
              </a>
            )}
            {resumeData.personal?.links?.linkedin && (
              <a
                href={resumeData.personal.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs sm:text-sm font-medium text-neutral-200 hover:text-white hover:bg-white/[0.06] hover:border-white/20 transition-all"
              >
                <Linkedin size={15} /> LinkedIn
              </a>
            )}
            {resumeData.personal?.links?.codeforces && (
              <a
                href={resumeData.personal.links.codeforces}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs sm:text-sm font-mono text-neutral-300 hover:text-white hover:bg-white/[0.06] hover:border-white/20 transition-all"
              >
                Codeforces <span className="text-[#00f59b] font-semibold">Specialist</span>
              </a>
            )}
            {resumeData.personal?.links?.gcp && (
              <a
                href={resumeData.personal.links.gcp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs sm:text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/[0.06] hover:border-white/20 transition-all"
              >
                <Cloud size={15} className="text-[#00f59b]" /> GCP (47 Badges)
              </a>
            )}
          </div>

          {/* Architectural Signal Deck: Key Impact Numbers */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/[0.08]">
            <SpotlightCard className="p-5" borderGlowColor="rgba(0, 245, 155, 0.25)">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                Academic Distinction
              </span>
              <div className="flex items-baseline gap-1 mt-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#00f59b]">9.56</span>
                <span className="text-xs text-neutral-400 font-mono">/ 10 CGPA</span>
              </div>
              <span className="text-xs text-neutral-300 block mt-2 font-medium">
                Academic Rank 1, MMCOE (2 Years)
              </span>
            </SpotlightCard>

            <SpotlightCard className="p-5" borderGlowColor="rgba(255, 255, 255, 0.18)">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                Production Experience
              </span>
              <div className="flex items-baseline gap-1 mt-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-white">~1.2</span>
                <span className="text-xs text-neutral-400 font-mono">years</span>
              </div>
              <span className="text-xs text-neutral-300 block mt-2 font-medium">
                Production AI & Research Systems
              </span>
            </SpotlightCard>

            <SpotlightCard className="p-5" borderGlowColor="rgba(251, 191, 36, 0.3)">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                Intellectual Property
              </span>
              <div className="flex items-baseline gap-1 mt-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-amber-300">1</span>
                <span className="text-xs text-neutral-400 font-mono">Patent</span>
              </div>
              <span className="text-xs text-neutral-300 block mt-2 font-medium">
                Govt. of India App. 202621035936
              </span>
            </SpotlightCard>

            <SpotlightCard className="p-5" borderGlowColor="rgba(0, 245, 155, 0.25)">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                Elite Selection
              </span>
              <div className="flex items-baseline gap-1 mt-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#00f59b]">Top 0.1%</span>
              </div>
              <span className="text-xs text-neutral-300 block mt-2 font-medium">
                Amazon ML Summer School Trainee
              </span>
            </SpotlightCard>
          </div>
        </motion.div>
      </section>

      {/* ═══ MAIN SECTIONS ═══ */}
      <main ref={containerRef} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-40 flex flex-col gap-32">

        {/* ═══ WORK EXPERIENCE (CINEMATIC TIMELINE) ═══ */}
        <section>
          <SectionHeader
            id="experience"
            title="Work Experience"
            count={resumeData.experience?.length}
            description="Production Systems Engineering & Applied Research Internships"
          />

          <div className="relative border-l border-white/[0.08] ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-10">
            {/* Glowing animated line pulse */}
            <div className="absolute top-0 bottom-0 -left-[1px] w-[2px] bg-gradient-to-b from-[#00f59b] via-white/20 to-transparent pointer-events-none" />

            {resumeData.experience?.map((exp, i) => {
              const badge = getCompanyBadge(exp.company)
              return (
                <motion.div
                  key={exp.company + i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="relative"
                >
                  {/* Timeline Node Marker */}
                  <div className="absolute -left-[31px] sm:-left-[47px] top-6 w-3 h-3 rounded-full bg-[#060709] border-2 border-white/20 flex items-center justify-center">
                    {exp.active ? (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b] shadow-[0_0_8px_#00f59b] animate-ping" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                    )}
                  </div>

                  {/* Role Card with Spotlight Lighting */}
                  <SpotlightCard className="p-6 sm:p-8" borderGlowColor={exp.active ? 'rgba(0, 245, 155, 0.3)' : 'rgba(255, 255, 255, 0.12)'}>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                      <div className="flex items-start gap-3.5">
                        <div className={`w-12 h-12 rounded-xl ${badge.bg} border ${badge.border} flex items-center justify-center shrink-0 font-mono font-bold text-sm tracking-wider ${badge.text} shadow-[0_4px_16px_rgba(0,0,0,0.4)] mt-0.5`}>
                          {badge.initials}
                        </div>
                        <div>
                          <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                            {exp.role}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span className="text-base sm:text-lg font-semibold text-[#00f59b]">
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
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                        <span className="font-mono text-xs text-neutral-300 bg-white/[0.04] border border-white/10 px-3 py-1 rounded-xl">
                          {exp.duration}
                        </span>
                        {exp.active && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono font-semibold text-[#00f59b]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b] animate-pulse" />
                            ACTIVE ROLE
                          </span>
                        )}
                      </div>
                    </div>

                  {/* Summary Description */}
                  {exp.description && (
                    <p className="text-base text-neutral-200 leading-relaxed mb-5 font-normal">
                      {exp.description}
                    </p>
                  )}

                  {/* Verifiable Impact & Achievements */}
                  {exp.achievements?.length > 0 && (
                    <ul className="space-y-3 mb-6">
                      {exp.achievements.map((ach, j) => (
                        <li key={j} className="flex gap-3 text-sm sm:text-base text-neutral-200 leading-relaxed items-start">
                          <CheckCircle2 size={17} className="text-[#00f59b] shrink-0 mt-1" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Technical Stack Tags */}
                  {exp.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-5 border-t border-white/[0.06]">
                      {exp.skills.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.03] border border-white/[0.08] text-neutral-300 hover:text-white hover:border-white/20 transition-colors"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </SpotlightCard>
              </motion.div>
            )})}
          </div>
        </section>

        {/* ═══ FEATURED PROJECTS ═══ */}
        <section>
          <SectionHeader
            id="projects"
            title="Featured Projects"
            count={resumeData.projects?.length}
            description="System Architectures, Quantitative Benchmarks & Live Deployments"
          />

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter projects by category">
            {FILTER_TAGS.map((tag) => {
              const isActive = activeFilter === tag
              return (
                <button
                  key={tag}
                  onClick={() => setActiveFilter(tag)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-neutral-950 font-bold' : 'text-neutral-400 hover:text-white bg-white/[0.03] border border-white/[0.08]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="project-filter-pill"
                      className="absolute inset-0 rounded-full bg-[#00f59b] shadow-[0_0_14px_rgba(0,245,155,0.4)] -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    />
                  )}
                  {tag}
                </button>
              )
            })}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="h-full"
              >
                <SpotlightCard
                  className="p-6 sm:p-7 flex flex-col justify-between h-full group"
                  borderGlowColor={project.patent ? 'rgba(251, 191, 36, 0.3)' : 'rgba(0, 245, 155, 0.25)'}
                >
                  <div>
                    {/* Top Meta Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap gap-1.5">
                        {(project.tags || []).map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/[0.04] text-neutral-300 border border-white/10"
                          >
                            {t}
                          </span>
                        ))}
                        {project.patent && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/25 flex items-center gap-1">
                            <ShieldCheck size={11} /> Patent App.
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs text-neutral-400 bg-white/[0.04] px-2.5 py-0.5 rounded-lg border border-white/10">
                        {project.year || '2026'}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-[#00f59b] transition-colors flex items-center justify-between">
                      <span>{project.title}</span>
                      <ArrowUpRight size={18} className="text-neutral-500 group-hover:text-[#00f59b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </h3>
                    {project.subtitle && (
                      <p className="text-sm sm:text-base text-neutral-400 font-medium mt-1">
                        {project.subtitle}
                      </p>
                    )}

                    {/* Quantitative Metrics Chips */}
                    {project.metrics && Object.keys(project.metrics).length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {Object.entries(project.metrics).map(([key, val]) => (
                          <div
                            key={key}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#00f59b]/[0.08] border border-[#00f59b]/25 text-[#00f59b] font-mono text-xs font-semibold"
                          >
                            <span className="text-neutral-400 font-normal uppercase text-xs">
                              {formatMetricKey(key)}:
                            </span>
                            <span>{val}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Dynamic Bespoke Visual Telemetry for Flagship Projects */}
                    {project.title === 'ARGUS' && <ArgusGraphVisual />}
                    {project.title === 'AgeWell' && <AgeWellTelemetryVisual />}
                    {project.title === 'ScoreSight' && <ScoreSightTacticalVisual />}
                    {project.title === 'TenderExtractPro' && <TenderExtractPipelineVisual />}
                    {project.title === 'L-EXEC' && <LExecLOBVisual />}

                    {/* Description */}
                    <p className="mt-4 text-base text-neutral-200 leading-relaxed font-normal">
                      {project.description}
                    </p>

                    {/* Top Architectural Details */}
                    {project.details && project.details.length > 0 && (
                      <ul className="mt-4 space-y-2 text-sm text-neutral-300">
                        {project.details.slice(0, 2).map((detail, dIdx) => (
                          <li key={dIdx} className="flex gap-2 items-start">
                            <span className="text-[#00f59b] font-mono font-bold mt-0.5">•</span>
                            <span className="leading-relaxed">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Card Bottom: Tech Pills & Actions */}
                  <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-col gap-4">
                    {/* Tech Badges */}
                    {project.tech && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-lg text-xs font-mono bg-white/[0.03] border border-white/[0.08] text-neutral-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Action Row */}
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-3">
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00f59b] hover:underline"
                          >
                            <ExternalLink size={13} /> Demo
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-300 hover:text-white"
                          >
                            <Github size={13} /> Repo
                          </a>
                        )}
                        {project.patent && (
                          <span className="inline-flex items-center gap-1 text-xs font-mono text-amber-300">
                            <ShieldCheck size={13} /> Patent App.
                          </span>
                        )}
                      </div>

                      {/* View Dossier Button */}
                      <button
                        onClick={() => openDossier(project)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#00f59b]/40 hover:bg-[#00f59b]/10 hover:text-[#00f59b] text-neutral-200 text-xs font-semibold transition-all cursor-pointer group/btn"
                      >
                        <span>View Dossier</span>
                        <ChevronRight size={13} className="group-hover/btn:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ═══ TECHNICAL SKILLS MATRIX ═══ */}
        <section>
          <SectionHeader
            id="skills"
            title="Technical Skills Matrix"
            description="Core Competencies, Applied Frameworks & Distributed Infrastructure"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1. AI / ML */}
            <SpotlightCard className="p-6 flex flex-col justify-between" borderGlowColor="rgba(255, 255, 255, 0.15)">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="p-2 rounded-xl bg-white/[0.04] text-white">
                    <Sparkles size={18} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    AI / ML & Applied Research
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills?.ai_ml?.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.03] border border-white/[0.08] text-neutral-200 hover:border-white/20 transition-colors"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* 2. LLMs & Agentic Systems */}
            <SpotlightCard className="p-6 flex flex-col justify-between" borderGlowColor="rgba(0, 245, 155, 0.25)">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-[#00f59b]">
                    <Terminal size={18} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    LLMs & Agentic Architectures
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills?.llms_agents?.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.03] border border-white/[0.08] text-neutral-200 hover:border-white/20 transition-colors"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* 3. Backend & Databases */}
            <SpotlightCard className="p-6 flex flex-col justify-between" borderGlowColor="rgba(255, 255, 255, 0.15)">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="p-2 rounded-xl bg-white/[0.04] text-[#00f59b]">
                    <Database size={18} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    Backend & Databases
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills?.backend_db?.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.03] border border-white/[0.08] text-neutral-200 hover:border-white/20 transition-colors"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* 4. Frontend Engineering */}
            <SpotlightCard className="p-6 flex flex-col justify-between" borderGlowColor="rgba(168, 85, 247, 0.25)">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
                    <Layout size={18} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    Frontend Engineering
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills?.frontend?.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.03] border border-white/[0.08] text-neutral-200 hover:border-white/20 transition-colors"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* 5. Cloud & Infrastructure */}
            <SpotlightCard className="p-6 flex flex-col justify-between" borderGlowColor="rgba(56, 189, 248, 0.25)">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
                    <Cloud size={18} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    Cloud & DevOps
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills?.cloud_devops?.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.03] border border-white/[0.08] text-neutral-200 hover:border-white/20 transition-colors"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* 6. Embedded & Hardware */}
            <SpotlightCard className="p-6 flex flex-col justify-between" borderGlowColor="rgba(251, 191, 36, 0.25)">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="p-2 rounded-xl bg-amber-500/10 text-amber-300">
                    <Cpu size={18} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    Embedded Systems & Hardware
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills?.embedded?.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.03] border border-white/[0.08] text-neutral-200 hover:border-white/20 transition-colors"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Primary Programming Languages Bar */}
          <div className="mt-6 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
            <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
              Primary Programming Languages:
            </span>
            <div className="flex items-center gap-2">
              {resumeData.skills?.languages?.map((lang) => (
                <span
                  key={lang}
                  className="px-3.5 py-1 rounded-lg text-xs font-mono font-semibold bg-[#00f59b]/10 border border-[#00f59b]/30 text-[#00f59b]"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EDUCATION & SGPA VISUALIZATION ═══ */}
        <section>
          <SectionHeader
            id="education"
            title="Education"
            description="University Progression, Rigorous Coursework & Semester-Wise SGPA Trajectory"
          />

          {resumeData.education && (
            <div className="flex flex-col gap-6">
              {/* Undergraduate Degree Card */}
              <SpotlightCard className="p-6 sm:p-8" borderGlowColor="rgba(0, 245, 155, 0.25)">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-neutral-300 text-xs font-medium mb-3">
                      <span>Undergraduate Degree</span>
                    </div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {resumeData.education.degree?.name}
                    </h3>
                    <p className="text-base sm:text-lg text-[#00f59b] font-semibold mt-1">
                      {resumeData.education.degree?.university}
                    </p>
                    {resumeData.education.degree?.affiliation && (
                      <p className="text-sm text-neutral-400 mt-1 font-sans">
                        {resumeData.education.degree.affiliation} • {resumeData.education.degree.location}
                      </p>
                    )}
                  </div>
                  <div className="shrink-0">
                    <span className="font-mono text-xs sm:text-sm text-neutral-300 bg-white/[0.04] border border-white/10 px-3.5 py-1.5 rounded-xl">
                      {resumeData.education.degree?.year}
                    </span>
                  </div>
                </div>

                {/* CGPA & Academic Rank Distinction */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-6 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] mb-8">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 block">
                      Cumulative CGPA
                    </span>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#00f59b]">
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

                {/* Interactive SGPA Progression Visualization */}
                {resumeData.education.degree?.semesters && (
                  <SGPATrajectoryChart
                    semesters={resumeData.education.degree.semesters}
                    cgpa={resumeData.education.degree.cgpa}
                  />
                )}
              </SpotlightCard>

              {/* Secondary Education */}
              {resumeData.education.secondary?.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {resumeData.education.secondary.map((sec, i) => (
                    <SpotlightCard key={i} className="p-5 sm:p-6">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <h4 className="text-base font-bold text-white">{sec.name}</h4>
                          <p className="text-sm text-neutral-400 mt-1 font-sans">{sec.institution}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-mono text-xl font-bold text-[#00f59b]">{sec.score}</span>
                          <span className="font-mono text-xs text-neutral-400 block mt-0.5">{sec.year}</span>
                        </div>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* ═══ HONORS, PATENTS & CREDENTIALS ═══ */}
        <section>
          <SectionHeader
            id="achievements"
            title="Honors, Patents & Credentials"
            count={resumeData.achievements?.length}
            description="Verified Accreditations, Fellowships & Government Filings"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resumeData.achievements?.map((ach, i) => {
              const isPatent = ach.title.toLowerCase().includes('patent')
              const isAmazon = ach.title.toLowerCase().includes('amazon')
              const isAnthropic = ach.title.toLowerCase().includes('anthropic')

              return (
                <SpotlightCard
                  key={i}
                  className="p-5 flex flex-col justify-between"
                  borderGlowColor={
                    isPatent
                      ? 'rgba(251, 191, 36, 0.35)'
                      : isAmazon || isAnthropic
                      ? 'rgba(0, 245, 155, 0.3)'
                      : 'rgba(255, 255, 255, 0.12)'
                  }
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <div className="flex items-center gap-2.5">
                        {isPatent ? (
                          <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-300 shrink-0">
                            <ShieldCheck size={16} />
                          </div>
                        ) : isAmazon ? (
                          <div className="p-1.5 rounded-lg bg-white/[0.04] text-[#00f59b] shrink-0">
                            <Award size={16} />
                          </div>
                        ) : isAnthropic ? (
                          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-[#00f59b] shrink-0">
                            <CheckCircle2 size={16} />
                          </div>
                        ) : (
                          <div className="p-1.5 rounded-lg bg-white/[0.04] text-neutral-400 shrink-0">
                            <CheckCircle2 size={16} />
                          </div>
                        )}
                        <h3 className="text-base font-bold text-white tracking-tight leading-snug">
                          {ach.title}
                        </h3>
                      </div>
                      <span className="font-mono text-xs text-neutral-400 bg-white/[0.04] px-2.5 py-0.5 rounded-lg border border-white/10 shrink-0">
                        {ach.year}
                      </span>
                    </div>

                    <p className="text-sm text-neutral-300 leading-relaxed pl-9">
                      {ach.description}
                    </p>
                  </div>

                  {ach.verifyLink && (
                    <div className="pt-3 pl-9 mt-3 border-t border-white/[0.06]">
                      <a
                        href={ach.verifyLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#00f59b] hover:underline"
                      >
                        <ExternalLink size={12} /> Verify Credential
                      </a>
                    </div>
                  )}
                </SpotlightCard>
              )
            })}
          </div>
        </section>

        {/* ═══ OPEN SOURCE CONTRIBUTIONS ═══ */}
        <section>
          <SectionHeader
            id="open-source"
            title="Open Source Contributions"
            count={resumeData.openSource?.length}
            description="Upstream Engineering & Visualization Libraries"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resumeData.openSource?.map((proj, i) => (
              <SpotlightCard key={i} className="p-6 flex flex-col justify-between" borderGlowColor="rgba(255, 255, 255, 0.15)">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <GitMerge size={16} className="text-[#00f59b]" />
                        <h3 className="font-heading text-xl font-bold text-white">
                          {proj.title}
                        </h3>
                      </div>
                      {proj.subtitle && (
                        <p className="text-sm text-neutral-400 font-medium">
                          {proj.subtitle}
                        </p>
                      )}
                    </div>
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-neutral-200 hover:text-white hover:bg-white/[0.08] transition-all"
                      >
                        <Github size={13} /> Repository
                      </a>
                    )}
                  </div>

                  <p className="text-sm text-neutral-200 leading-relaxed mt-3">
                    {proj.description}
                  </p>
                  {proj.details && (
                    <p className="text-xs text-neutral-400 mt-2 font-mono">
                      {proj.details}
                    </p>
                  )}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* ═══ CONTACT & CONNECT ═══ */}
        <section>
          <SectionHeader
            id="contact"
            title="Contact & Connect"
            description="Open for Collaborations in AI/ML Systems & Full Stack Engineering"
          />

          <SpotlightCard className="p-6 sm:p-8" borderGlowColor="rgba(0, 245, 155, 0.3)">
            {/* Terminal Command Station Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 mb-6 rounded-xl bg-black/50 border border-white/[0.08] font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00f59b] animate-ping" />
                <span className="text-[#00f59b] font-bold tracking-wider">COMMAND DISPATCH CONSOLE</span>
                <span className="text-neutral-600 hidden sm:inline">•</span>
                <span className="text-neutral-400 hidden sm:inline">PUNE, IN (UTC+5:30)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-[#00f59b] font-semibold">
                  STATUS: READY FOR PRODUCTION DISPATCH
                </span>
              </div>
            </div>

            <p className="text-base sm:text-lg text-neutral-200 mb-8 leading-relaxed max-w-2xl font-normal">
              {resumeData.contact?.availability || 'Open to new opportunities and collaborations in AI/ML systems and full stack engineering.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Email */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.05] transition-all flex items-center justify-between group">
                <a
                  href={`mailto:${resumeData.contact?.email}`}
                  className="flex items-center gap-3 text-sm sm:text-base text-neutral-200 group-hover:text-white transition-colors truncate"
                >
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-[#00f59b] shrink-0">
                    <Mail size={16} />
                  </div>
                  <span className="truncate font-medium">{resumeData.contact?.email}</span>
                </a>
                <button
                  onClick={() => copyToClipboard(resumeData.contact?.email, 'email', 'Copied email address')}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  {copiedKey === 'email' ? <Check size={16} className="text-[#00f59b]" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Phone */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.05] transition-all flex items-center justify-between group">
                <a
                  href={`tel:${resumeData.contact?.phone}`}
                  className="flex items-center gap-3 text-sm sm:text-base text-neutral-200 group-hover:text-white transition-colors"
                >
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-[#00f59b] shrink-0">
                    <Phone size={16} />
                  </div>
                  <span className="font-mono text-sm">{resumeData.contact?.phone}</span>
                </a>
                <button
                  onClick={() => copyToClipboard(resumeData.contact?.phone, 'phone', 'Copied phone number')}
                  aria-label="Copy phone number"
                  className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  {copiedKey === 'phone' ? <Check size={16} className="text-[#00f59b]" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Location */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center gap-3 text-sm sm:text-base text-neutral-300">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-300 shrink-0">
                  <MapPin size={16} />
                </div>
                <span className="font-medium">{resumeData.contact?.location}</span>
              </div>

              {/* LinkedIn */}
              {resumeData.contact?.links?.linkedin && (
                <a
                  href={resumeData.contact.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.05] flex items-center justify-between text-sm sm:text-base text-neutral-200 hover:text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
                      <Linkedin size={16} />
                    </div>
                    <span className="font-medium">LinkedIn Profile</span>
                  </div>
                  <ArrowUpRight size={16} className="text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              )}
            </div>
          </SpotlightCard>
        </section>
      </main>

      {/* ═══ FOOTER ═══ */}
      <footer className="border-t border-white/[0.08] py-12 bg-[#050608] relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#00f59b]" />
            <span className="font-mono text-xs text-neutral-400 uppercase tracking-wider">
              {resumeData.name} • {new Date().getFullYear()}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-neutral-500">
            <span>Last updated: October 2026</span>
            <span>•</span>
            <Link to="/" className="text-neutral-400 hover:text-[#00f59b] transition-colors cursor-pointer">
              Return to 3D Orbital Gateway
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
            className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-[#0e121a] border border-[#00f59b]/40 text-white font-mono text-xs shadow-2xl flex items-center gap-2"
          >
            <Check size={14} className="text-[#00f59b]" />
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
