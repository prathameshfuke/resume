import { useState, useEffect } from 'react'
import Scene from './Scene'
import { Link, useNavigate } from 'react-router-dom'
import { resumeData } from '../data/resumeData'
import { Briefcase, Rocket, Mail, Menu, X, User } from 'lucide-react'
import ErrorBoundary from './ErrorBoundary'
import Cursor3D from './Cursor3D'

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
            <Cursor3D />
            {/* Hide 3D scene when mobile menu is open */}
            {!(isMobile && menuOpen) && (
                <ErrorBoundary fallback={<div className="absolute inset-0 bg-black" />}>
                    <Scene onNavigate={handleNavigate} mousePosition={mousePosition} />
                </ErrorBoundary>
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
                <div className="absolute top-8 right-8 z-50 flex gap-3">
                    <Link
                        to="/portfolio#experience"
                        className="px-4 py-2 bg-black/50 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300 uppercase tracking-widest text-xs font-bold flex items-center gap-2"
                    >
                        <Briefcase size={14} />
                        Experience
                    </Link>
                    <Link
                        to="/portfolio#projects"
                        className="px-4 py-2 bg-black/50 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300 uppercase tracking-widest text-xs font-bold flex items-center gap-2"
                    >
                        <Rocket size={14} />
                        Projects
                    </Link>
                    <Link
                        to="/portfolio"
                        className="px-4 py-2 bg-black/50 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300 uppercase tracking-widest text-xs font-bold flex items-center gap-2"
                    >
                        <User size={14} />
                        About
                    </Link>
                    <Link
                        to="/portfolio#contact"
                        className="px-4 py-2 bg-black/50 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300 uppercase tracking-widest text-xs font-bold flex items-center gap-2"
                    >
                        <Mail size={14} />
                        Connect
                    </Link>
                    <a
                        href={resumeData.resumeLink}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-white text-black rounded-full hover:bg-neutral-200 transition-all duration-300 uppercase tracking-widest text-xs font-bold flex items-center gap-2"
                    >
                        CV
                    </a>
                </div>
            )}

            {/* Mobile Menu */}
            {isMobile && menuOpen && (
                <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center gap-8">
                    <Link to="/portfolio#experience" onClick={() => setMenuOpen(false)} className="text-xl text-white uppercase tracking-widest flex items-center gap-3">
                        <Briefcase size={20} /> Experience
                    </Link>
                    <Link to="/portfolio#projects" onClick={() => setMenuOpen(false)} className="text-xl text-white uppercase tracking-widest flex items-center gap-3">
                        <Rocket size={20} /> Projects
                    </Link>
                    <Link to="/portfolio" onClick={() => setMenuOpen(false)} className="text-xl text-white uppercase tracking-widest flex items-center gap-3">
                        <User size={20} /> About
                    </Link>
                    <Link to="/portfolio#contact" onClick={() => setMenuOpen(false)} className="text-xl text-white uppercase tracking-widest flex items-center gap-3">
                        <Mail size={20} /> Connect
                    </Link>
                    <a href={resumeData.resumeLink} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)} className="text-xl text-black bg-white px-6 py-2 rounded-full uppercase tracking-widest flex items-center gap-3 border border-white/20">
                        CV
                    </a>
                </div>
            )}

            {/* Title Overlay */}
            <div className="absolute top-4 left-4 md:top-8 md:left-8 z-30 pointer-events-none max-w-md">
                <h1 className="text-2xl md:text-5xl font-heading text-white tracking-widest uppercase">
                    {resumeData.name}
                </h1>
            </div>

        </div>
    )
}
