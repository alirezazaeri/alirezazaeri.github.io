import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type RevealVariant = 'up' | 'fade' | 'left' | 'right' | 'scale'

const revealFrom = {
  up: { opacity: 0, y: 28 },
  fade: { opacity: 0 },
  left: { opacity: 0, x: -28 },
  right: { opacity: 0, x: 28 },
  scale: { opacity: 0, y: 12, scale: 0.965 },
} as const

export function Reveal({ children, className = '', delay = 0, variant = 'up' }: { children: ReactNode; className?: string; delay?: number; variant?: RevealVariant }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : revealFrom[variant]}
      whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
