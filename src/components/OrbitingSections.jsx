import { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { resumeData } from '../data/resumeData'
import { Cpu, Briefcase, Rocket, GraduationCap, Mail, Trophy, Globe, Heart } from 'lucide-react'
import * as THREE from 'three'

const iconMap = { Cpu, Briefcase, Rocket, GraduationCap, Mail, Trophy, Globe, Heart }

// Each planet opens its section on /portfolio (ids match the <section id> there).
const sectionRoutes = {
    experience: '/portfolio#experience',
    skills: '/portfolio#skills',
    projects: '/portfolio#projects',
    education: '/portfolio#education',
    achievements: '/portfolio#credentials',
    open_source: '/portfolio#open-source',
    interests: '/portfolio',
    contact: '/portfolio#contact'
}

const SPEED = 0.06 // radians per second; every planet shares it, so their spacing never changes

function SectionOrb({ section, clock, isHovered, onHover, onNavigate }) {
    const Icon = iconMap[section.icon]
    const route = sectionRoutes[section.id]
    const groupRef = useRef()
    const bobRef = useRef()
    const color = useMemo(() => new THREE.Color(section.color), [section.color])

    // Move the group directly each frame: no React re-render, the label follows the transform.
    useFrame((state) => {
        const angle = section.baseAngle + clock.current * SPEED
        groupRef.current.position.set(Math.cos(angle) * section.radius, 0, Math.sin(angle) * section.radius)
        bobRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6 + section.index) * 0.25
    })

    const go = (e) => {
        e.stopPropagation()
        if (route) onNavigate?.(route)
    }

    return (
        <group
            ref={groupRef}
            onPointerOver={(e) => { e.stopPropagation(); onHover(section.id); document.body.style.cursor = 'pointer' }}
            onPointerOut={(e) => { e.stopPropagation(); onHover(null); document.body.style.cursor = '' }}
            onClick={go}
        >
            <group ref={bobRef}>
                <mesh>
                    <sphereGeometry args={[0.55, 48, 48]} />
                    <meshStandardMaterial
                        color={color}
                        emissive={color}
                        emissiveIntensity={isHovered ? 1.4 : 0.35}
                        roughness={0.55}
                        metalness={0.1}
                    />
                </mesh>
                {/* Atmosphere: a faint additive shell, brighter on hover. */}
                <mesh scale={1.35}>
                    <sphereGeometry args={[0.55, 32, 32]} />
                    <meshBasicMaterial
                        color={color}
                        transparent
                        opacity={isHovered ? 0.22 : 0.08}
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                        side={THREE.BackSide}
                    />
                </mesh>
            </group>

            <Html position={[0, 1.4, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: 'auto', userSelect: 'none' }}>
                <button
                    type="button"
                    onClick={go}
                    onMouseEnter={() => onHover(section.id)}
                    onMouseLeave={() => onHover(null)}
                    aria-label={`Open ${section.name}`}
                    className={`flex flex-col items-center gap-1 cursor-pointer transition-transform duration-300 ${isHovered ? 'scale-110' : ''}`}
                >
                    <span
                        className={`w-9 h-9 flex items-center justify-center rounded-full backdrop-blur-sm border transition-colors duration-300 ${
                            isHovered ? 'bg-white/20 border-white/50' : 'bg-black/70 border-white/15'
                        }`}
                    >
                        {Icon && <Icon size={16} color="#ffffff" />}
                    </span>
                    <span
                        className="text-[10px] font-medium uppercase tracking-[0.18em] whitespace-nowrap text-white/90"
                        style={{ textShadow: '0 0 10px rgba(0,0,0,1)' }}
                    >
                        {section.name}
                    </span>
                </button>
            </Html>
        </group>
    )
}

function OrbitalRing({ radius, highlighted }) {
    const geometry = useMemo(() => {
        const pts = []
        for (let i = 0; i <= 192; i++) {
            const a = (i / 192) * Math.PI * 2
            pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius))
        }
        return new THREE.BufferGeometry().setFromPoints(pts)
    }, [radius])

    return (
        <line geometry={geometry}>
            <lineBasicMaterial color="#ffffff" transparent opacity={highlighted ? 0.28 : 0.06} depthWrite={false} />
        </line>
    )
}

export default function OrbitingSections({ position = [0, 0, 0], onNavigate }) {
    const [hovered, setHovered] = useState(null)
    const clock = useRef(0)

    // Evenly spaced around the hole, each on its own orbit.
    const sections = useMemo(() => {
        const n = resumeData.sections.length
        return resumeData.sections.map((s, index) => ({
            ...s,
            index,
            radius: s.orbitRadius || 14,
            baseAngle: (index / n) * Math.PI * 2 + Math.PI / 2
        }))
    }, [])

    // The whole system pauses while a planet is hovered, so it's easy to click.
    useFrame((_, delta) => {
        if (!hovered) clock.current += delta
    })

    return (
        <group position={position}>
            {sections.map((s) => (
                <OrbitalRing key={`ring-${s.id}`} radius={s.radius} highlighted={hovered === s.id} />
            ))}
            {sections.map((s) => (
                <SectionOrb
                    key={s.id}
                    section={s}
                    clock={clock}
                    isHovered={hovered === s.id}
                    onHover={setHovered}
                    onNavigate={onNavigate}
                />
            ))}
        </group>
    )
}
