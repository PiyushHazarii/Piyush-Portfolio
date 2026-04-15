import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './SplashScreen.css'

/* ────────────────────────────────────────────
   Matrix rain canvas helper
──────────────────────────────────────────── */
function useMatrixRain(canvasRef, enabled = true) {
  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const cols   = Math.floor(window.innerWidth / 16)
    const drops  = Array(cols).fill(1)
    const chars  = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ<>{}[]()#$%&'

    const draw = () => {
      ctx.fillStyle = 'rgba(0,0,10,0.07)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#c8a96e'
      ctx.font      = '14px JetBrains Mono, monospace'

      drops.forEach((y, i) => {
        const ch = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(ch, i * 16, y * 16)
        if (y * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0
        drops[i]++
      })
    }

    const id = setInterval(draw, 45)
    return () => {
      clearInterval(id)
      window.removeEventListener('resize', resize)
    }
  }, [canvasRef, enabled])
}

/* ────────────────────────────────────────────
   Typewriter hook
──────────────────────────────────────────── */
function useTypewriter(text, speed = 55, startDelay = 400) {
  const [displayed, setDisplayed] = useState('')
  useEffect(() => {
    setDisplayed('')
    let i     = 0
    let timer
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) clearInterval(timer)
      }, speed)
    }, startDelay)
    return () => { clearTimeout(start); clearInterval(timer) }
  }, [text, speed, startDelay])
  return displayed
}

/* ────────────────────────────────────────────
   SplashScreen component
──────────────────────────────────────────── */
export default function SplashScreen({ isDarkMode = true, toggleTheme }) {
  const navigate = useNavigate()
  const canvasRef = useRef(null)
  useMatrixRain(canvasRef, isDarkMode) // hide matrix rain in light mode

  const [exiting,    setExiting]    = useState(false)
  const [wiping,     setWiping]     = useState(false)
  const [progressPct, setProgressPct] = useState(0)

  const tagline = useTypewriter(
    '> Initializing portfolio.exe ... System ready.',
    40,
    1800
  )

  /* Fake loading percentage synced with the CSS animation */
  useEffect(() => {
    const steps = [
      { pct: 45,  delay: 1400 },
      { pct: 72,  delay: 2000 },
      { pct: 88,  delay: 2600 },
      { pct: 100, delay: 3200 },
    ]
    const timers = steps.map(({ pct, delay }) =>
      setTimeout(() => setProgressPct(pct), delay)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  const handleEnter = () => {
    if (exiting) return
    setWiping(true)
    // After wipe reveals fully → hide splash → navigate to home
    setTimeout(() => {
      setExiting(true)
    }, 430)
    setTimeout(() => {
      navigate('/home')
    }, 860)
  }

  return (
    <>
      {/* Green wipe overlay */}
      <div className={`splash-wipe${wiping ? ' active' : ''}`} />

      <div className={`splash-screen${exiting ? ' exiting' : ''}${isDarkMode ? '' : ' splash-light'}`}>
        {/* Matrix rain canvas */}
        <canvas ref={canvasRef} className="splash-canvas" />

        {/* Scanlines */}
        <div className="splash-scanlines" />

        {/* Vignette */}
        <div className="splash-vignette" />

        {/* Corner decorations */}
        <div className="splash-corner tl" />
        <div className="splash-corner tr" />
        <div className="splash-corner bl" />
        <div className="splash-corner br" />

        {/* Theme Toggle — top right */}
        {toggleTheme && (
          <button
            className="splash-theme-toggle"
            onClick={toggleTheme}
            title={isDarkMode ? 'Switch to Day Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle theme"
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        )}

        {/* Main content */}
        <div className="splash-content">

          {/* Boot bar */}
          <div className="splash-boot-bar">
            PIYUSH_OS v2.0.26 &nbsp;|&nbsp; BOOT SEQUENCE INITIATED &nbsp;|&nbsp; ALL SYSTEMS NOMINAL
          </div>

          {/* ASCII art row */}
          <div className="splash-ascii-top" aria-hidden="true">
            {`╔══════════════════════════════════════╗\n║  LOADING PORTFOLIO.EXE  ░░░░░░░░░░░  ║\n╚══════════════════════════════════════╝`}
          </div>

          {/* Glitchy name */}
          <h1 className="splash-title" data-text="PIYUSH">
            PIYUSH
          </h1>

          {/* Subtitle */}
          <p className="splash-subtitle">◈ &nbsp; Full-Stack Developer &nbsp; ◈</p>

          {/* Status chips */}
          <div className="splash-chips">
            <span className="splash-chip">[ JAVA ]</span>
            <span className="splash-chip">[ REACT ]</span>
            <span className="splash-chip">[ SPRING BOOT ]</span>
          </div>

          {/* Typewriter tagline */}
          <p className="splash-tagline">
            <span>{tagline}</span>
            <span className="cursor" />
          </p>

          {/* Progress bar */}
          <div className="splash-progress-wrap">
            <div className="splash-progress-label">
              <span>INITIALIZING MODULES</span>
              <span>{progressPct}%</span>
            </div>
            <div className="splash-progress-track">
              <div className="splash-progress-fill" />
            </div>
          </div>

          {/* ── THE RETRO ENTER BUTTON ── */}
          <div className="splash-btn-wrap">
            <button
              id="splash-enter-btn"
              className="splash-enter-btn"
              onClick={handleEnter}
              aria-label="Enter Portfolio"
            >
              ▶ &nbsp;EXPLORE PIYUSH'S PORTFOLIO
              <span className="btn-arrow">»</span>
            </button>
          </div>

        </div>
      </div>
    </>
  )
}
