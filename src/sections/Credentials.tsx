import { Reveal } from '../components/Reveal'
import { SectionIntro } from '../components/SectionIntro'
import { certifications, education } from '../data/portfolio'

export function Credentials() {
  return (
    <section id="education" className="section section-tinted section-anchor">
      <div className="container">
        <Reveal><SectionIntro eyebrow="07 / Education & Certifications" title="Formal study, backed by continuous learning." /></Reveal>
        <div className="credentials-grid">
          <Reveal className="credential-column" variant="slide-left">
            <h3>Education</h3>
            {education.map((item) => (
              <article className="education-item" key={item.institution}>
                <h4>{item.qualification}</h4>
                <p>{item.institution}</p>
              </article>
            ))}
          </Reveal>
          <Reveal className="credential-column" delay={0.08} variant="slide-right">
            <h3>Certifications</h3>
            <ul className="certification-list">
              {certifications.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
