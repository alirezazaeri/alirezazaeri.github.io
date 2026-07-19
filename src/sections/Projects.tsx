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
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              duration={index < 2 ? 0.9 : 0.96}
              distance={index < 2 ? 62 : 70}
              stagger={0.14}
              staggerIndex={index % 2}
              threshold={0.22}
              variant={index < 2 ? (index % 2 === 0 ? 'slide-left' : 'slide-right') : (index % 2 === 0 ? 'diagonal-left' : 'diagonal-right')}
            >
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
        <p className="project-note">ADHD projects are research-oriented classification analyses and are not clinical diagnostic systems.</p>
      </div>
    </section>
  )
}
