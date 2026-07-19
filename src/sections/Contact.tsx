import { GitHubIcon, LinkedInIcon } from '../components/BrandIcon'
import { ExternalLink } from '../components/ExternalLink'
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal'

export function Contact() {
  return (
    <section id="contact" className="section contact section-anchor">
      <div className="container">
        <Reveal className="contact-inner">
          <p className="eyebrow">08 / Contact</p>
          <h2>Let’s connect where the work lives.</h2>
          <p>Connect with me on GitHub and LinkedIn.</p>
          <RevealGroup className="contact-links" stagger={0.16} threshold={0.32}>
            <RevealItem className="contact-link-wrap" duration={0.86} distance={46} variant="scale-up">
              <ExternalLink href="https://github.com/alirezazaeri" className="contact-link"><GitHubIcon width={24} height={24} /><span><small>Code & projects</small>GitHub</span></ExternalLink>
            </RevealItem>
            <RevealItem className="contact-link-wrap" duration={0.86} distance={46} variant="scale-up">
              <ExternalLink href="https://www.linkedin.com/in/alirezazaeri" className="contact-link"><LinkedInIcon width={24} height={24} /><span><small>Professional profile</small>LinkedIn</span></ExternalLink>
            </RevealItem>
          </RevealGroup>
        </Reveal>
      </div>
    </section>
  )
}
