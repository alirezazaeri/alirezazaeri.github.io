import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
  depth: number
  hue: number
  phase: number
}

const DESKTOP_PARTICLES = 72
const TABLET_PARTICLES = 46
const MOBILE_PARTICLES = 28
const STATIC_PARTICLES = 14
const TARGET_FRAME_MS = 1000 / 30

export function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    let reducedMotion = motionQuery.matches
    let frame = 0
    let resizeFrame = 0
    let previousTime = 0
    let width = 0
    let height = 0
    let particles: Particle[] = []
    let visible = !document.hidden
    const pointer = { x: 0, y: 0, active: false }

    const particleCount = () => {
      if (reducedMotion) return STATIC_PARTICLES
      if (width < 640) return MOBILE_PARTICLES
      if (width < 1100) return TABLET_PARTICLES
      return DESKTOP_PARTICLES
    }

    const createParticles = () => {
      const count = particleCount()
      const columns = Math.ceil(Math.sqrt(count * (width / Math.max(height, 1))))
      const rows = Math.ceil(count / columns)
      const cellWidth = width / columns
      const cellHeight = height / rows

      particles = Array.from({ length: count }, (_, index) => {
        const column = index % columns
        const row = Math.floor(index / columns)
        const depth = 0.45 + Math.random() * 0.55
        const speed = (5 + Math.random() * 7) * depth
        const angle = Math.random() * Math.PI * 2
        return {
          x: (column + 0.18 + Math.random() * 0.64) * cellWidth,
          y: (row + 0.18 + Math.random() * 0.64) * cellHeight,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 0.65 + depth * 1.25,
          alpha: 0.38 + depth * 0.48,
          depth,
          hue: Math.random() > 0.72 ? 268 : 194,
          phase: Math.random() * Math.PI * 2,
        }
      })
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      createParticles()
    }

    const draw = (time: number) => {
      if (!visible) return
      const elapsed = time - previousTime
      if (!reducedMotion && elapsed < TARGET_FRAME_MS) {
        frame = requestAnimationFrame(draw)
        return
      }
      const deltaSeconds = previousTime === 0 ? 0 : Math.min(elapsed, 80) / 1000
      previousTime = time
      context.clearRect(0, 0, width, height)

      particles.forEach((particle, index) => {
        if (!reducedMotion) {
          const drift = Math.sin(time * 0.00024 + particle.phase) * 0.7
          particle.x += (particle.vx + drift) * deltaSeconds
          particle.y += (particle.vy + Math.cos(time * 0.0002 + particle.phase) * 0.55) * deltaSeconds

          if (pointer.active) {
            const dx = pointer.x - particle.x
            const dy = pointer.y - particle.y
            const pointerDistance = Math.hypot(dx, dy)
            if (pointerDistance < 170 && pointerDistance > 1) {
              const influence = (1 - pointerDistance / 170) * 2.4 * particle.depth
              particle.x += (dx / pointerDistance) * influence * deltaSeconds
              particle.y += (dy / pointerDistance) * influence * deltaSeconds
            }
          }

          const margin = 18
          if (particle.x < -margin) particle.x = width + margin
          if (particle.x > width + margin) particle.x = -margin
          if (particle.y < -margin) particle.y = height + margin
          if (particle.y > height + margin) particle.y = -margin
        }

        let connections = 0
        const threshold = width < 640 ? 112 : 148
        for (let secondIndex = index + 1; secondIndex < particles.length && connections < 3; secondIndex += 1) {
          const other = particles[secondIndex]
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y)
          if (distance < threshold) {
            const depth = Math.min(particle.depth, other.depth)
            const lineAlpha = (1 - distance / threshold) * 0.2 * depth
            context.beginPath()
            context.strokeStyle = particle.hue === 268 || other.hue === 268
              ? `rgba(154, 130, 255, ${lineAlpha * 0.72})`
              : `rgba(91, 215, 255, ${lineAlpha})`
            context.lineWidth = 0.55 + depth * 0.35
            context.moveTo(particle.x, particle.y)
            context.lineTo(other.x, other.y)
            context.stroke()
            connections += 1
          }
        }

        const pulse = reducedMotion ? 1 : 0.88 + Math.sin(time * 0.001 + particle.phase) * 0.12
        context.beginPath()
        context.fillStyle = `hsla(${particle.hue}, 96%, 73%, ${particle.alpha * pulse})`
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()

        if (particle.depth > 0.82) {
          context.beginPath()
          context.fillStyle = `hsla(${particle.hue}, 96%, 70%, ${particle.alpha * 0.11})`
          context.arc(particle.x, particle.y, particle.radius * 3.2, 0, Math.PI * 2)
          context.fill()
        }
      })

      if (!reducedMotion) frame = requestAnimationFrame(draw)
    }

    const handleResize = () => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(() => {
        resize()
        previousTime = 0
        if (reducedMotion) draw(0)
      })
    }

    const handlePointer = (event: PointerEvent) => {
      if (reducedMotion || !pointerQuery.matches) {
        pointer.active = false
        return
      }
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height
    }

    const handleVisibility = () => {
      visible = !document.hidden
      cancelAnimationFrame(frame)
      if (visible && !reducedMotion) {
        previousTime = 0
        frame = requestAnimationFrame(draw)
      }
    }

    const handleMotionPreference = () => {
      reducedMotion = motionQuery.matches
      pointer.active = false
      cancelAnimationFrame(frame)
      resize()
      previousTime = 0
      draw(0)
    }

    resize()
    draw(0)
    window.addEventListener('resize', handleResize)
    if (pointerQuery.matches) window.addEventListener('pointermove', handlePointer, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    motionQuery.addEventListener('change', handleMotionPreference)

    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(resizeFrame)
      window.removeEventListener('resize', handleResize)
      if (pointerQuery.matches) window.removeEventListener('pointermove', handlePointer)
      document.removeEventListener('visibilitychange', handleVisibility)
      motionQuery.removeEventListener('change', handleMotionPreference)
    }
  }, [])

  return (
    <div className="ai-background" aria-hidden="true">
      <div className="ambient-glow ambient-glow-cyan" />
      <div className="ambient-glow ambient-glow-violet" />
      <canvas ref={canvasRef} className="particle-network" />
    </div>
  )
}
