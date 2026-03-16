import { useState, useEffect } from 'react'
import { FaTerminal, FaBars, FaTimes, FaMoon, FaSun, FaFileAlt, FaUser, FaCode, FaBriefcase, FaFolderOpen, FaGraduationCap, FaCertificate, FaEnvelope } from 'react-icons/fa'
import './Navbar.css'

const navLinks = [
  { id: 'about', label: 'About', icon: <FaUser /> },
  { id: 'skills', label: 'Skills', icon: <FaCode /> },
  { id: 'experience', label: 'Experience', icon: <FaBriefcase /> },
  { id: 'projects', label: 'Projects', icon: <FaFolderOpen /> },
  { id: 'education', label: 'Education', icon: <FaGraduationCap /> },
  { id: 'certificates', label: 'Certificates', icon: <FaCertificate /> },
  { id: 'contact', label: 'Contact', icon: <FaEnvelope /> },
]

function Navbar({ activeSection, isDarkMode, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    // When user starts scrolling (scroll past top 150px)
    const handleScroll = () => setScrolled(window.scrollY > 150)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <button className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <FaTerminal className="logo-icon" />
          <span className="logo-text">PH<span className="logo-blink">_</span></span>
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                onClick={() => scrollTo(link.id)}
                title={link.label}
              >
                <div className="nav-icon">{link.icon}</div>
                <div className="nav-label-wrapper">
                  <span className="nav-prefix">./</span>
                  <span className="nav-text">{link.label}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a
            href="https://drive.google.com/file/d/1Gzqeqd0CqzJYTIGU-0idYGFpQ5n1fEUh/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn"
            title="View Resume"
          >
            <FaFileAlt className="resume-icon" />
            <span>Resume</span>
          </a>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title={isDarkMode ? 'Switch to Day Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <FaSun /> : <FaMoon />}
          </button>

          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

