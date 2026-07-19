import { Children, cloneElement, isValidElement } from 'react'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export type RevealVariant =
  | 'fade-up'
  | 'fade-down'
  | 'fade-in'
  | 'slide-left'
  | 'slide-right'
  | 'diagonal-left'
  | 'diagonal-right'
  | 'scale-up'
  | 'soft-rotate-left'
  | 'soft-rotate-right'
  | 'blur-up'

type MotionViewport = NonNullable<ComponentProps<typeof motion.div>['viewport']>

type RevealOptions = {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  distance?: number
  threshold?: number
  staggerIndex?: number
  stagger?: number
  viewportMargin?: MotionViewport['margin']
  replay?: boolean
  variant?: RevealVariant
}

type RevealGroupProps = {
  children: ReactNode
  className?: string
  delay?: number
  stagger?: number
  threshold?: number
  viewportMargin?: MotionViewport['margin']
  replay?: boolean
}

const easeOut = [0.22, 1, 0.36, 1] as const

function hiddenState(variant: RevealVariant, distance: number) {
  switch (variant) {
    case 'fade-down':
      return { opacity: 0, y: -distance }
    case 'fade-in':
      return { opacity: 0 }
    case 'slide-left':
      return { opacity: 0, x: -distance }
    case 'slide-right':
      return { opacity: 0, x: distance }
    case 'diagonal-left':
      return { opacity: 0, x: -distance, y: distance * 0.42, scale: 0.975 }
    case 'diagonal-right':
      return { opacity: 0, x: distance, y: distance * 0.42, scale: 0.975 }
    case 'scale-up':
      return { opacity: 0, y: distance * 0.55, scale: 0.96 }
    case 'soft-rotate-left':
      return { opacity: 0, x: -distance * 0.7, y: distance * 0.45, rotate: -1.6, scale: 0.975 }
    case 'soft-rotate-right':
      return { opacity: 0, x: distance * 0.7, y: distance * 0.45, rotate: 1.6, scale: 0.975 }
    case 'blur-up':
      return { opacity: 0, y: distance, filter: 'blur(6px)' }
    case 'fade-up':
    default:
      return { opacity: 0, y: distance }
  }
}

const visibleState = { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }

function visibleStateFor(variant: RevealVariant) {
  return variant === 'blur-up' ? { ...visibleState, filter: 'blur(0px)' } : visibleState
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  duration = 0.82,
  distance = 48,
  threshold = 0.24,
  staggerIndex = 0,
  stagger = 0,
  viewportMargin = '0px 0px -56px 0px',
  replay = true,
  variant = 'fade-up',
}: RevealOptions) {
  const reduceMotion = useReducedMotion()
  const revealedState = visibleStateFor(variant)
  const variants = {
    hidden: reduceMotion ? revealedState : hiddenState(variant, distance),
    visible: revealedState,
  }
  return (
    <motion.div
      className={className}
      data-motion-reveal={variant}
      data-motion-replay={replay ? 'true' : 'false'}
      variants={variants}
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={{ once: !replay, amount: threshold, margin: viewportMargin }}
      transition={{ duration: reduceMotion ? 0 : duration, delay: reduceMotion ? 0 : delay + staggerIndex * stagger, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}

export function RevealGroup({
  children,
  className = '',
  delay = 0,
  stagger = 0.14,
  threshold = 0.22,
  viewportMargin = '0px 0px -48px 0px',
  replay = true,
}: RevealGroupProps) {
  const reduceMotion = useReducedMotion()
  const variants = {
    hidden: {},
    visible: {},
  }
  const staggeredChildren = Children.map(children, (child, index) => {
    if (!isValidElement(child)) return child
    const item = child as ReactElement<{ delay?: number }>
    return cloneElement(item, { delay: (item.props.delay ?? 0) + delay + index * stagger })
  })

  return (
    <motion.div
      className={className}
      data-motion-group="true"
      data-motion-replay={replay ? 'true' : 'false'}
      variants={reduceMotion ? undefined : variants}
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={{ once: !replay, amount: threshold, margin: viewportMargin }}
    >
      {staggeredChildren}
    </motion.div>
  )
}

export function RevealItem({
  children,
  className = '',
  delay = 0,
  duration = 0.82,
  distance = 52,
  variant = 'fade-up',
}: Pick<RevealOptions, 'children' | 'className' | 'delay' | 'duration' | 'distance' | 'variant'>) {
  const reduceMotion = useReducedMotion()
  const revealedState = visibleStateFor(variant)
  const variants = {
    hidden: {
      ...(reduceMotion ? revealedState : hiddenState(variant, distance)),
      transition: { duration: reduceMotion ? 0 : Math.min(0.46, duration * 0.58), ease: easeOut },
    },
    visible: {
      ...revealedState,
      transition: { duration: reduceMotion ? 0 : duration, delay: reduceMotion ? 0 : delay, ease: easeOut },
    },
  }

  return (
    <motion.div
      className={className}
      data-motion-item={variant}
      variants={variants}
    >
      {children}
    </motion.div>
  )
}
