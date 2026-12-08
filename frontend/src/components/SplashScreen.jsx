import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './SplashScreen.css'

/* ────────────────────────────────────────────
   Drifting light particles
──────────────────────────────────────────── */
function useParticles(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let dpr = 1
    let particles = []
    let raf = 0

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(140, Math.round((width * height) / 14000))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 0.8 + 0.2,
        r: Math.random() * 1.6 + 0.4,
        drift: (Math.random() - 0.5) * 0.22,
        rise: -(Math.random() * 0.26 + 0.05),
        alpha: Math.random() * 0.5 + 0.15,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        ctx.beginPath()
        ctx.fillStyle = p.z > 0.62
          ? `rgba(231, 201, 156, ${p.alpha})`
          : `rgba(159, 185, 255, ${p.alpha * 0.8})`
        ctx.arc(p.x, p.y, p.r * p.z + 0.3, 0, Math.PI * 2)
        ctx.fill()

        p.y += p.rise * (reduce ? 0 : 1)
        p.x += p.drift * (reduce ? 0 : 1)

        if (p.y < -10) {
          p.y = height + 10
          p.x = Math.random() * width
        }
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10
      }
      raf = requestAnimationFrame(draw)
    }

    build()
    draw()
    window.addEventListener('resize', build)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', build)
    }
  }, [canvasRef])
}

/* ────────────────────────────────────────────
   Typewriter hook
──────────────────────────────────────────── */
function useTypewriter(text, speed = 55, startDelay = 700) {
  const [displayed, setDisplayed] = useState('')
  useEffect(() => {
    setDisplayed('')
    let i = 0
    let timer
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) clearInterval(timer)
      }, speed)
    }, startDelay)
    return () => {
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [text, speed, startDelay])
  return displayed
}

/* ────────────────────────────────────────────
   SplashScreen component
──────────────────────────────────────────── */
export default function SplashScreen() {
  const navigate = useNavigate()
  const canvasRef = useRef(null)
  useParticles(canvasRef)

  const [exiting, setExiting] = useState(false)
  const [wiping, setWiping] = useState(false)
  const [progress, setProgress] = useState(0)

  const tagline = useTypewriter(
    'Backend engineer building reliable systems and clean interfaces.',
    26,
    500
  )

  useEffect(() => {
    const steps = [
      { pct: 38, delay: 260 },
      { pct: 64, delay: 620 },
      { pct: 86, delay: 980 },
      { pct: 100, delay: 1340 },
    ]
    const timers = steps.map(({ pct, delay }) => setTimeout(() => setProgress(pct), delay))
    return () => timers.forEach(clearTimeout)
  }, [])

  const handleEnter = () => {
    if (exiting || wiping) return
    setWiping(true)
    setTimeout(() => setExiting(true), 420)
    setTimeout(() => navigate('/home'), 880)
  }

  return (
    <>
      <div className={`splash-wipe${wiping ? ' active' : ''}`} />

      <div className={`splash-screen${exiting ? ' exiting' : ''}`}>
        <canvas ref={canvasRef} className="splash-canvas" aria-hidden="true" />
        <div className="splash-orb" aria-hidden="true" />
        <div className="splash-vignette" aria-hidden="true" />

        <div className="splash-content">
          <span className="splash-monogram">
            <img src="/profile.png" alt="Piyush Hazari" />
          </span>

          <h1 className="splash-title">Piyush Hazari</h1>

          <p className="splash-subtitle">
            <span className="splash-rule" aria-hidden="true" />
            Java · Spring Boot · Microservices
            <span className="splash-rule" aria-hidden="true" />
          </p>

          <p className="splash-tagline">
            <span>{tagline}</span>
            <span className="splash-caret" aria-hidden="true" />
          </p>

          <div className="splash-progress-wrap">
            <div className="splash-progress-track">
              <div className="splash-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="splash-progress-label">
              {progress < 100 ? `Preparing experience — ${progress}%` : 'Ready'}
            </span>
          </div>

          <button
            id="splash-enter-btn"
            className="splash-enter-btn"
            onClick={handleEnter}
            aria-label="Enter portfolio"
          >
            Enter portfolio
            <span className="splash-enter-arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>

        <div className="splash-foot">
          <span>Bhubaneswar, India</span>
          <span>Portfolio © {new Date().getFullYear()}</span>
        </div>
      </div>
    </>
  )
}
