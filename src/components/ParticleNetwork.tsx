import { useEffect, useRef } from 'react'

type Particle = { x: number; y: number; vx: number; vy: number; radius: number; hue: number }

export function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let previousTime = 0
    let particles: Particle[] = []
    let visible = !document.hidden

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = rect.width * ratio
      canvas.height = rect.height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = reducedMotion ? 12 : rect.width < 640 ? 24 : Math.min(64, Math.floor(rect.width / 22))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        radius: Math.random() * 1.4 + 0.5,
        hue: Math.random() > 0.72 ? 268 : 194,
      }))
    }

    const draw = (time: number) => {
      if (!visible) return
      if (time - previousTime < 32 && !reducedMotion) {
        frame = requestAnimationFrame(draw)
        return
      }
      previousTime = time
      const { width, height } = canvas.getBoundingClientRect()
      context.clearRect(0, 0, width, height)

      particles.forEach((particle, index) => {
        if (!reducedMotion) {
          particle.x += particle.vx
          particle.y += particle.vy
          if (particle.x < 0 || particle.x > width) particle.vx *= -1
          if (particle.y < 0 || particle.y > height) particle.vy *= -1
        }
        context.beginPath()
        context.fillStyle = `hsla(${particle.hue}, 95%, 72%, 0.65)`
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()

        for (let secondIndex = index + 1; secondIndex < particles.length; secondIndex += 1) {
          const other = particles[secondIndex]
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y)
          if (distance < 125) {
            context.beginPath()
            context.strokeStyle = `rgba(85, 211, 255, ${(1 - distance / 125) * 0.13})`
            context.lineWidth = 0.7
            context.moveTo(particle.x, particle.y)
            context.lineTo(other.x, other.y)
            context.stroke()
          }
        }
      })
      if (!reducedMotion) frame = requestAnimationFrame(draw)
    }

    const handleVisibility = () => {
      visible = !document.hidden
      if (visible && !reducedMotion) frame = requestAnimationFrame(draw)
      else cancelAnimationFrame(frame)
    }

    resize()
    draw(0)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', handleVisibility)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className="particle-network" aria-hidden="true" />
}
