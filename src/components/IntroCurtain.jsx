import { useEffect, useState } from 'react'

// First-visit intro. The landing page mounts underneath straight away, so the 3D scene compiles its shaders behind
// this black curtain (the expensive frames happen while nothing moves). Once frames are smooth again the curtain
// lifts and the landing's scene settles in with one continuous ease (see LandingPage), so there are no stages or cuts.
const LIFT_MS = 900
const MAX_WAIT_MS = 2500

export default function IntroCurtain({ onFade, onDone }) {
  const [lifting, setLifting] = useState(false)

  useEffect(() => {
    let raf = 0
    let last = performance.now()
    const born = last
    let smooth = 0
    let lifted = false
    let doneTimer = 0
    const lift = () => {
      if (lifted) return
      lifted = true
      cancelAnimationFrame(raf)
      setLifting(true)
      onFade()
      doneTimer = setTimeout(onDone, LIFT_MS)
    }
    // Wait for 8 consecutive frames without a stall (under 50 ms, so 30 Hz screens count as smooth), or give up.
    const frame = (now) => {
      smooth = now - last < 50 ? smooth + 1 : 0
      last = now
      if (smooth >= 8 || now - born > MAX_WAIT_MS) return lift()
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    // Any click or key lifts it at once.
    window.addEventListener('keydown', lift)
    window.addEventListener('pointerdown', lift)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(doneTimer)
      window.removeEventListener('keydown', lift)
      window.removeEventListener('pointerdown', lift)
    }
  }, [onFade, onDone])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9999] bg-black pointer-events-none flex items-end justify-center pb-12"
      style={{ opacity: lifting ? 0 : 1, transition: `opacity ${LIFT_MS}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
    >
      <span className="font-mono text-[11px] tracking-[0.4em] uppercase text-white/50">Initialising</span>
    </div>
  )
}
