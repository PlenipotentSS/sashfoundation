import { useEffect, useState } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav id="nav" className={scrolled ? 'scrolled' : ''}>
      <div className="container nav-inner">
        <a href="#hero" aria-label="SASH Foundation home">
          <img src="/sash_foundation_logo.png" alt="SASH Foundation" className="nav-logo" />
        </a>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          <li><a href="#about" onClick={closeMenu}>About</a></li>
          <li><a href="#why" onClick={closeMenu}>Why We Give</a></li>
          <li><a href="#contact" className="nav-cta" onClick={closeMenu}>Connect With Us</a></li>
        </ul>

        <button
          className="nav-hamburger"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(open => !open)}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
