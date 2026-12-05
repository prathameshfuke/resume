import { motion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

// A card that rises in when scrolled into view (staggered by index), lifts on hover, and carries a
// soft spotlight that follows the cursor. `as` picks the element: 'div', 'article', 'li'.
export default function MotionCard({ as = 'div', index = 0, lift = true, className = '', children, ...rest }) {
    const Tag = motion[as]
    const track = (e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    return (
        <Tag
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: (index % 6) * 0.07, ease: EASE }}
            whileHover={lift ? { y: -4, transition: { duration: 0.25 } } : undefined}
            onMouseMove={track}
            className={`relative group/card ${className}`}
            {...rest}
        >
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"
                style={{ background: 'radial-gradient(420px circle at var(--mx) var(--my), rgba(255, 168, 92, 0.09), transparent 60%)' }}
            />
            {children}
        </Tag>
    )
}
