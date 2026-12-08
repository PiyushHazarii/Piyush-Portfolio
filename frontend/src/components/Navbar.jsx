import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { FaBars, FaTimes, FaArrowDown, FaSun, FaMoon } from 'react-icons/fa'
import { useTheme } from '../theme'
import './Navbar.css'

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [dockVisible, setDockVisible] = useState(false)
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggle: toggleTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(y > 24)
      setDockVisible(y > 180)
      setProgress(max > 0 ? Math.min(y / max, 1) : 0)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const scrollTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="nav-inner">
        <button
          className="brand"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <span className="brand-mark">
            <img src="/profile.png" alt="Piyush Hazari" />
          </span>
          <span className="brand-text">
            <span className="brand-name">Piyush Hazari</span>
            <span className="brand-role">Backend Engineer</span>
          </span>
        </button>

        <div className="nav-links">
          {navLinks.map((link) => (
            <button
              key={link.id}
              className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
              onClick={() => scrollTo(link.id)}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>

          <a
            href="/Piyush_Resume.pdf"
            download="Piyush-Hazari-Resume.pdf"
            className="btn btn-primary nav-resume"
          >
            Résumé
            <FaArrowDown className="nav-resume-icon" />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      <div className="mobile-drawer">
        {navLinks.map((link, index) => (
          <button
            key={link.id}
            className={`drawer-link ${activeSection === link.id ? 'active' : ''}`}
            onClick={() => scrollTo(link.id)}
            style={{ animationDelay: `${index * 40}ms` }}
          >
            <span className="drawer-index">{String(index + 1).padStart(2, '0')}</span>
            {link.label}
          </button>
        ))}
        <a
          href="/Piyush_Resume.pdf"
          download="Piyush-Hazari-Resume.pdf"
          className="btn btn-primary drawer-resume"
        >
          Download Résumé
        </a>
      </div>
    </nav>

      {/* Slides in from the left once the hero is scrolled past.
          Portalled to <body> so no transformed ancestor can capture position:fixed. */}
      {createPortal(
        <aside
          className={`side-dock ${dockVisible ? 'visible' : ''}`}
          aria-label="Section navigation"
        >
        <div className="dock-rail">
          <span className="dock-progress-track" aria-hidden="true">
            <span className="dock-progress" style={{ transform: `scaleY(${progress})` }} />
          </span>

          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`dock-item ${activeSection === link.id ? 'active' : ''}`}
              onClick={() => scrollTo(link.id)}
              aria-current={activeSection === link.id ? 'true' : undefined}
            >
              <span className="dock-dot" aria-hidden="true" />
              <span className="dock-label">{link.label}</span>
            </button>
          ))}
          </div>
        </aside>,
        document.body
      )}
    </>
  )
}

export default Navbar
