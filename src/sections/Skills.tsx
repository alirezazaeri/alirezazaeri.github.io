import { Reveal } from '../components/Reveal'
import { SectionIntro } from '../components/SectionIntro'
import { skillGroups } from '../data/portfolio'

export function Skills() {
  return (
    <section id="skills" className="section section-tinted section-anchor">
      <div className="container">
        <Reveal><SectionIntro eyebrow="02 / Skills" title="A practical toolkit for intelligent software." description="Technologies used across modelling, analysis, deployment and product development." /></Reveal>
        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <Reveal className="skill-card" delay={(index % 3) * 0.07} key={group.title} variant={index % 3 === 0 ? 'slide-left' : index % 3 === 1 ? 'fade-up' : 'slide-right'}>
              <div className="skill-heading"><span>0{index + 1}</span><h3>{group.title}</h3></div>
              <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
