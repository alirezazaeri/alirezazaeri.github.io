import { Cpu, Layers3, Smartphone } from 'lucide-react'
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal'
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
        <Reveal className="about-copy" delay={0.08} variant="slide-right">
          <p className="lead">I focus on artificial intelligence, machine learning, computer vision and practical application development.</p>
          <p>My work connects Python-based ML pipelines, deep learning and careful model evaluation with TensorFlow Lite deployment and Android integration. I enjoy making the full path clear and reliable: from experimentation to a usable on-device application.</p>
        </Reveal>
        <RevealGroup className="focus-grid" stagger={0.15} threshold={0.24}>
          {focus.map(({ icon: Icon, label, text }, index) => (
            <RevealItem className="focus-item" duration={0.9} distance={62} key={label} variant={index === 0 ? 'slide-left' : index === 1 ? 'scale-up' : 'slide-right'}>
              <span className="focus-icon"><Icon aria-hidden="true" /></span>
              <h3>{label}</h3>
              <p>{text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
