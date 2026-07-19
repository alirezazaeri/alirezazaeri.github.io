import { motion, useReducedMotion } from 'motion/react'
import type { PortfolioItem } from '../data/portfolio'
import { GitHubIcon } from './BrandIcon'
import { ExternalLink } from './ExternalLink'

export function ProjectCard({ project, index }: { project: PortfolioItem; index: number }) {
  const reduceMotion = useReducedMotion()
  const imageReveal = reduceMotion ? undefined : {
    hidden: { opacity: 0, scale: 0.985 },
    visible: { opacity: 1, scale: 1 },
  }
  return (
    <motion.article className="project-card" whileHover={reduceMotion ? undefined : { y: -5 }} transition={{ duration: 0.28 }}>
      <motion.a className="project-image" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} repository`} variants={imageReveal} transition={{ duration: 0.72, delay: reduceMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}>
        <img src={project.images[0].src} alt={project.images[0].alt} loading="lazy" decoding="async" width="900" height="560" />
        <span className="project-number" aria-hidden="true">0{index + 1}</span>
      </motion.a>
      <div className="project-content">
        <p className="card-kicker">{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <ExternalLink href={project.repositoryUrl} className="text-link">
          <GitHubIcon width={17} height={17} /> View Repository
        </ExternalLink>
      </div>
    </motion.article>
  )
}
