import { useEffect, useMemo, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { useActiveSection } from '../hooks/useActiveSection'
import { GitHubIcon } from './BrandIcon'

const links = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['apps', 'Apps'],
  ['research', 'Research'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['contact', 'Contact'],
] as const

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const ids = useMemo(() => links.map(([id]) => id), [])
  const activeId = useActiveSection(ids)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.22 })

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    const handleResize = () => window.innerWidth > 860 && setOpen(false)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        requestAnimationFrame(() => menuButtonRef.current?.focus())
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const focusTimer = open
      ? window.setTimeout(() => menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true }), 50)
      : undefined
    return () => {
      document.body.classList.remove('menu-open')
      if (focusTimer !== undefined) window.clearTimeout(focusTimer)
    }
  }, [open])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'menu-visible' : ''}`}>
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="monogram" href="#home" aria-label="AZ. — Alireza Zaeri home">AZ<span>.</span></a>
        <div className={`nav-links ${open ? 'is-open' : ''}`} id="primary-menu" ref={menuRef}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={activeId === id ? 'active' : ''} aria-current={activeId === id ? 'location' : undefined} onClick={() => {
              const restoreFocus = open
              setOpen(false)
              if (restoreFocus) requestAnimationFrame(() => menuButtonRef.current?.focus())
            }}>
              {label}
            </a>
          ))}
        </div>
        <a className="nav-github" href="https://github.com/alirezazaeri" target="_blank" rel="noopener noreferrer" aria-label="Visit Alireza Zaeri on GitHub">
          <GitHubIcon width={18} height={18} />
        </a>
        <button ref={menuButtonRef} className="menu-button" type="button" aria-expanded={open} aria-controls="primary-menu" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setOpen((value) => !value)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
      {!reduceMotion && <motion.div className="scroll-progress" style={{ scaleX: smoothProgress }} aria-hidden="true" />}
    </header>
  )
}
