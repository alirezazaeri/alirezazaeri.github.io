import { MoveDown } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcon'
import { ExternalLink } from '../components/ExternalLink'
import { ParticleNetwork } from '../components/ParticleNetwork'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const entrance = (delay: number) => ({
    initial: reduceMotion ? false as const : { opacity: 0, y: 22 },
    animate: reduceMotion ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  })
  return (
    <section id="home" className="hero section-anchor" aria-labelledby="hero-title">
      <ParticleNetwork />
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p className="availability" {...entrance(0.05)}><span /> AI systems · computer vision · mobile deployment</motion.p>
          <motion.h1 id="hero-title" {...entrance(0.12)}>
            <span>Alireza</span>
            <span className="outline-name">Zaeri</span>
          </motion.h1>
          <motion.p className="hero-role" {...entrance(0.2)}>AI Engineer <span className="role-separator" aria-hidden="true" /> Machine Learning Engineer <span className="role-separator" aria-hidden="true" /> Computer Vision</motion.p>
          <motion.p className="hero-summary" {...entrance(0.28)}>
            I develop end-to-end machine learning solutions and practical AI applications, from Python-based workflows and computer vision models to on-device mobile experiences.
          </motion.p>
          <motion.div className="hero-actions" {...entrance(0.36)}>
            <a href="#projects" className="button button-primary">View Projects <MoveDown size={17} aria-hidden="true" /></a>
            <ExternalLink href="https://github.com/alirezazaeri" className="button button-secondary"><GitHubIcon width={18} height={18} /> GitHub</ExternalLink>
            <ExternalLink href="https://www.linkedin.com/in/alirezazaeri" className="button button-quiet"><LinkedInIcon width={18} height={18} /> LinkedIn</ExternalLink>
          </motion.div>
        </div>
        <motion.aside className="hero-index" aria-label="Portfolio focus areas" {...entrance(0.44)}>
          <p>Selected focus</p>
          <ol>
            <li><span>01</span> Applied AI</li>
            <li><span>02</span> Computer Vision</li>
            <li><span>03</span> Mobile AI</li>
          </ol>
        </motion.aside>
      </div>
      <a className="scroll-cue" href="#about"><span>Scroll to explore</span><MoveDown aria-hidden="true" size={17} /></a>
    </section>
  )
}
