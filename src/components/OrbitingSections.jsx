import { useRef, useState, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { resumeData } from '../data/resumeData'
import { Cpu, Briefcase, Rocket, GraduationCap, Mail, Trophy, Globe, Heart } from 'lucide-react'
import * as THREE from 'three'

const iconMap = {
    Cpu: Cpu,
    Briefcase: Briefcase,
    Rocket: Rocket,
    GraduationCap: GraduationCap,
    Mail: Mail,
    Trophy: Trophy,
    Globe: Globe,
    Heart: Heart
}

const sectionRoutes = {
    skills: '/portfolio#skills',
    experience: '/portfolio#experience',
    projects: '/portfolio#projects',
    education: '/portfolio#education',
    achievements: '/portfolio#achievements',
    open_source: '/portfolio#open-source',
    interests: '/portfolio#contact',
    contact: '/portfolio#contact'
}

const DEFAULT_SECTIONS = [
    { id: 'experience', name: 'Experience', icon: 'Briefcase', color: '#00E5FF', orbitRadius: 10.5 },
    { id: 'skills', name: 'Skills', icon: 'Cpu', color: '#FF0055', orbitRadius: 12.0 },
    { id: 'achievements', name: 'Achievements', icon: 'Trophy', color: '#00ff88', orbitRadius: 13.5 },
    { id: 'contact', name: 'Contact', icon: 'Mail', color: '#FFB300', orbitRadius: 15.0 },
    { id: 'projects', name: 'Projects', icon: 'Rocket', color: '#FFB300', orbitRadius: 16.5 },
    { id: 'open_source', name: 'Open Source', icon: 'Globe', color: '#00E5FF', orbitRadius: 18.0 },
    { id: 'education', name: 'Education', icon: 'GraduationCap', color: '#a485ff', orbitRadius: 19.5 },
    { id: 'interests', name: 'Interests', icon: 'Heart', color: '#ff0055', orbitRadius: 21.0 }
]

function SectionOrb({ section, isHovered, onHover, onNavigate, angleRef, speedMultiplierRef, mouseOffsetRef }) {
    const IconComponent = iconMap[section.icon]
    const route = sectionRoutes[section.id]
    const groupRef = useRef()
    const meshRef = useRef()

    useFrame((state) => {
        if (!groupRef.current) return

        // Compute current angle based on shared synchronized orbit time
        const currentAngle = section.baseAngle + angleRef.current

        // Subtle individual breathing per planet
        const r = section.radius + Math.sin(state.clock.elapsedTime * 0.4 + section.index) * 0.12
        const targetX = Math.cos(currentAngle) * r + (mouseOffsetRef?.current?.x || 0)
        const targetZ = Math.sin(currentAngle) * r + (mouseOffsetRef?.current?.z || 0)
        const targetY = Math.sin(state.clock.elapsedTime * 0.6 + section.index * 1.3) * 0.35

        // Smooth position update directly on Three.js object (zero React re-renders)
        groupRef.current.position.x = targetX
        groupRef.current.position.y = targetY
        groupRef.current.position.z = targetZ

        // Floating spin
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.01
        }
    })

    const handleClick = (e) => {
        e.stopPropagation()
        if (route && onNavigate) {
            onNavigate(route)
        }
    }

    return (
        <group
            ref={groupRef}
            onPointerOver={(e) => { e.stopPropagation(); onHover(section) }}
            onPointerOut={(e) => { e.stopPropagation(); onHover(null) }}
            onClick={handleClick}
        >
            <group ref={meshRef}>
                {/* Planet Sphere */}
                <mesh>
                    <sphereGeometry args={[0.65, 32, 32]} />
                    <meshStandardMaterial
                        color={section.color}
                        emissive={section.color}
                        emissiveIntensity={isHovered ? 2.2 : 0.85}
                        roughness={0.25}
                        metalness={0.75}
                    />
                </mesh>

                {/* Atmosphere Glow */}
                <mesh>
                    <sphereGeometry args={[0.82, 32, 32]} />
                    <meshBasicMaterial
                        color={section.color}
                        transparent
                        opacity={isHovered ? 0.35 : 0.12}
                        side={THREE.DoubleSide}
                    />
                </mesh>
            </group>

            {/* Label */}
            <Html
                position={[0, 1.85, 0]}
                center
                style={{
                    pointerEvents: 'auto',
                    userSelect: 'none',
                    cursor: 'pointer'
                }}
            >
                <div
                    className={`text-center transition-all duration-300 ${isHovered ? 'scale-110' : ''}`}
                    onClick={handleClick}
                    style={{ cursor: 'pointer' }}
                >
                    <div
                        className={`w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-md mb-1.5 transition-all duration-300 border shadow-lg ${isHovered
                            ? 'bg-neutral-900/90 border-[var(--color-phosphor-green)] scale-110 shadow-[0_0_12px_rgba(0,232,123,0.3)]'
                            : 'bg-black/80 border-white/20 hover:border-white/40'
                            }`}
                        style={{ margin: '0 auto' }}
                    >
                        {IconComponent && (
                            <IconComponent
                                size={18}
                                color={isHovered ? '#00e87b' : '#ffffff'}
                            />
                        )}
                    </div>
                    <span
                        className="text-xs font-mono font-semibold uppercase tracking-wider whitespace-nowrap block text-white px-2.5 py-0.5 rounded bg-black/75 backdrop-blur-xs border border-white/10"
                        style={{
                            textShadow: '0 0 8px rgba(0,0,0,1)'
                        }}
                    >
                        {section.name}
                    </span>
                </div>
            </Html>
        </group>
    )
}

