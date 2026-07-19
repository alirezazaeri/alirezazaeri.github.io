import { Reveal } from './Reveal'

export function Footer() {
  return (
    <footer className="site-footer">
      <Reveal className="container" distance={36} duration={0.82} threshold={0.25} viewportMargin="0px" variant="fade-up">
        <div className="footer-inner">
          <p>© {new Date().getFullYear()} Alireza Zaeri</p>
          <a href="#home">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </Reveal>
    </footer>
  )
}
