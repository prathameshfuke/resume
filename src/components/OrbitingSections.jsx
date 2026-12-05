import { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { resumeData } from '../data/resumeData'
import { Cpu, Briefcase, Rocket, GraduationCap, Mail, Trophy, Globe, Heart } from 'lucide-react'
import * as THREE from 'three'
import { NOISE } from './BlackHole'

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

// Muted, banded worlds in the disk's warm palette, each lit only by the black hole.
// a/b: dark and light band colours; bands: how many stripes; size: radius.
const LOOKS = {
    experience:   { a: '#5a2412', b: '#e0915a', bands: 9,  size: 0.75 },
    skills:       { a: '#16283c', b: '#a9c8de', bands: 6,  size: 0.62 },
    achievements: { a: '#4d3610', b: '#ecc77e', bands: 12, size: 0.69 },
    contact:      { a: '#3f171c', b: '#cf8070', bands: 7,  size: 0.56 },
    projects:     { a: '#4f3d29', b: '#ead3a6', bands: 14, size: 0.78, ring: true },
    open_source:  { a: '#0f3232', b: '#76b8ac', bands: 8,  size: 0.65 },
    education:    { a: '#241c38', b: '#a593cc', bands: 5,  size: 0.69 },
    interests:    { a: '#36110c', b: '#e5733f', bands: 10, size: 0.6 },
}

const planetVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorld;
  varying vec3 vObj;
  void main() {
    vObj = position;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`

const planetFragment = /* glsl */ `
  uniform vec3 uA;
  uniform vec3 uB;
  uniform float uBands;
  uniform float uSeed;
  uniform float uHover;
  uniform float uSize;
  varying vec3 vNormal;
  varying vec3 vWorld;
  varying vec3 vObj;
  ${NOISE}
  void main() {
    vec3 N = normalize(vNormal);
    vec3 L = normalize(-vWorld);                 // the black hole sits at the origin
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 p = vObj / uSize;
    // Gas bands, warped by noise so they swirl instead of looking ruled.
    float warp = fbm(p * 2.2 + uSeed) * 2.6;
    float t = 0.5 + 0.5 * sin(p.y * uBands + warp);
    vec3 base = mix(uA, uB, smoothstep(0.15, 0.95, t)) * (0.75 + 0.45 * fbm(p * 7.0 + uSeed * 3.0));
    // Lit only from the hole: a soft terminator and a dark night side.
    float d = dot(N, L);
    float lit = smoothstep(-0.15, 1.0, d);
    vec3 col = base * (0.035 + 1.35 * lit * lit);
    // Warm atmosphere at the edge, strongest where light grazes it.
    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    col += vec3(1.0, 0.56, 0.24) * rim * (0.08 + 0.9 * smoothstep(-0.3, 0.7, d)) * (1.0 + 1.6 * uHover);
    gl_FragColor = vec4(col, 1.0);
  }
`

const ringFragment = /* glsl */ `
  uniform float uHover;
  varying vec3 vObj;
  varying vec3 vWorld;
  ${NOISE}
  void main() {
    float r = length(vObj.xy);
    float x = (r - 0.95) / 0.65;                 // 0 at the inner edge, 1 at the outer
    float dust = fbm(vec3(r * 22.0, 0.0, 1.7));
    float alpha = smoothstep(0.0, 0.08, x) * smoothstep(1.0, 0.85, x) * (0.25 + 0.75 * dust);
    alpha *= 1.0 - 0.6 * smoothstep(0.42, 0.5, x) * smoothstep(0.58, 0.5, x); // a gap
    float lit = 0.35 + 0.65 * smoothstep(-0.4, 0.6, dot(normalize(-vWorld), vec3(0.0, 1.0, 0.0)) + 0.5);
    gl_FragColor = vec4(vec3(0.92, 0.78, 0.58) * lit * (1.0 + 0.6 * uHover), alpha * 0.75);
  }
`

const SPEED = 0.06 // radians per second; every planet shares it, so their spacing never changes

function SectionOrb({ section, clock, isHovered, onHover, onNavigate }) {
    const Icon = iconMap[section.icon]
    const route = sectionRoutes[section.id]
    const groupRef = useRef()
    const bobRef = useRef()
    const look = LOOKS[section.id] || LOOKS.experience
    const planetMesh = useRef()
    const ringMesh = useRef()
    const planet = useMemo(() => new THREE.ShaderMaterial({
        uniforms: {
            uA: { value: new THREE.Color(look.a) },
            uB: { value: new THREE.Color(look.b) },
            uBands: { value: look.bands },
            uSeed: { value: section.index * 7.31 },
            uHover: { value: 0 },
            uSize: { value: look.size },
        },
        vertexShader: planetVertex,
        fragmentShader: planetFragment,
    }), [look, section.index])
    const ring = useMemo(() => new THREE.ShaderMaterial({
        uniforms: { uHover: { value: 0 } },
        vertexShader: planetVertex,
        fragmentShader: ringFragment,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
    }), [])

    // Move the group directly each frame: no React re-render, the label follows the transform.
    useFrame((state) => {
        const angle = section.baseAngle + clock.current * SPEED
        groupRef.current.position.set(Math.cos(angle) * section.radius, 0, Math.sin(angle) * section.radius)
        bobRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6 + section.index) * 0.25
        planetMesh.current.rotation.y += 0.003 // slow spin
        const u = planetMesh.current.material.uniforms.uHover
        u.value += ((isHovered ? 1 : 0) - u.value) * 0.12 // ease the glow in and out
        if (ringMesh.current) ringMesh.current.material.uniforms.uHover.value = u.value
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
                <mesh ref={planetMesh} material={planet}>
                    <sphereGeometry args={[look.size, 64, 64]} />
                </mesh>
                {look.ring && (
                    <mesh ref={ringMesh} material={ring} rotation={[-Math.PI / 2 + 0.45, 0.2, 0]} scale={look.size}>
                        <ringGeometry args={[0.95 * 1.25, 1.6 * 1.25, 128, 1]} />
                    </mesh>
                )}
            </group>

            <Html position={[0, look.size + 0.9, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: 'auto', userSelect: 'none' }}>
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
