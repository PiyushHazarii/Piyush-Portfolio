import { FaGithub, FaLinkedin, FaEnvelope, FaTerminal, FaHeart } from 'react-icons/fa'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <FaTerminal className="fb-icon" />
            <span className="fb-name">Piyush Hazari</span>
          </div>
          <div className="footer-social">
            <a href="https://github.com/PiyushHazarii" target="_blank" rel="noopener noreferrer" className="fsocial-link">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/piyush-hazari-b338952a1/" target="_blank" rel="noopener noreferrer" className="fsocial-link">
              <FaLinkedin />
            </a>
            <a href="mailto:mepiyushhazari@gmail.com" className="fsocial-link">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="footer-line" />

        <div className="footer-bottom">
          <div className="footer-copy">
            <span className="fc-prompt">$ </span>
            <span>© {year} Piyush Hazari. All rights reserved.</span>
          </div>
          <div className="footer-made">
            Built with <FaHeart className="heart-icon" /> using React & Spring Boot
          </div>
        </div>

        <div className="footer-matrix-text">01001000 01000101 01001100 01001100 01001111</div>
      </div>
    </footer>
  )
}

export default Footer
