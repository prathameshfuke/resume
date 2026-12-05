import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Real star colours: mostly white, some blue-white and warm; a few bright ones get the bloom.
const TINTS = ['#ffffff', '#ffffff', '#ffffff', '#cfe0ff', '#aac4ff', '#ffe9c4', '#ffd2a1'].map((c) => new THREE.Color(c))

function makeStars(count) {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
        const radius = 50 + Math.random() * 50
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(Math.random() * 2 - 1)
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
        positions[i * 3 + 2] = radius * Math.cos(phi)
        const tint = TINTS[Math.floor(Math.random() * TINTS.length)]
        const bright = Math.random() < 0.04 ? 2.2 : 0.25 + Math.random() * 0.55
        colors[i * 3] = tint.r * bright
        colors[i * 3 + 1] = tint.g * bright
        colors[i * 3 + 2] = tint.b * bright
    }
    return { positions, colors }
}

export default function StarField({ count = 5000 }) {
    const points = useRef()
    const { positions, colors } = useMemo(() => makeStars(count), [count])

    useFrame((state) => {
        if (points.current) points.current.rotation.y = state.clock.elapsedTime * 0.01
    })

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
                <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial
                size={0.22}
                vertexColors
                transparent
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
                toneMapped={false}
            />
        </points>
    )
}
