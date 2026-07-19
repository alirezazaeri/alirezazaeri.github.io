import { useEffect, useMemo, useState } from 'react'
import { Menu, X } from 'lucide-react'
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
  const ids = useMemo(() => links.map(([id]) => id), [])
  const activeId = useActiveSection(ids)

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="monogram" href="#home" aria-label="AZ. — Alireza Zaeri home">AZ<span>.</span></a>
        <div className={`nav-links ${open ? 'is-open' : ''}`} id="primary-menu">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={activeId === id ? 'active' : ''} aria-current={activeId === id ? 'location' : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
        <a className="nav-github" href="https://github.com/alirezazaeri" target="_blank" rel="noopener noreferrer" aria-label="Visit Alireza Zaeri on GitHub">
          <GitHubIcon width={18} height={18} />
        </a>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="primary-menu" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setOpen((value) => !value)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
    </header>
  )
}
