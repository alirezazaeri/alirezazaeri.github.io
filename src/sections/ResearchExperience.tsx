import { BookOpen, Workflow } from 'lucide-react'
import { Reveal } from '../components/Reveal'

export function ResearchExperience() {
  return (
    <div className="section split-section">
      <div className="container split-grid">
        <Reveal duration={0.94} distance={70} threshold={0.24} variant="slide-left">
          <section id="research" className="statement-card section-anchor" aria-labelledby="research-title">
            <span className="statement-icon"><BookOpen aria-hidden="true" /></span>
            <p className="eyebrow">05 / Research & Publications</p>
            <h2 id="research-title">Research in progress</h2>
            <p>Author of two AI research papers currently under peer review, focusing on efficient CNN architectures, computer vision, and deep learning models for mobile deployment.</p>
          </section>
        </Reveal>
        <Reveal delay={0.1} duration={0.94} distance={70} threshold={0.24} variant="slide-right">
          <section id="experience" className="statement-card section-anchor" aria-labelledby="experience-title">
            <span className="statement-icon"><Workflow aria-hidden="true" /></span>
            <p className="eyebrow">06 / Experience summary</p>
            <h2 id="experience-title">Engineering breadth</h2>
            <p>I have several years of experience across software engineering, Python development, artificial intelligence, machine learning, computer vision, and practical application development.</p>
          </section>
        </Reveal>
      </div>
    </div>
  )
}
