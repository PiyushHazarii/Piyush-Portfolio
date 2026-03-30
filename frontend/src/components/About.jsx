import { useInView } from 'react-intersection-observer'
import { FaUser, FaCode, FaServer, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa'
import './About.css'

function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" className="section">
      <div className="container">
        <div className={`about-wrapper ${inView ? 'visible' : ''}`} ref={ref}>
          <div className="section-title-group">
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">// init profile.json</p>
            <div className="section-line" />
          </div>

          <div className="about-grid">
            {/* Terminal window with summary */}
            <div className="terminal-window about-terminal">
              <div className="terminal-header">
                <span className="terminal-dot dot-red" />
                <span className="terminal-dot dot-yellow" />
                <span className="terminal-dot dot-green" />
                <span className="terminal-title">profile.json — about</span>
              </div>
              <div className="terminal-body">
                <div className="json-output">
                  <span className="json-brace">{'{'}</span>
                  <div className="json-line"><span className="json-key">"name"</span>: <span className="json-str">"Piyush Hazari"</span>,</div>
                  <div className="json-line"><span className="json-key">"role"</span>: <span className="json-str">"Backend Developer"</span>,</div>
                  <div className="json-line"><span className="json-key">"focus"</span>: <span className="json-str">"Java & Spring Boot"</span>,</div>
                  <div className="json-line"><span className="json-key">"location"</span>: <span className="json-str">"Bhubaneswar, Odisha"</span>,</div>
                  <div className="json-line"><span className="json-key">"status"</span>: <span className="json-str">"CSE Student (2026)"</span>,</div>
                  <div className="json-line">
                    <span className="json-key">"interests"</span>: [
                    <div className="json-array">
                      <span className="json-str">"Microservices"</span>,
                      <span className="json-str">"Cloud (AWS)"</span>,
                      <span className="json-str">"AI Integration"</span>,
                      <span className="json-str">"Problem Solving"</span>
                    </div>
                    ],
                  </div>
                  <div className="json-line">
                    <span className="json-key">"available"</span>: <span className="json-bool">true</span>
                  </div>
                  <span className="json-brace">{'}'}</span>
                </div>
                <div className="terminal-prompt">
                  <span className="prompt-user">piyush@portfolio</span>
                  <span className="prompt-sep">:</span>
                  <span className="prompt-dir">~</span>
                  <span className="prompt-sym">$</span>
                  <span className="cursor" />
                </div>
              </div>
            </div>

            {/* Summary & Info */}
            <div className="about-info">
              <p className="about-summary">
                Computer Science Engineering student with strong skills in <span className="highlight-green">Java</span> and{' '}
                <span className="highlight-green">Spring Boot</span>, focused on backend development. Experienced in building
                RESTful APIs, integrating databases (<span className="highlight-amber">MySQL, PostgreSQL, Redis</span>), and applying
                problem-solving skills through projects and platforms like LeetCode and HackerRank.
              </p>

              <div className="about-contact-info">
                <div className="contact-info-item">
                  <FaMapMarkerAlt className="ci-icon" />
                  <span>Bhubaneswar, Odisha, India</span>
                </div>
                <div className="contact-info-item">
                  <FaEnvelope className="ci-icon" />
                  <a href="mailto:mepiyushhazari@gmail.com">mepiyushhazari@gmail.com</a>
                </div>
                <div className="contact-info-item">
                  <FaPhone className="ci-icon" />
                  <span>+91 8340207707</span>
                </div>
              </div>

              <div className="about-cards">
                <div className="about-card">
                  <FaServer className="ac-icon" />
                  <div>
                    <div className="ac-title">Backend</div>
                    <div className="ac-desc">Spring Boot, REST APIs, JWT</div>
                  </div>
                </div>
                <div className="about-card">
                  <FaCode className="ac-icon amber" />
                  <div>
                    <div className="ac-title">Code</div>
                    <div className="ac-desc">Java 8+, Python, JS, React</div>
                  </div>
                </div>
                <div className="about-card">
                  <FaUser className="ac-icon cyan" />
                  <div>
                    <div className="ac-title">Learner</div>
                    <div className="ac-desc">Always growing & building</div>
                  </div>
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
