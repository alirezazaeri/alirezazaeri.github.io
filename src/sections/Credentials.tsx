import { motion, useReducedMotion } from 'motion/react'
import { Reveal } from '../components/Reveal'
import { SectionIntro } from '../components/SectionIntro'
import { certifications, education } from '../data/portfolio'

export function Credentials() {
  const reduceMotion = useReducedMotion()
  const rowGroup = reduceMotion ? undefined : {
    hidden: {},
    visible: { transition: { delayChildren: 0.28, staggerChildren: 0.12 } },
  }
  const rowMotion = reduceMotion ? undefined : {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="education" className="section section-tinted section-anchor">
      <div className="container">
        <Reveal><SectionIntro eyebrow="07 / Education & Certifications" title="Formal study, backed by continuous learning." /></Reveal>
        <div className="credentials-grid">
          <Reveal className="credential-column" duration={0.92} distance={66} threshold={0.2} variant="slide-left">
            <h3>Education</h3>
            <motion.div variants={rowGroup}>
              {education.map((item) => (
              <motion.article className="education-item" key={item.institution} variants={rowMotion} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}>
                <h4>{item.qualification}</h4>
                <p>{item.institution}</p>
              </motion.article>
              ))}
            </motion.div>
          </Reveal>
          <Reveal className="credential-column" delay={0.1} duration={0.92} distance={66} threshold={0.2} variant="slide-right">
            <h3>Certifications</h3>
            <motion.ul className="certification-list" variants={rowGroup}>
              {certifications.map((name) => <motion.li key={name} variants={rowMotion} transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}>{name}</motion.li>)}
            </motion.ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
