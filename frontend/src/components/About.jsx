import { useInView } from 'react-intersection-observer'
import { FaServer, FaCode, FaLayerGroup, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa'
import Tilt3D from './Tilt3D'
import './About.css'

function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.12 })

  return (
    <section id="about" className="section about">
      <div className="container">
        <div ref={ref} className={`about-inner reveal-3d ${inView ? 'visible' : ''}`}>
          <header className="section-head">
            <span className="eyebrow">01 — Profile</span>
            <h2 className="section-title">
              Backend engineering, <em>built to last</em>
            </h2>
            <p className="section-subtitle">
              A computer science engineer who cares about the parts users never see — clean APIs,
              predictable data flow and systems that stay healthy under load.
            </p>
          </header>

          <div className="about-grid">
            <Tilt3D className="glass about-card" intensity={7}>
              <div className="about-identity">
                <span className="about-avatar">
                  <img src="/profile.png" alt="Piyush Hazari" />
                </span>
                <div>
                  <h3 className="about-name">Piyush Hazari</h3>
                  <p className="about-role">Java · Spring Boot · Microservices</p>
                </div>
              </div>

              <dl className="about-facts">
                <div className="fact-row">
                  <dt>Location</dt>
                  <dd>Bhubaneswar, Odisha</dd>
                </div>
                <div className="fact-row">
                  <dt>Education</dt>
                  <dd>B.Tech CSE, 2026</dd>
                </div>
                <div className="fact-row">
                  <dt>Focus</dt>
                  <dd>Distributed backends</dd>
                </div>
                <div className="fact-row">
                  <dt>Currently</dt>
                  <dd>Product Engineer Trainee</dd>
                </div>
              </dl>

              <div className="about-availability">
                <span className="availability-dot" />
                Available for full-time roles &amp; internships
              </div>
            </Tilt3D>

            <div className="about-body">
              <p className="about-summary">
                Computer Science Engineering student with strong skills in{' '}
                <span className="accent-gold">Java</span> and{' '}
                <span className="accent-gold">Spring Boot</span>, focused on backend development.
                Experienced in building RESTful APIs, integrating databases (
                <span className="accent-ice">MySQL, PostgreSQL, Redis</span>), and applying
                problem-solving skills through projects and platforms like LeetCode and HackerRank.
              </p>

              <ul className="about-contact">
                <li>
                  <FaMapMarkerAlt />
                  Bhubaneswar, Odisha, India
                </li>
                <li>
                  <FaEnvelope />
                  <a href="mailto:mepiyushhazari@gmail.com">mepiyushhazari@gmail.com</a>
                </li>
                <li>
                  <FaPhone />
                  <a href="tel:+918340207707">+91 83402 07707</a>
                </li>
              </ul>

              <div className="about-pillars">
                <div className="pillar">
                  <span className="pillar-icon">
                    <FaServer />
                  </span>
                  <h4>Backend</h4>
                  <p>Spring Boot, REST APIs, JWT, OAuth 2.0</p>
                </div>
                <div className="pillar">
                  <span className="pillar-icon ice">
                    <FaCode />
                  </span>
                  <h4>Code</h4>
                  <p>Java 8+, Python, JavaScript, React</p>
                </div>
                <div className="pillar">
                  <span className="pillar-icon violet">
                    <FaLayerGroup />
                  </span>
                  <h4>Systems</h4>
                  <p>Microservices, Docker, Nginx, AWS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
