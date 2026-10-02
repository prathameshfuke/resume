import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X, ExternalLink, Github, ShieldCheck, Cpu, Activity,
  Sparkles, Layers, CheckCircle2, ChevronRight, Binary
} from 'lucide-react'

export default function ProjectDossierDrawer({ project, isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('architecture')

  // Close on Escape key and lock body scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!project) return null

  const tabs = [
    { id: 'architecture', label: 'Architecture', icon: Layers },
    ...(project.metrics && Object.keys(project.metrics).length > 0
      ? [{ id: 'metrics', label: 'Benchmarks', icon: Activity }]
      : []),
    ...(project.tech && project.tech.length > 0
      ? [{ id: 'stack', label: 'Tech Stack', icon: Cpu }]
      : [])
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Glassmorphic Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Drawer Surface */}
          <motion.div
            initial={{ x: '100%', opacity: 0.8 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.8 }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-title"
            className="relative w-full max-w-2xl h-full bg-[#08090d] border-l border-white/[0.08] shadow-[0_0_60px_rgba(0,0,0,0.9)] flex flex-col z-10 overflow-hidden text-neutral-100 font-sans"
          >
            {/* Ambient subtle glow at top of drawer */}
            <div
              className="absolute top-0 right-0 w-96 h-96 pointer-events-none opacity-20 -z-0"
              style={{
                background: 'radial-gradient(circle at 100% 0%, #00f59b 0%, transparent 60%)'
              }}
              aria-hidden="true"
            />

            {/* Top Bar */}
            <div className="px-6 py-4 sm:py-5 border-b border-white/[0.08] flex items-center justify-between bg-[#0b0d13]/90 backdrop-blur-xl shrink-0 z-10">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#00f59b] shadow-[0_0_10px_#00f59b]" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-300">
                  Engineering Dossier
                </span>
                <span className="text-neutral-700">•</span>
                <span className="font-mono text-xs text-neutral-500">{project.year || '2026'}</span>
              </div>

              <button
                onClick={onClose}
                aria-label="Close dossier"
                className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/[0.06] border border-transparent hover:border-white/10 transition-all cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-7 space-y-7 z-10 custom-scrollbar">
              {/* Header Title & Identity */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {(project.tags || []).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/[0.04] text-neutral-300 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.patent && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/25 flex items-center gap-1.5">
                      <ShieldCheck size={12} /> Patent App. {project.patent}
                    </span>
                  )}
                </div>

                <h2 id="dossier-title" className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {project.title}
                </h2>
                {project.subtitle && (
                  <p className="mt-1.5 text-base sm:text-lg text-neutral-400 font-medium">
                    {project.subtitle}
                  </p>
                )}

                {/* Primary Action Buttons */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00f59b] text-neutral-950 font-bold text-xs sm:text-sm hover:bg-[#22ffad] transition-all shadow-[0_0_20px_rgba(0,245,155,0.25)] hover:shadow-[0_0_28px_rgba(0,245,155,0.4)]"
                    >
                      <ExternalLink size={14} /> Live Deployment
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-neutral-200 hover:text-white hover:bg-white/[0.08] hover:border-white/20 text-xs sm:text-sm font-medium transition-all"
                    >
                      <Github size={14} /> Source Repository
                    </a>
                  )}
                  {project.patent && (
                    <a
                      href="https://iprsearch.ipindia.gov.in/PatentSearch/PatentSearch/ViewApplicationStatus?ApplicationNumber=202621035936"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 hover:bg-amber-500/20 text-xs sm:text-sm font-medium transition-all"
                    >
                      <ShieldCheck size={14} /> Verify Patent on IP India
                    </a>
                  )}
                </div>
              </div>

              {/* Tab Navigation */}
              {tabs.length > 1 && (
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.02] border border-white/[0.06] overflow-x-auto">
                  {tabs.map((tab) => {
                    const Icon = tab.icon
                    const isActive = activeTab === tab.id
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'bg-white/10 text-white shadow-sm font-semibold'
                            : 'text-neutral-400 hover:text-neutral-200 hover:bg-white/[0.03]'
                        }`}
                      >
                        <Icon size={13} className={isActive ? 'text-[#00f59b]' : 'text-neutral-500'} />
                        <span>{tab.label}</span>
                      </button>
                    )
                  })}
                </div>
              )}

              {/* TAB 1: ARCHITECTURE & IMPLEMENTATION */}
              {activeTab === 'architecture' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {/* System Abstract */}
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2.5 flex items-center gap-2">
                      <Binary size={13} className="text-[#00f59b]" /> Problem & Architectural Thesis
                    </h3>
                    <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] text-neutral-200 text-sm sm:text-base leading-relaxed">
                      {project.description}
                    </div>
                  </div>

                  {/* Detailed Engineering Steps */}
                  {project.details && project.details.length > 0 && (
                    <div>
                      <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3 flex items-center gap-2">
                        <Layers size={13} className="text-neutral-400" /> Technical Implementation Breakdown
                      </h3>
                      <div className="space-y-3">
                        {project.details.map((detail, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/15 transition-all flex items-start gap-3.5 group"
                          >
                            <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-white/[0.04] border border-white/10 text-[#00f59b] font-mono text-xs font-bold shrink-0 mt-0.5 group-hover:border-[#00f59b]/40 transition-colors">
                              0{idx + 1}
                            </span>
                            <p className="text-neutral-300 text-sm leading-relaxed">
                              {detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 2: BENCHMARKS & METRICS */}
              {activeTab === 'metrics' && project.metrics && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3 flex items-center gap-2">
                      <Activity size={13} className="text-[#00f59b]" /> Quantitative Evaluation Results
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                      {Object.entries(project.metrics).map(([key, val]) => (
                        <div
                          key={key}
                          className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] flex flex-col justify-between"
                        >
                          <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                            {formatKey(key)}
                          </span>
                          <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#00f59b] mt-2">
                            {val}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0c0e14] border border-white/[0.08]">
                    <div className="flex items-center gap-2 mb-2 text-xs font-mono text-neutral-300 uppercase">
                      <CheckCircle2 size={13} className="text-[#00f59b]" /> Rigorous Validation
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                      Evaluated through statistical benchmarks, ablation studies, and automated end-to-end testing suites.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* TAB 3: TECH STACK */}
              {activeTab === 'stack' && project.tech && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3 flex items-center gap-2">
                      <Cpu size={13} className="text-neutral-400" /> Technologies, Models & Infrastructure
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-white/[0.04] text-neutral-200 border border-white/10 hover:border-[#00f59b]/40 hover:text-[#00f59b] transition-all"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Bottom Status & Dismissal Footer */}
            <div className="px-6 py-4 border-t border-white/[0.08] bg-[#0b0d13]/90 backdrop-blur-xl flex items-center justify-between text-xs font-mono text-neutral-500 shrink-0 z-10">
              <span className="hidden sm:inline">
                Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-neutral-300 font-mono text-xs">Esc</kbd> to dismiss
              </span>
              <button
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg bg-white/[0.06] text-neutral-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer text-xs font-medium ml-auto"
              >
                Close Dossier
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

function formatKey(key) {
  const map = {
    precision: 'Precision',
    recall: 'Recall',
    rings: 'Fraud Rings',
    accuracy: 'Accuracy',
    rSquared: 'R² Score',
    reviewTime: 'Review Time',
    sharpe: 'Sharpe Ratio',
    pnlImprovement: 'PnL Improvement',
    ocrAccuracy: 'OCR Accuracy',
    noiseReduction: 'Noise Reduction',
    falseAlerts: 'False Alerts',
    inferenceTime: 'Inference Latency',
    tools: 'MCP Tools Count',
    responseTime: 'Triage Response',
    award: 'Award Distinction'
  }
  return map[key] || key.replace(/([A-Z])/g, ' $1')
}
