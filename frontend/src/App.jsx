import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SplashScreen from './components/SplashScreen'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [isDarkMode, setIsDarkMode] = useState(true)
  const location = useLocation()

  const toggleTheme = () => setIsDarkMode((prev) => !prev)

  // Sync theme class to <html> so body::before/after CRT effects are toggled
  useEffect(() => {
    const root = document.documentElement
    if (isDarkMode) {
      root.classList.remove('light-theme')
      document.body.style.backgroundColor = ''
    } else {
      root.classList.add('light-theme')
      document.body.style.backgroundColor = '#f0f4f8'
    }
  }, [isDarkMode])

  useEffect(() => {
    if (location.pathname !== '/home') return
    // Small timeout to allow the DOM to render the sections after routing
    const timer = setTimeout(() => {
      const sections = document.querySelectorAll('section[id]')
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id)
            }
          })
        },
        { rootMargin: '-50% 0px -50% 0px' }
      )
      sections.forEach((s) => observer.observe(s))
      return () => observer.disconnect()
    }, 100)

    return () => clearTimeout(timer)
  }, [location.pathname])

  return (
    <>
      <Routes>
        {/* ── Splash entry page ── */}
        <Route path="/" element={<SplashScreen isDarkMode={isDarkMode} toggleTheme={toggleTheme} />} />

        <Route path="/home" element={
          <div className={isDarkMode ? '' : 'light-theme'}>
            <Navbar activeSection={activeSection} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
            <div className="app">
              <main>
                <Hero />
                <About />
                <Skills />
                <Experience />
                <Projects />
                <Education />
                <Certificates />
                <Contact />
              </main>
              <Footer />
            </div>
          </div>
        } />
      </Routes>
    </>
  )
}

export default App
