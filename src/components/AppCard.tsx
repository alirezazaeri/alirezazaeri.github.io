import { motion, useReducedMotion } from 'motion/react'
import { Play } from 'lucide-react'
import type { PortfolioItem } from '../data/portfolio'
import { GitHubIcon } from './BrandIcon'
import { ExternalLink } from './ExternalLink'

export function AppCard({ app }: { app: PortfolioItem }) {
  const reduceMotion = useReducedMotion()
  const accentClass = app.title === 'Dog Breed Identifier' ? 'app-card-cyan' : 'app-card-violet'
  return (
    <motion.article className={`app-card ${accentClass}`} whileHover={reduceMotion ? undefined : { y: -3 }} transition={{ duration: 0.24 }}>
      <div className="phone-stage" role="group" aria-label={`${app.title} application screenshots`}>
        {app.images.map((image, index) => (
          <div className={`phone-frame phone-${index + 1}`} key={image.src}>
            <img src={image.src} alt={image.alt} loading="lazy" />
          </div>
        ))}
      </div>
      <div className="app-content">
        <p className="card-kicker">Published Android application</p>
        <h3>{app.title}</h3>
        <p>{app.description}</p>
        <ul className="tag-list" aria-label={`${app.title} technologies`}>
          {app.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="button-row">
          <ExternalLink href={app.repositoryUrl} className="button button-secondary"><GitHubIcon width={17} height={17} /> Repository</ExternalLink>
          <ExternalLink href={app.googlePlayUrl} className="button button-primary"><Play size={16} aria-hidden="true" fill="currentColor" /> Google Play</ExternalLink>
        </div>
      </div>
    </motion.article>
  )
}
