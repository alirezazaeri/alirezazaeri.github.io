import { ExternalLink } from '../components/ExternalLink'
import { AppCard } from '../components/AppCard'
import { Reveal } from '../components/Reveal'
import { SectionIntro } from '../components/SectionIntro'
import { applications } from '../data/portfolio'

export function Apps() {
  return (
    <section id="apps" className="section section-tinted section-anchor">
      <div className="container">
        <Reveal><SectionIntro eyebrow="04 / Published Android applications" title="Computer vision, delivered on-device." description="Offline-first mobile experiences built with Kotlin, Jetpack Compose and TensorFlow Lite." /></Reveal>
        <div className="app-grid">{applications.map((app, index) => <Reveal key={app.title} duration={0.96} distance={64} stagger={0.17} staggerIndex={index} threshold={0.2} variant={index === 0 ? 'soft-rotate-left' : 'soft-rotate-right'}><AppCard app={app} /></Reveal>)}</div>
        <Reveal className="developer-link"><ExternalLink href="https://play.google.com/store/apps/developer?id=Alireza+Zaeri+%26+Fatemeh+Sabourinia">View the complete Google Play developer page</ExternalLink></Reveal>
      </div>
    </section>
  )
}
