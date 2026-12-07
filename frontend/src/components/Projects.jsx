import { useInView } from 'react-intersection-observer'
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa'
import Tilt3D from './Tilt3D'
import './Projects.css'

const projects = [
  {
    id: 'proj1',
    name: 'P-Icube',
    type: 'Live Enterprise Project',
    description: 'Production enterprise diagnostic and assessment platform spanning nine business dimensions.',
    highlights: [
      'Backend enhancements for a live multi-portal product environment.',
      'Razorpay integration with idempotency protection for reliable payment processing.',
      'Liquibase migrations, centralized exception handling, and SMTP notifications.',
    ],
    tags: ['Java', 'Spring Boot', 'Razorpay', 'Liquibase', 'SMTP'],
    accent: 'gold',
    github: null,
    live: 'https://p-icube.com',
  },
  {
    id: 'proj2',
    name: 'LinkedIn Clone',
    type: 'Full-Stack Microservices',
    description: 'LinkedIn-style platform with an independently deployable Spring microservices backend.',
    highlights: [
      'JWT and OAuth 2.0 authentication, API Gateway, Config Server, and Admin Server.',
      'Circuit breakers, fallback methods, Redis caching, and rate limiting.',
      'React (Vite) frontend with Redux state management.',
    ],
    tags: ['Spring Boot', 'Microservices', 'OAuth 2.0', 'Redis', 'React.js'],
    accent: 'ice',
    github: 'https://github.com/PiyushHazarii',
    live: null,
  },
  {
    id: 'proj3',
    name: 'Piyush AI',
    type: 'RAG Chatbot',
    description: 'Fact-grounded personal assistant that answers exclusively from verified portfolio documents.',
    highlights: [
      'Sentence Transformer embeddings and Qdrant semantic search.',
      'Document-specific chunking and strict prompt-injection guardrails.',
      'FastAPI backend with a responsive React 19 interface.',
    ],
    tags: ['FastAPI', 'RAG', 'Qdrant', 'Groq', 'React'],
    accent: 'ice',
    github: 'https://github.com/PiyushHazarii/My-Personal-AI-ChatBot',
    live: null,
  },
  {
    id: 'proj4',
    name: 'JobFit AI',
    type: 'ATS Optimizer',
    description: 'Resume-to-job-description matcher that returns structured ATS analysis and improvement guidance.',
    highlights: [
      'PDF and DOCX resume extraction with structured Groq AI output.',
      'Match percentage, score out of 10, missing keywords, and edit suggestions.',
      'SQLite history and a React (Vite) frontend.',
    ],
    tags: ['FastAPI', 'Pydantic', 'Groq', 'SQLite', 'React'],
    accent: 'violet',
    github: 'https://github.com/PiyushHazarii/JobFit-AI',
    live: null,
  },
]

function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.04 })

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Selected work</span>
          <h2 className="section-title">
            Things I&apos;ve built, <em>end to end</em>.
          </h2>
          <p className="section-subtitle">
            Production backends, distributed systems and AI tooling — each one
            shipped with the details that make it usable.
          </p>
        </div>

        <div ref={ref} className={`projects-grid ${inView ? 'visible' : ''}`}>
          {projects.map((proj, i) => (
            <Tilt3D
              key={proj.id}
              as="article"
              className={`project-card glass accent-${proj.accent}`}
              intensity={7}
            >
              <span className="project-glow" aria-hidden="true" />

              <header className="project-head">
                <span className="project-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="project-type">{proj.type}</span>
              </header>

              <h3 className="project-name">{proj.name}</h3>
              <p className="project-desc">{proj.description}</p>

              <ul className="project-highlights">
                {proj.highlights.map((h, hi) => (
                  <li key={hi}>
                    <span className="ph-dot" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="project-tags">
                {proj.tags.map((t) => (
                  <span key={t} className={`tag tag-${proj.accent}`}>
                    {t}
                  </span>
                ))}
              </div>

              <footer className="project-actions">
                {proj.github && (
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label={`${proj.name} on GitHub`}
                  >
                    <FaGithub aria-hidden="true" />
                    Source
                  </a>
                )}
                {proj.live && (
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-link-live"
                    aria-label={`Open ${proj.name} live`}
                  >
                    <FaExternalLinkAlt aria-hidden="true" />
                    Live
                  </a>
                )}
                <FaArrowRight className="project-arrow" aria-hidden="true" />
              </footer>
            </Tilt3D>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
