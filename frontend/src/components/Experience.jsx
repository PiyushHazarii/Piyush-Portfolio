import { useInView } from 'react-intersection-observer'
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'
import './Experience.css'

const experiences = [
  {
    id: 'exp1',
    role: 'Product Engineer Trainee',
    company: 'ByteIQ Analytics – Bhubaneswar P-Icube (Live Project)',
    location: 'Bhubaneswar',
    duration: 'May 2025 – Present',
    type: 'Full-time',
    highlights: [
      'Developed and enhanced backend modules using Spring Boot, contributing to feature development and system improvements in a production environment.',
      'Integrated the Razorpay payment gateway and Executed an idempotency filter to prevent duplicate payment processing and ensure transaction reliability.',
      'Handled exception management in filters by implementing proper exception propagation so that errors occurring inside filters can be handled by the application’s global exception handling mechanism.',
      'Designed and Applied a Global Exception Handler to centrally manage and standardize error responses across the entire application.',
      'Built an AI-powered news generation service that uses Google Gemini 4.0 to generate industry-specific news based on company and industry inputs.',
      'Incorporated Liquibase for database schema versioning and automated data migration across different environments.',
      'Enforced an email notification service using the Java Mail API with SMTP for sending system notifications.',
      'Utilized Java 8 features such as Streams, Lambda Expressions, and Method References to write cleaner and more efficient code.',
    ],
    tags: ['Java 8', 'Spring Boot', 'Razorpay', 'Gemini 4.0', 'Liquibase', 'Microservices'],
  },
]

function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className={`exp-wrapper ${inView ? 'visible' : ''}`} ref={ref}>
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">// git log --work-history</p>
          <div className="section-line" />

          <div className="timeline">
            {experiences.map((exp, i) => (
              <div className="timeline-item" key={exp.id}>
                <div className="timeline-dot" />
                <div className="timeline-line" />

                <div className="exp-card terminal-window">
                  <div className="terminal-header">
                    <span className="terminal-dot dot-red" />
                    <span className="terminal-dot dot-yellow" />
                    <span className="terminal-dot dot-green" />
                    <span className="terminal-title">experience_{i + 1}.log</span>
                  </div>
                  <div className="terminal-body">
                    <div className="exp-meta">
                      <div className="exp-role">{exp.role}</div>
                      <div className="exp-company">
                        <FaBriefcase className="exp-icon" />
                        {exp.company}
                      </div>
                      <div className="exp-details">
                        <span>
                          <FaCalendarAlt className="exp-icon" />
                          {exp.duration}
                        </span>
                        <span>
                          <FaMapMarkerAlt className="exp-icon" />
                          {exp.location}
                        </span>
                        <span className="exp-type-badge">{exp.type}</span>
                      </div>
                    </div>

                    <div className="exp-highlights">
                      {exp.highlights.map((h, hi) => (
                        <div className="exp-highlight" key={hi}>
                          <span className="hl-prefix">[INFO]</span>
                          <span className="hl-text">{h}</span>
                        </div>
                      ))}
                    </div>

                    <div className="exp-tags">
                      {exp.tags.map((t) => (
                        <span key={t} className="tag tag-green">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Future entry placeholder */}
            <div className="timeline-item future">
              <div className="timeline-dot pulse" />
              <div className="exp-card future-card">
                <span className="future-text">
                  <span className="cursor" />{' '}Your next great opportunity...
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
