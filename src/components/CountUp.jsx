import { useEffect, useRef } from 'react'
import { animate, useInView } from 'framer-motion'

// Counts from 0 to `to` the first time it scrolls into view. The final value is in the HTML from
// the start, so it reads correctly without JavaScript and for screen readers.
export default function CountUp({ to, decimals = 0, duration = 1.6 }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true })
    useEffect(() => {
        if (!inView) return
        const controls = animate(0, to, {
            duration,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (v) => { if (ref.current) ref.current.textContent = v.toFixed(decimals) },
        })
        return () => controls.stop()
    }, [inView, to, decimals, duration])
    return <span ref={ref}>{to.toFixed(decimals)}</span>
}
