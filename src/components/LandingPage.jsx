import { useState, useEffect } from 'react'
import Scene from './Scene'
import { Link, useNavigate } from 'react-router-dom'
import { resumeData } from '../data/resumeData'
import { Briefcase, Rocket, Mail, Menu, X, User, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import RevealText from './RevealText'

const MotionLink = motion.create(Link)
const EASE = [0.16, 1, 0.3, 1]
// Nav pills drop in one after another once the name has started to appear.
// No filter here: Safari hides elements that combine filter with backdrop-filter (the pills' frosted glass).
const navList = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.6 } } }
const navItem = {
    hidden: { opacity: 0, y: -14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}
const menuItem = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
}

export default function LandingPage() {
    const navigate = useNavigate()
    const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 })
    const [isMobile, setIsMobile] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768)
        checkMobile()
        window.addEventListener('resize', checkMobile)

        const handleMouseMove = (e) => {
            setMousePosition({
                x: e.clientX / window.innerWidth,
                y: e.clientY / window.innerHeight
            })
        }
        window.addEventListener('mousemove', handleMouseMove)

        return () => {
            window.removeEventListener('resize', checkMobile)
            window.removeEventListener('mousemove', handleMouseMove)
        }
    }, [])

    const handleNavigate = (route) => {
        navigate(route)
    }

    return (
        <div className={`w-full h-screen relative overflow-hidden ${!isMobile ? 'cursor-none' : ''}`} style={{ background: '#000000' }}>
            {/* Hide 3D scene when mobile menu is open */}
            {!(isMobile && menuOpen) && (
                <motion.div
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 2.2, ease: EASE }}
                >
                    <Scene onNavigate={handleNavigate} mousePosition={mousePosition} />
                </motion.div>
            )}

            {/* Mobile Menu Button */}
            {isMobile && (
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="fixed top-4 right-4 z-[101] p-3 bg-black/70 backdrop-blur-md border border-white/20 rounded-full text-white"
                >
                    {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            )}

            {/* Navigation Links - Desktop */}
            {!isMobile && (
                <motion.div className="absolute top-8 right-8 z-50 flex gap-3" variants={navList} initial="hidden" animate="show">
                    <MotionLink
                        variants={navItem}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        to="/experience"
                        aria-label="Experience"
                        title="Experience"
                        className="px-3 xl:px-4 py-2 bg-[#0b0a0a]/85 border border-white/20 rounded-full text-white hover:bg-white/10 hover:border-white/40 transition-colors duration-300 uppercase tracking-widest text-xs font-bold flex items-center gap-2"
                    >
                        <Briefcase size={14} />
                        <span className="hidden xl:inline">Experience</span>
                    </MotionLink>
                    <MotionLink
                        variants={navItem}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        to="/projects"
                        aria-label="Projects"
                        title="Projects"
                        className="px-3 xl:px-4 py-2 bg-[#0b0a0a]/85 border border-white/20 rounded-full text-white hover:bg-white/10 hover:border-white/40 transition-colors duration-300 uppercase tracking-widest text-xs font-bold flex items-center gap-2"
                    >
                        <Rocket size={14} />
                        <span className="hidden xl:inline">Projects</span>
                    </MotionLink>
                    <MotionLink
                        variants={navItem}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        to="/about"
                        aria-label="About"
                        title="About"
                        className="px-3 xl:px-4 py-2 bg-[#0b0a0a]/85 border border-white/20 rounded-full text-white hover:bg-white/10 hover:border-white/40 transition-colors duration-300 uppercase tracking-widest text-xs font-bold flex items-center gap-2"
                    >
                        <User size={14} />
                        <span className="hidden xl:inline">About</span>
                    </MotionLink>
                    <MotionLink
                        variants={navItem}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        to="/contact"
                        aria-label="Connect"
                        title="Connect"
                        className="px-3 xl:px-4 py-2 bg-[#0b0a0a]/85 border border-white/20 rounded-full text-white hover:bg-white/10 hover:border-white/40 transition-colors duration-300 uppercase tracking-widest text-xs font-bold flex items-center gap-2"
                    >
                        <Mail size={14} />
                        <span className="hidden xl:inline">Connect</span>
                    </MotionLink>
                    <motion.a
                        variants={navItem}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        href={resumeData.cvLink}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-white text-black rounded-full hover:bg-neutral-200 transition-colors duration-300 uppercase tracking-widest text-xs font-bold flex items-center gap-2"
                    >
                        CV
                    </motion.a>
                </motion.div>
            )}

            {/* Mobile Menu */}
            <AnimatePresence>
            {isMobile && menuOpen && (
                <motion.div
                    className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center gap-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.1 } }}
                    exit={{ opacity: 0 }}
                >
                    <MotionLink variants={menuItem} initial="hidden" animate="show" to="/experience" onClick={() => setMenuOpen(false)} className="text-xl text-white uppercase tracking-widest flex items-center gap-3">
                        <Briefcase size={20} /> Experience
                    </MotionLink>
                    <MotionLink variants={menuItem} initial="hidden" animate="show" to="/projects" onClick={() => setMenuOpen(false)} className="text-xl text-white uppercase tracking-widest flex items-center gap-3">
                        <Rocket size={20} /> Projects
                    </MotionLink>
                    <MotionLink variants={menuItem} initial="hidden" animate="show" to="/about" onClick={() => setMenuOpen(false)} className="text-xl text-white uppercase tracking-widest flex items-center gap-3">
                        <User size={20} /> About
                    </MotionLink>
                    <MotionLink variants={menuItem} initial="hidden" animate="show" to="/contact" onClick={() => setMenuOpen(false)} className="text-xl text-white uppercase tracking-widest flex items-center gap-3">
                        <Mail size={20} /> Connect
                    </MotionLink>
                    <motion.a variants={menuItem} initial="hidden" animate="show" href={resumeData.cvLink} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)} className="text-xl text-black bg-white px-6 py-2 rounded-full uppercase tracking-widest flex items-center gap-3 border border-white/20">
                        CV
                    </motion.a>
                </motion.div>
            )}
            </AnimatePresence>

            {/* Title Overlay */}
            <motion.div
                className="absolute top-4 left-4 right-20 md:right-auto md:top-8 md:left-8 z-30 pointer-events-none md:max-w-md"
                animate={{ x: (0.5 - mousePosition.x) * 14, y: (0.5 - mousePosition.y) * 10 }}
                transition={{ type: 'spring', stiffness: 60, damping: 20, mass: 0.6 }}
            >
                <h1 className="text-2xl md:text-5xl font-heading text-white tracking-widest uppercase">
                    <RevealText text={resumeData.name} delay={0.2} />
                </h1>
                <motion.p
                    className="mt-3 text-xs md:text-sm text-white/60 tracking-[0.2em] uppercase"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4, duration: 0.8, ease: EASE }}
                >
                    {resumeData.role}
                </motion.p>
            </motion.div>

            {/* Shortcut to the whole portfolio on one page. */}
            <MotionLink
                to="/portfolio"
                className="absolute bottom-5 right-5 md:bottom-8 md:right-8 z-40 group inline-flex items-center gap-2 pl-4 pr-3 py-2 rounded-full bg-black/60 backdrop-blur-md border border-orange-300/30 text-orange-100 text-[11px] md:text-xs uppercase tracking-[0.2em] font-semibold shadow-[0_0_24px_rgba(251,146,60,0.15)] hover:border-orange-300/60 hover:shadow-[0_0_32px_rgba(251,146,60,0.3)] transition-[border-color,box-shadow] duration-300"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, duration: 0.7, ease: EASE }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
            >
                Full portfolio
                <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MotionLink>

            {/* Hint: how to use the scene. */}
            <motion.p
                className="absolute bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none text-[10px] md:text-xs text-white/45 tracking-[0.25em] uppercase whitespace-nowrap"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.6] }}
                transition={{ delay: 2.4, duration: 2.4, times: [0, 0.4, 1] }}
            >
                {isMobile ? 'Tap a planet to explore' : 'Drag to orbit · click a planet to explore'}
            </motion.p>

        </div>
    )
}
