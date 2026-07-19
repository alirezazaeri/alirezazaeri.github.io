import { Cpu, Layers3, Smartphone } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionIntro } from '../components/SectionIntro'

const focus = [
  { icon: Cpu, label: 'Applied intelligence', text: 'ML pipelines shaped around real use cases.' },
  { icon: Layers3, label: 'End-to-end workflows', text: 'From data and modelling to evaluation and delivery.' },
  { icon: Smartphone, label: 'Mobile deployment', text: 'TensorFlow Lite integrated into Android experiences.' },
]

export function About() {
  return (
    <section id="about" className="section section-anchor">
      <div className="container about-grid">
        <Reveal><SectionIntro eyebrow="01 / About" title="Building AI that moves from model to useful product." /></Reveal>
        <Reveal className="about-copy" delay={0.08}>
          <p className="lead">I focus on artificial intelligence, machine learning, computer vision and practical application development.</p>
          <p>My work connects Python-based ML pipelines, deep learning and careful model evaluation with TensorFlow Lite deployment and Android integration. I enjoy making the full path—from experimentation to a usable, on-device application—clear and reliable.</p>
        </Reveal>
        <div className="focus-grid">
          {focus.map(({ icon: Icon, label, text }, index) => (
            <Reveal className="focus-item" delay={index * 0.06} key={label}>
              <span className="focus-icon"><Icon aria-hidden="true" /></span>
              <h3>{label}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
