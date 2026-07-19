import { motion } from 'motion/react'

export function SectionIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <header className="section-intro">
      <motion.p className="eyebrow" variants={{ hidden: { opacity: 0, x: -18 }, visible: { opacity: 1, x: 0 } }} transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}>
        {eyebrow}<motion.span className="eyebrow-rule" aria-hidden="true" variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }} transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }} />
      </motion.p>
      <motion.h2 variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.82, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}>{title}</motion.h2>
      {description && <motion.p className="section-description" variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}>{description}</motion.p>}
    </header>
  )
}