function OrbitalRing({ radius, color = '#00ff88' }) {
    const geometry = useMemo(() => {
        const points = []
        const segments = 128
        for (let i = 0; i <= segments; i++) {
            const angle = (i / segments) * Math.PI * 2
            points.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius))
        }
        return new THREE.BufferGeometry().setFromPoints(points)
    }, [radius])

    return (
        <line geometry={geometry}>
            <lineBasicMaterial color={color} opacity={0.16} transparent />
        </line>
    )
}

export default function OrbitingSections({ position = [0, 0, 0], onNavigate, mousePosition = { x: 0.5, y: 0.5 } }) {
    const groupRef = useRef()
    const [hoveredSection, setHoveredSection] = useState(null)
    const hoveredRef = useRef(false)
    const angleRef = useRef(0)
    const currentSpeedRef = useRef(0.09) // Cruise orbital velocity
    const speedMultiplierRef = useRef(1)
    const mouseOffsetRef = useRef({ x: 0, z: 0 })

    useEffect(() => {
        hoveredRef.current = !!hoveredSection
    }, [hoveredSection])

    // Setup base section data with orbital info
    const sectionData = useMemo(() => {
        const sections = resumeData?.sections || DEFAULT_SECTIONS
        const count = sections.length

        return sections.map((section, index) => {
            const radius = section.orbitRadius || (10.5 + index * 1.5)
            // Even angular spacing prevents collision and preserves balanced visual layout
            const baseAngle = (index / count) * Math.PI * 2 - Math.PI / 2
            return {
                ...section,
                baseAngle,
                radius,
                index
            }
        })
    }, [])

    // Get unique orbital radii for rings
    const orbitalRadii = useMemo(() => {
        return [...new Set(sectionData.map((s) => s.radius))].sort((a, b) => a - b)
    }, [sectionData])

    // Global frame loop: smooth speed lerping and synchronized progression
    useFrame((_, delta) => {
        // When a planet is hovered, smoothly ease speed to slow-motion (0.01 rad/s)
        const targetSpeed = hoveredRef.current ? 0.012 : 0.085
        currentSpeedRef.current = THREE.MathUtils.lerp(
            currentSpeedRef.current,
            targetSpeed,
            Math.min(delta * 4, 1)
        )

        // Advance synchronized orbit angle
        angleRef.current += delta * currentSpeedRef.current

        // Smooth subtle gravitational drift toward mouse cursor
        const targetMouseX = (mousePosition.x - 0.5) * 1.8
        const targetMouseZ = (mousePosition.y - 0.5) * 1.8
        mouseOffsetRef.current.x = THREE.MathUtils.lerp(
            mouseOffsetRef.current.x,
            targetMouseX,
            0.05
        )
        mouseOffsetRef.current.z = THREE.MathUtils.lerp(
            mouseOffsetRef.current.z,
            targetMouseZ,
            0.05
        )
    })

    return (
        <group ref={groupRef} position={position}>
            {/* Render orbital rings */}
            {sectionData.map((section) => (
                <OrbitalRing
                    key={`orbit-${section.id}`}
                    radius={section.radius}
                    color={section.color || '#00ff88'}
                />
            ))}

            {/* Render planets */}
            {sectionData.map((section) => (
                <SectionOrb
                    key={section.id}
                    section={section}
                    isHovered={hoveredSection?.id === section.id}
                    onHover={setHoveredSection}
                    onNavigate={onNavigate}
                    angleRef={angleRef}
                    speedMultiplierRef={speedMultiplierRef}
                    mouseOffsetRef={mouseOffsetRef}
                />
            ))}
        </group>
    )
}
