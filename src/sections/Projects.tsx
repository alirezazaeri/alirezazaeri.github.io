import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { SectionIntro } from '../components/SectionIntro'
import { projects } from '../data/portfolio'

export function Projects() {
  return (
    <section id="projects" className="section section-anchor">
      <div className="container">
        <Reveal><SectionIntro eyebrow="03 / Selected projects" title="Machine learning work, documented in the open." description="A selection spanning computer vision, data science and explainable machine learning." /></Reveal>
        <div className="project-grid">
          {projects.map((project, index) => <Reveal key={project.title} delay={(index % 2) * 0.08} variant={index % 2 === 0 ? 'slide-left' : 'slide-right'}><ProjectCard project={project} index={index} /></Reveal>)}
        </div>
        <p className="project-note">ADHD projects are research-oriented classification analyses and are not clinical diagnostic systems.</p>
      </div>
    </section>
  )
}
