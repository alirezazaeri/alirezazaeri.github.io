import { Footer } from './components/Footer'
import { Navigation } from './components/Navigation'
import { About } from './sections/About'
import { Apps } from './sections/Apps'
import { Contact } from './sections/Contact'
import { Credentials } from './sections/Credentials'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { ResearchExperience } from './sections/ResearchExperience'
import { Skills } from './sections/Skills'

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navigation />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Apps />
        <ResearchExperience />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
