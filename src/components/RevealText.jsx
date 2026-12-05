import { motion } from 'framer-motion'

// Letters rise out of a mask and un-blur one after another. Words stay unbroken when the line wraps.
// Screen readers get the plain text from aria-label; the animated letters are hidden from them.
export default function RevealText({ text, delay = 0, stagger = 0.035, className = '' }) {
    let i = 0
    return (
        <span className={className} aria-label={text}>
            {text.split(' ').map((word, w) => (
                <span key={w} aria-hidden="true" className="inline-block whitespace-nowrap overflow-hidden align-bottom pb-[0.08em] mr-[0.28em]">
                    {[...word].map((ch) => {
                        const n = i++
                        return (
                            <motion.span
                                key={n}
                                className="inline-block"
                                initial={{ y: '110%', opacity: 0, filter: 'blur(8px)' }}
                                animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                                transition={{ delay: delay + n * stagger, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            >
                                {ch}
                            </motion.span>
                        )
                    })}
                </span>
            ))}
        </span>
    )
}
