import { motion, useReducedMotion } from 'motion/react'
import { Play } from 'lucide-react'
import type { PortfolioItem } from '../data/portfolio'
import { GitHubIcon } from './BrandIcon'
import { ExternalLink } from './ExternalLink'

export function AppCard({ app }: { app: PortfolioItem }) {
  const reduceMotion = useReducedMotion()
  const accentClass = app.title === 'Dog Breed Identifier' ? 'app-card-cyan' : 'app-card-violet'
  const phoneReveal = reduceMotion ? undefined : {
    hidden: { opacity: 0.72, y: 30, scale: 0.985 },
    visible: { opacity: 1, y: 0, scale: 1 },
  }
  const buttonReveal = reduceMotion ? undefined : {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
  }
  return (
    <motion.article className={`app-card ${accentClass}`} whileHover={reduceMotion ? undefined : { y: -5 }} transition={{ duration: 0.28 }}>
      <motion.div className="phone-stage" variants={phoneReveal} transition={{ duration: 0.82, delay: reduceMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}>
        {app.images.map((image, index) => (
          <div className={`phone-frame phone-${index + 1}`} key={image.src}>
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
          </div>
        ))}
      </motion.div>
      <div className="app-content">
        <p className="card-kicker">Published Android application</p>
        <h3>{app.title}</h3>
        <p>{app.description}</p>
        <ul className="tag-list" aria-label={`${app.title} technologies`}>
          {app.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <motion.div className="button-row" variants={buttonReveal} transition={{ duration: 0.62, delay: reduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}>
          <ExternalLink href={app.repositoryUrl} className="button button-secondary"><GitHubIcon width={17} height={17} /> Repository</ExternalLink>
          <ExternalLink href={app.googlePlayUrl} className="button button-primary"><Play size={16} aria-hidden="true" fill="currentColor" /> Google Play</ExternalLink>
        </motion.div>
      </div>
    </motion.article>
  )
}
