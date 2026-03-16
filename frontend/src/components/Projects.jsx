import { useInView } from 'react-intersection-observer'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import './Projects.css'

const projects = [
  {
    id: 'proj1',
    name: 'P-Icube (Live Project)',
    type: 'Live Project',
    description: 'Worked on backend feature enhancements and module integration. Integrated Razorpay payment gateway for secure transaction processing and implemented email service using Java Mail API with SMTP.',
    highlights: [
      'Razorpay payment gateway integration',
      'Java Mail API with SMTP for notifications',
      'Java 8 Streams, Lambda, Method References',
      'Backend bug fixes and SQL optimizations',
    ],
    tags: ['Spring Boot', 'Razorpay', 'Java Mail', 'Java 8', 'MySQL'],
    color: 'green',
    github: 'https://github.com/PiyushHazarii',
  },
  {
    id: 'proj2',
    name: 'Spring Boot JWT Authentication',
    type: 'Security',
    description: 'A secure Spring Boot application with JWT-based authentication for stateless session management. Implemented RESTful APIs with custom security filter and external API integration.',
    highlights: [
      'JWT-based stateless authentication',
      'Custom Spring Security filter chain',
      'RESTful API design with role-based access',
      'External API integration',
    ],
    tags: ['Spring Boot', 'JWT', 'Spring Security', 'REST API', 'Java'],
    color: 'amber',
    github: 'https://github.com/PiyushHazarii',
  },
  {
    id: 'proj3',
    name: 'AI-Powered Spring Boot App',
    type: 'AI Integration',
    description: 'Spring Boot backend integrating Google\'s Gemini AI API for dynamic responses. Designed a Cricket Q&A module with structured JSON outputs using AI prompts.',
    highlights: [
      'Google Gemini AI API integration',
      'Cricket Q&A module with structured JSON',
      'Jackson ObjectMapper for JSON parsing',
      'Dynamic AI-driven responses',
    ],
    tags: ['Spring Boot', 'Gemini AI', 'Jackson', 'REST API', 'Java'],
    color: 'cyan',
    github: 'https://github.com/PiyushHazarii',
  },
  {
    id: 'proj4',
    name: 'College Management System',
    type: 'Backend System',
    description: 'RESTful API system using Spring Boot and MySQL for managing a college. Designed modules to manage professors, subjects, and students with complete CRUD operations.',
    highlights: [
      'Spring Boot + MySQL RESTful API',
      'Modules: Professors, Subjects, Students',
      'Spring Data JPA for CRUD operations',
      'Clean architecture and modular design',
    ],
    tags: ['Spring Boot', 'MySQL', 'Spring Data JPA', 'REST API', 'Java'],
    color: 'purple',
    github: 'https://github.com/PiyushHazarii',
  },
  {
    id: 'proj5',
    name: 'FastAPI CRUD Application',
    type: 'Python Backend',
    description: 'Backend REST API using FastAPI with complete CRUD operations. Integrated a relational database for efficient and reliable data storage.',
    highlights: [
      'FastAPI with full CRUD endpoints',
      'Relational database integration',
      'Python backend development',
      'API documentation via Swagger UI',
    ],
    tags: ['FastAPI', 'Python', 'REST API', 'PostgreSQL'],
    color: 'amber',
    github: 'https://github.com/PiyushHazarii',
  },
]

const colorMap = {
  green: 'tag-green',
  amber: 'tag-amber',
  cyan: 'tag-cyan',
  purple: 'tag-purple',
}

function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className={`projects-wrapper ${inView ? 'visible' : ''}`} ref={ref}>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">// ls ./projects/</p>
          <div className="section-line" />

          <div className="projects-grid">
            {projects.map((proj, i) => (
              <div
                className={`project-card terminal-window accent-${proj.color}`}
                key={proj.id}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="terminal-header">
                  <span className="terminal-dot dot-red" />
                  <span className="terminal-dot dot-yellow" />
                  <span className="terminal-dot dot-green" />
                  <span className="terminal-title">{proj.id}.java</span>
                  <span className={`proj-type-badge badge-${proj.color}`}>{proj.type}</span>
                </div>
                <div className="terminal-body">
                  <h3 className={`proj-name text-${proj.color}`}>{proj.name}</h3>
                  <p className="proj-description">{proj.description}</p>

                  <div className="proj-highlights">
                    {proj.highlights.map((h, hi) => (
                      <div className="proj-highlight" key={hi}>
                        <span className="ph-arrow">➜</span>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="proj-footer">
                    <div className="proj-tags">
                      {proj.tags.map((t) => (
                        <span key={t} className={`tag ${colorMap[proj.color]}`}>{t}</span>
                      ))}
                    </div>
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`proj-link btn-${proj.color}`}
                      title="View on GitHub"
                    >
                      <FaGithub />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
