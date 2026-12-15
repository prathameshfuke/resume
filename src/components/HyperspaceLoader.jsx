import { useEffect, useRef, useState } from 'react'

// Warp intro: stars stretch into streaks, curl inward, and a dark tunnel closes on the centre until only a warm
// photon ring is left, the same size and place as the landing page's black hole. The landing page is mounted
// under this overlay from the start; the warp waits on its first frame until the 3D scene has compiled (frames
// are smooth again), so the expensive work never lands mid-flight. Then the overlay fades and the holes swap.
const FADE_AT = 3.1
const END_AT = 4.1

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
const FRAG = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uT;
float h(float n){return fract(sin(n*127.1)*43758.5453);}

// One ring of radial slots; each slot holds one star flying outward from the centre.
// Widths are in screen pixels so every streak stays a clean hairline at any resolution.
float layer(vec2 p, float N, float seed, float w, float ts) {
  float px = 1.0 / uRes.y;
  float r = length(p);
  float sl = (atan(p.y, p.x) / 6.2831853 + 0.5) * N;
  float id = floor(sl);
  float f = fract(sl) - 0.5;
  float hs = h(id + seed);
  float hs2 = h(id * 1.7 + seed + 9.0);
  float z = fract(hs * 7.0 + ts * (0.12 + hs2 * 0.3));
  float head = z * z * 1.2;
  float len = w * (0.03 + 0.5 * z * z);
  // Keep each star well inside its slot so it is never clipped at a slot edge.
  float lat = (f - (hs - 0.5) * 0.3) * r * 6.2831853 / N;
  float half_w = px * (0.7 + 0.9 * z);
  float u = (head - r) / max(len, px * 3.0);
  float body = smoothstep(half_w, 0.0, abs(lat)) * step(0.0, u) * step(u, 1.0) * pow(1.0 - u, 1.6);
  float tip = smoothstep(px * 3.0, 0.0, length(vec2(lat, head - r)));
  float still = 1.0 - min(w * 5.0, 1.0);
  float vis = (0.4 + 0.6 * hs2) * smoothstep(0.02, 0.2, z) * smoothstep(0.04, 0.16, r);
  return (body * min(w * 4.0, 1.0) + tip * (0.5 + 0.5 * still)) * vis;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uT;
  float w = smoothstep(0.5, 2.1, t) * (1.0 - smoothstep(2.4, 3.2, t));
  float ts = 0.25 * t + 1.6 * smoothstep(0.4, 2.6, t);
  // The streaks curl around the centre as we fall in.
  float r0 = length(p);
  float ang = smoothstep(1.6, 2.9, t) * 0.4 / (r0 + 0.25);
  float c = cos(ang), s = sin(ang);
  vec2 q = mat2(c, -s, s, c) * p;

  float stars = layer(q, 70.0, 1.0, w, ts) + layer(q, 110.0, 5.0, w, ts) + layer(q, 170.0, 11.0, w, ts);
  vec3 cool = vec3(0.72, 0.84, 1.0);
  vec3 warm = vec3(1.0, 0.78, 0.5);
  vec3 col = stars * (1.0 - smoothstep(2.7, 3.3, t)) * mix(cool, warm, smoothstep(1.8, 2.8, t));

  // Dark tunnel closing from the screen edge down to the landing hole's shadow, ringed by the photon ring.
  float on = smoothstep(1.9, 2.4, t);
  float e = smoothstep(2.0, 3.2, t);
  e = 1.0 - pow(1.0 - e, 3.0);
  float R = mix(1.0, 0.067, e);
  col *= mix(1.0, smoothstep(R * 0.97, R, r0), on);
  float d = (r0 - R) / 0.0045;
  float ring = exp(-d * d) * 1.3 + exp(-max(r0 - R, 0.0) * 30.0) * 0.22 * step(R * 0.97, r0);
  col += vec3(1.0, 0.82, 0.58) * ring * on * (0.25 + 0.75 * e);
  col = 1.0 - exp(-col * 1.5);
  gl_FragColor = vec4(col, 1.0);
}`

export default function HyperspaceLoader({ onFade, onDone }) {
  const canvas = useRef(null)
  const [fading, setFading] = useState(false)
  const [textGone, setTextGone] = useState(false)
  const cb = useRef({ onFade, onDone })
  useEffect(() => { cb.current = { onFade, onDone } })

  useEffect(() => {
    const el = canvas.current
    const gl = el.getContext('webgl', { antialias: false, alpha: false })
    let raf = 0
    let faded = false
    let textOff = false
    let skip = false
    let t = 0
    let last = performance.now()
    const born = last
    let smooth = 0 // consecutive smooth frames while warming up
    let warm = false
    const finish = () => { cancelAnimationFrame(raf); cb.current.onFade(); cb.current.onDone() }
    if (!gl) { finish(); return }

    const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); return x }
    const prog = gl.createProgram()
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { finish(); return }
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const uRes = gl.getUniformLocation(prog, 'uRes')
    const uT = gl.getUniformLocation(prog, 'uT')

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      el.width = Math.round(window.innerWidth * dpr)
      el.height = Math.round(window.innerHeight * dpr)
      gl.viewport(0, 0, el.width, el.height)
    }
    resize()
    window.addEventListener('resize', resize)

    const frame = (now) => {
      const dt = (now - last) / 1000
      last = now
      // Hold the first frame until the landing's 3D scene has stopped stalling the main thread (max 2.5s).
      if (!warm) {
        smooth = dt < 0.034 ? smooth + 1 : 0
        warm = smooth >= 6 || now - born > 2500
      } else {
        // ponytail: capped step, so a dropped frame slows the warp for a moment instead of skipping it.
        t += Math.min(dt, 1 / 30)
      }
      if (skip) t = Math.max(t, FADE_AT - 0.3)
      gl.uniform2f(uRes, el.width, el.height)
      gl.uniform1f(uT, Math.min(t, 3.6))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (t > 1.8 && !textOff) { textOff = true; setTextGone(true) }
      if (t >= FADE_AT && !faded) { faded = true; setFading(true); cb.current.onFade() }
      if (t >= END_AT) return cb.current.onDone()
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    // Any click or key skips ahead to the fade.
    const onSkip = () => { skip = true }
    window.addEventListener('keydown', onSkip)
    window.addEventListener('pointerdown', onSkip)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', onSkip)
      window.removeEventListener('pointerdown', onSkip)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9999] bg-black pointer-events-none"
      style={{ opacity: fading ? 0 : 1, transition: 'opacity 1s ease-in-out' }}
    >
      <canvas ref={canvas} className="absolute inset-0 w-full h-full block" />
      <div
        className="absolute bottom-12 inset-x-0 text-center font-mono text-[11px] tracking-[0.4em] uppercase text-white/60"
        style={{ opacity: textGone ? 0 : 1, transition: 'opacity 0.6s' }}
      >
        Initialising
      </div>
    </div>
  )
}
