import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'

export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(255, 255, 255, 0.06)',
  borderGlowColor = 'rgba(0, 245, 155, 0.22)',
  tilt = false,
  onClick,
  ...props
}) {
  const cardRef = useRef(null)
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 })
  const [isHovered, setIsHovered] = useState(false)
  const [tiltAngles, setTiltAngles] = useState({ rotateX: 0, rotateY: 0 })

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setMousePos({ x, y })

    if (tilt) {
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const rotateX = ((y - centerY) / centerY) * -4 // subtle tilt max 4 deg
      const rotateY = ((x - centerX) / centerX) * 4
      setTiltAngles({ rotateX, rotateY })
    }
  }, [tilt])

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false)
    setMousePos({ x: -1000, y: -1000 })
    if (tilt) {
      setTiltAngles({ rotateX: 0, rotateY: 0 })
    }
  }, [tilt])

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transformStyle: 'preserve-3d',
        transform: tilt
          ? `perspective(1000px) rotateX(${tiltAngles.rotateX}deg) rotateY(${tiltAngles.rotateY}deg)`
          : undefined,
        transition: isHovered
          ? 'border-color 0.2s ease, transform 0.1s ease-out'
          : 'border-color 0.4s ease, transform 0.4s ease-out'
      }}
      className={`group relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#0f131a]/95 to-[#090b10]/95 border border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_8px_32px_rgba(0,0,0,0.4)] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22),0_16px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md transition-all duration-300 ${className}`}
      {...props}
    >
      {/* 1. Dynamic border spotlight glow layer */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${borderGlowColor}, transparent 45%)`,
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
          padding: '1px'
        }}
        aria-hidden="true"
      />

      {/* 2. Dynamic surface ambient illumination layer */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-0"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, ${spotlightColor}, transparent 60%)`
        }}
        aria-hidden="true"
      />

      {/* 3. Subtle HUD corner registration reticles */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 w-2 h-2 border-t border-l border-white/10 group-hover:border-[#00f59b]/40 transition-colors z-20" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-2.5 right-2.5 w-2 h-2 border-b border-r border-white/10 group-hover:border-[#00f59b]/40 transition-colors z-20" aria-hidden="true" />

      {/* Content wrapper */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </motion.div>
  )
}
