import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  const handleTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-monogram">
              <img src="/profile.png" alt="Piyush Hazari" />
            </span>
            <div>
              <span className="footer-name">Piyush Hazari</span>
              <span className="footer-role">Java · Spring Boot · React</span>
            </div>
          </div>

          <div className="footer-social">
            <a
              href="https://github.com/PiyushHazarii"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/piyush-hazari-b338952a1/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:mepiyushhazari@gmail.com"
              className="footer-social-link"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
            <button
              type="button"
              className="footer-social-link footer-top-btn"
              onClick={handleTop}
              aria-label="Back to top"
            >
              <FaArrowUp />
            </button>
          </div>
        </div>

        <div className="footer-line" />

        <div className="footer-bottom">
          <span>© {year} Piyush Hazari. All rights reserved.</span>
          <span className="footer-built">Designed &amp; built with React, Three.js and Spring Boot</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
