import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaChevronDown } from 'react-icons/fa'
import './Hero.css'

const TITLES = ['Backend Developer', 'Java Engineer', 'Spring Boot Specialist', 'Cloud Enthusiast', 'Problem Solver']

function MatrixRain({ canvasRef }) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const fontSize = 14
    const cols = Math.floor(canvas.width / fontSize)
    const drops = Array(cols).fill(1)
    const chars = '01アイウエオカキクケコJAVASPRINGBOOT</>[]{}()=>'

    const draw = () => {
      ctx.fillStyle = 'rgba(10,10,15,0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'rgba(200,169,110,0.4)'
      ctx.font = `${fontSize}px JetBrains Mono`

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(text, i * fontSize, drops[i] * fontSize)
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0
        drops[i]++
      }
    }

    const interval = setInterval(draw, 50)
    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)
    return () => { clearInterval(interval); window.removeEventListener('resize', handleResize) }
  }, [canvasRef])
  return null
}

function Hero() {
  const canvasRef = useRef(null)
  const [titleIndex, setTitleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // Typewriter effect
  useEffect(() => {
    const current = TITLES[titleIndex]
    const speed = isDeleting ? 60 : 100

    if (!isDeleting && displayText === current) {
      const pause = setTimeout(() => setIsDeleting(true), 1800)
      return () => clearTimeout(pause)
    }
    if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setTitleIndex((i) => (i + 1) % TITLES.length)
      return
    }

    const timer = setTimeout(() => {
      setDisplayText(
        isDeleting ? current.slice(0, displayText.length - 1) : current.slice(0, displayText.length + 1)
      )
    }, speed)
    return () => clearTimeout(timer)
  }, [displayText, isDeleting, titleIndex])

  return (
    <section id="hero" className="hero-section">
      <canvas ref={canvasRef} className="matrix-canvas" />
      <MatrixRain canvasRef={canvasRef} />

      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          <span>Available for opportunities</span>
        </div>

        <div className="hero-name-wrapper">
          <p className="hero-greeting">$ whoami</p>
          <h1 className="hero-name glitch" data-text="Piyush Hazari">Piyush Hazari</h1>
        </div>

        <div className="hero-title-wrapper">
          <span className="title-prefix">&gt;&gt; </span>
          <span className="hero-title">{displayText}</span>
          <span className="cursor" />
        </div>

        <p className="hero-description">
          CSE student passionate about building robust backend systems with{' '}
          <span className="highlight-green">Java & Spring Boot</span>,
          designing scalable <span className="highlight-amber">microservices</span>,
          and deploying to the <span className="highlight-cyan">cloud</span>.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}>
            View Projects
          </a>
          <a href="#contact" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
            Contact Me
          </a>
        </div>

        <div className="hero-social">
          <a href="https://github.com/PiyushHazarii" target="_blank" rel="noopener noreferrer" className="social-btn" title="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/piyush-hazari-b338952a1/" target="_blank" rel="noopener noreferrer" className="social-btn" title="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="mailto:mepiyushhazari@gmail.com" className="social-btn" title="Email">
            <FaEnvelope />
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-num">5+</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-num">1+</span>
            <span className="stat-label">Experience</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-num">8.1</span>
            <span className="stat-label">GPA</span>
          </div>
        </div>
      </div>

      <a className="scroll-down" href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) }}>
        <FaChevronDown className="bounce" />
      </a>
    </section>
  )
}

export default Hero
