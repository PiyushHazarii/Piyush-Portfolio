import { useInView } from 'react-intersection-observer'
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'
import Tilt3D from './Tilt3D'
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
      'Incorporated Liquibase for database schema versioning and automated data migration across different environments.',
      'Enforced an email notification service using the Java Mail API with SMTP for sending system notifications.',
      'Utilized Java 8 features such as Streams, Lambda Expressions, and Method References to write cleaner and more efficient code.',
    ],
    tags: ['Java 8', 'Spring Boot', 'Razorpay', 'Liquibase', 'Microservices'],
  },
]

function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 })

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Experience</span>
          <h2 className="section-title">
            Building systems that <em>hold up</em> in production.
          </h2>
          <p className="section-subtitle">
            Backend engineering on a live enterprise product — payments, data
            migrations and error handling that have to be right the first time.
          </p>
        </div>

        <div ref={ref} className={`timeline ${inView ? 'visible' : ''}`}>
          {experiences.map((exp) => (
            <article className="timeline-item" key={exp.id}>
              <div className="timeline-rail" aria-hidden="true">
                <span className="timeline-node" />
              </div>

              <Tilt3D className="exp-card glass" intensity={5}>
                <div className="exp-top">
                  <div>
                    <span className="exp-badge">
                      <span className="exp-badge-dot" />
                      {exp.type}
                    </span>
                    <h3 className="exp-role">{exp.role}</h3>
                    <p className="exp-company">
                      <FaBriefcase aria-hidden="true" />
                      {exp.company}
                    </p>
                  </div>
                  <div className="exp-meta">
                    <span>
                      <FaCalendarAlt aria-hidden="true" />
                      {exp.duration}
                    </span>
                    <span>
                      <FaMapMarkerAlt aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="exp-divider" />

                <ul className="exp-highlights">
                  {exp.highlights.map((h, hi) => (
                    <li className="exp-highlight" key={hi}>
                      <span className="hl-marker" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="exp-tags">
                  {exp.tags.map((t) => (
                    <span key={t} className="tag tag-gold">
                      {t}
                    </span>
                  ))}
                </div>
              </Tilt3D>
            </article>
          ))}

          <article className="timeline-item future">
            <div className="timeline-rail" aria-hidden="true">
              <span className="timeline-node pulse" />
            </div>
            <div className="exp-future">
              <span className="future-text">Your next great opportunity…</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Experience
