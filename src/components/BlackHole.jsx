import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Billboard } from '@react-three/drei'
import * as THREE from 'three'

// A black hole drawn with shaders, after the look of a lensed thin accretion disk:
// a disk whose gas orbits faster near the hole, hottest at its inner edge and brighter on the
// side moving toward the camera; the far side of the disk lensed into an arc over the shadow;
// and a thin photon ring. Everything is additive, so the bloom pass in Scene makes it glow.

const HORIZON = 2
const DISK_INNER = 2.7
const DISK_OUTER = 9.5

export const NOISE = /* glsl */ `
  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
  // Blackbody-ish ramp: deep red -> orange -> pale gold -> white.
  vec3 heat(float t) {
    return mix(mix(vec3(0.55, 0.06, 0.02), vec3(1.0, 0.42, 0.08), smoothstep(0.0, 0.45, t)),
               mix(vec3(1.0, 0.78, 0.45), vec3(1.0, 0.97, 0.9), smoothstep(0.75, 1.0, t)), smoothstep(0.4, 0.8, t));
  }
`

const diskVertex = /* glsl */ `
  varying vec2 vPos;
  void main() { vPos = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`

const diskFragment = /* glsl */ `
  uniform float uTime;
  varying vec2 vPos;
  ${NOISE}
  void main() {
    float r = length(vPos);
    float t = clamp((r - ${DISK_INNER.toFixed(2)}) / (${(DISK_OUTER - DISK_INNER).toFixed(2)}), 0.0, 1.0);
    float a = atan(vPos.y, vPos.x);
    // Keplerian shear: inner gas laps the outer gas, which winds the noise into spiral streaks.
    float swirl = a + uTime * 1.6 / pow(r, 1.5);
    vec3 p = vec3(cos(swirl) * 2.2, sin(swirl) * 2.2, r * 1.4);
    float gas = fbm(p + vec3(0.0, 0.0, -uTime * 0.05));
    float streaks = fbm(vec3(cos(swirl) * 7.0, sin(swirl) * 7.0, r * 5.0));
    float density = smoothstep(0.25, 0.85, gas * 0.75 + streaks * 0.45);
    // Bright, sharp inner edge; long soft fade outward.
    float edge = smoothstep(0.0, 0.035, t) * pow(1.0 - t, 1.6);
    // Relativistic beaming: the approaching side (local -x) is brighter.
    float beam = 1.0 + 0.65 * (-vPos.x / r);
    float temp = pow(1.0 - t, 1.3);
    vec3 col = heat(temp) * (0.25 + 1.3 * density) * edge * beam * (0.35 + 0.9 * temp);
    gl_FragColor = vec4(col, 1.0);
  }
`

// Camera-facing quad around the shadow: the photon ring and the lensed far side of the disk.
const haloVertex = diskVertex
const haloFragment = /* glsl */ `
  uniform float uTime;
  varying vec2 vPos;
  ${NOISE}
  void main() {
    float r = length(vPos);
    float a = atan(vPos.y, vPos.x);
    float up = sin(a); // +1 over the top of the shadow, -1 under it
    // Photon ring: a thin bright circle just outside the shadow.
    float ring = exp(-pow((r - ${(HORIZON * 1.06).toFixed(3)}) / 0.035, 2.0)) * 1.6;
    // Lensed disk: a broad arc over the top, a thin sliver underneath.
    float width = mix(0.18, 1.15, smoothstep(-0.6, 0.9, up));
    float d = (r - ${(HORIZON * 1.1).toFixed(3)}) / width;
    float arc = exp(-d * d * 2.2) * step(${HORIZON.toFixed(2)}, r);
    float swirl = a + uTime * 0.35;
    float gas = fbm(vec3(cos(swirl) * 3.0, sin(swirl) * 3.0, r * 2.0 + uTime * 0.08));
    float beam = 1.0 + 0.5 * (-vPos.x / max(r, 0.001));
    vec3 col = vec3(1.0, 0.62, 0.25) * arc * (0.45 + 0.9 * gas) * beam * mix(0.55, 1.0, smoothstep(-1.0, 1.0, up));
    col += vec3(1.0, 0.92, 0.8) * ring;
    // Soft outer glow.
    col += vec3(1.0, 0.45, 0.15) * 0.06 * exp(-max(r - ${HORIZON.toFixed(2)}, 0.0) * 0.9) * step(${HORIZON.toFixed(2)}, r);
    gl_FragColor = vec4(col, 1.0);
  }
`

function useShader(vertexShader, fragmentShader) {
    return useMemo(() => new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        toneMapped: false,
    }), [vertexShader, fragmentShader])
}

export default function BlackHole({ position = [0, 0, 0] }) {
    const disk = useShader(diskVertex, diskFragment)
    const halo = useShader(haloVertex, haloFragment)
    const tilt = useRef()
    const diskMesh = useRef()
    const haloMesh = useRef()

    useFrame((state) => {
        const t = state.clock.elapsedTime
        diskMesh.current.material.uniforms.uTime.value = t
        haloMesh.current.material.uniforms.uTime.value = t
        if (tilt.current) tilt.current.rotation.z = Math.sin(t * 0.15) * 0.015 // a slow, barely-there wobble
    })

    return (
        <group position={position}>
            {/* Event horizon: pure black, drawn first so it hides the disk behind it. */}
            <mesh renderOrder={-1}>
                <sphereGeometry args={[HORIZON, 64, 64]} />
                <meshBasicMaterial color="#000000" />
            </mesh>

            {/* Accretion disk in the orbital plane. */}
            <group ref={tilt}>
                <mesh ref={diskMesh} rotation={[-Math.PI / 2, 0, 0]} material={disk}>
                    <ringGeometry args={[DISK_INNER, DISK_OUTER, 256, 1]} />
                </mesh>
            </group>

            {/* Photon ring and lensed arc always face the camera. */}
            <Billboard>
                <mesh ref={haloMesh} material={halo}>
                    <planeGeometry args={[HORIZON * 5, HORIZON * 5]} />
                </mesh>
            </Billboard>

            <pointLight intensity={25} color="#ff9a4a" distance={40} decay={1.6} />
        </group>
    )
}
