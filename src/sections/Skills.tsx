import { motion, useReducedMotion } from 'motion/react'
import { Reveal } from '../components/Reveal'
import { SectionIntro } from '../components/SectionIntro'
import { skillGroups } from '../data/portfolio'

export function Skills() {
  const reduceMotion = useReducedMotion()
  const tagListMotion = reduceMotion ? undefined : {
    hidden: {},
    visible: { transition: { delayChildren: 0.38, staggerChildren: 0.035 } },
  }
  const tagMotion = reduceMotion ? undefined : {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
  }
  const cardVariants = ['slide-left', 'fade-up', 'slide-right', 'soft-rotate-left', 'fade-up', 'soft-rotate-right'] as const

  return (
    <section id="skills" className="section section-tinted section-anchor">
      <div className="container">
        <Reveal><SectionIntro eyebrow="02 / Skills" title="A practical toolkit for intelligent software." description="Technologies used across modelling, analysis, deployment and product development." /></Reveal>
        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <Reveal className="skill-card" duration={0.88} distance={index < 3 ? 58 : 64} key={group.title} stagger={0.13} staggerIndex={index % 3} threshold={0.24} viewportMargin="0px 0px -36px 0px" variant={cardVariants[index]}>
              <div className="skill-heading"><span>0{index + 1}</span><h3>{group.title}</h3></div>
              <motion.ul variants={tagListMotion}>{group.skills.map((skill) => <motion.li key={skill} variants={tagMotion} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}>{skill}</motion.li>)}</motion.ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
