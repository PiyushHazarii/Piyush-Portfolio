import { lazy, Suspense, useEffect, useState } from 'react'
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaChevronDown } from 'react-icons/fa'
import './Hero.css'

const Scene3D = lazy(() => import('./Scene3D'))

const TITLES = [
  'Java Backend Engineer',
  'Spring Boot Developer',
  'Microservices Engineer',
  'Distributed Systems Builder',
]

function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = TITLES[titleIndex]
    const speed = isDeleting ? 45 : 75

    if (!isDeleting && displayText === current) {
      const pause = setTimeout(() => setIsDeleting(true), 1800)
      return () => clearTimeout(pause)
    }
    if (isDeleting && displayText === '') {
      const next = setTimeout(() => {
        setIsDeleting(false)
        setTitleIndex((i) => (i + 1) % TITLES.length)
      }, 220)
      return () => clearTimeout(next)
    }
    const timer = setTimeout(() => {
      setDisplayText(
        isDeleting ? displayText.slice(0, -1) : current.slice(0, displayText.length + 1)
      )
    }, speed)
    return () => clearTimeout(timer)
  }, [displayText, isDeleting, titleIndex])

  const scrollTo = (id) => (event) => {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-grid-lines" />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="hero-status">
            <span className="status-dot" />
            Open to backend engineering opportunities
          </div>

          <h1 className="hero-title">
            Piyush <span className="hero-title-accent">Hazari</span>
          </h1>

          <div className="hero-role-line">
            <span className="role-slash">/</span>
            <span className="hero-role">{displayText}</span>
            <span className="role-caret" />
          </div>

          <p className="hero-lede">
            I engineer reliable backend systems with{' '}
            <span className="accent-gold">Java and Spring Boot</span>, scalable{' '}
            <span className="accent-ice">microservices</span>, and thoughtful distributed-system
            design. Currently building production software at ByteIQ Analytics.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary" onClick={scrollTo('projects')}>
              Explore my work
            </a>
            <a
              href="/Piyush_Resume.pdf"
              download="Piyush-Hazari-Resume.pdf"
              className="btn btn-ghost"
            >
              <FaDownload className="cta-icon" />
              Download résumé
            </a>
          </div>

          <div className="hero-social">
            <a
              href="https://github.com/PiyushHazarii"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/piyush-hazari-b338952a1/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a href="mailto:mepiyushhazari@gmail.com" className="social-btn" aria-label="Email">
              <FaEnvelope />
            </a>
            <span className="social-hint">Bhubaneswar, India · UTC+5:30</span>
          </div>
        </div>

        <div className="hero-stage">
          <div className="stage-halo" aria-hidden="true" />
          <div className="stage-canvas">
            <Suspense fallback={<div className="stage-skeleton" />}>
              <Scene3D />
            </Suspense>
          </div>

          <span className="stage-chip stage-chip-a">Spring Boot</span>
          <span className="stage-chip stage-chip-b">Microservices</span>
          <span className="stage-chip stage-chip-c">AWS</span>
        </div>
      </div>

      <div className="container">
        <div className="hero-metrics">
          <div className="metric">
            <span className="metric-value">1+</span>
            <span className="metric-label">Years in production</span>
          </div>
          <div className="metric">
            <span className="metric-value">8.3</span>
            <span className="metric-label">B.Tech GPA / 10</span>
          </div>
          <div className="metric">
            <span className="metric-value">2026</span>
            <span className="metric-label">Graduating</span>
          </div>
          <div className="metric">
            <span className="metric-value">4</span>
            <span className="metric-label">Shipped projects</span>
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#about" onClick={scrollTo('about')} aria-label="Scroll to About">
        <span>Scroll</span>
        <FaChevronDown className="scroll-icon" />
      </a>
    </section>
  )
}

export default Hero
