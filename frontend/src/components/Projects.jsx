import { useInView } from 'react-intersection-observer'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import './Projects.css'

const projects = [
  {
    id: 'proj1',
    name: 'LinkedIn Clone',
    type: 'Full-Stack Microservices',
    description: 'Built a LinkedIn-like platform using Java, Spring Boot, and Microservices Architecture, focusing on scalable and modular backend design.',
    highlights: [
      'Implemented secure authentication and authorization using JWT and OAuth 2.0 for user registration and login.',
      'Merged core microservices components such as API Gateway, Config Server, and Admin Server for centralized configuration and monitoring.',
      'Improved system reliability using Circuit Breakers, Fallback methods, Redis caching, and Rate Limiting.',
      'Evolved the frontend using React.js (Vite) and managed state using Redux, handling API calls with useEffect.',
      'Currently working on enhancing features, performance, and scalability of the application.'
    ],
    tags: ['Spring Boot', 'Microservices', 'OAuth 2.0', 'Redis', 'React.js'],
    color: 'green',
    github: 'https://github.com/PiyushHazarii',
  },
  {
    id: 'proj2',
    name: 'AI-Powered Spring Boot App',
    type: 'AI Integration',
    description: 'Built a Spring Boot backend integrating Google\'s Gemini AI API for dynamic responses.',
    highlights: [
      'Designed a Cricket Q&A module with structured JSON outputs using AI prompts.',
      'Parsed AI responses into Java objects with Jackson ObjectMapper for seamless data handling.'
    ],
    tags: ['Spring Boot', 'Gemini AI', 'Jackson', 'REST API', 'Java'],
    color: 'cyan',
    github: 'https://github.com/PiyushHazarii',
  },
  {
    id: 'proj3',
    name: 'FastAPI CRUD Application',
    type: 'Python Backend',
    description: 'Built a backend REST API using FastAPI with complete CRUD operations.',
    highlights: [
      'Combined a relational database to enable efficient and reliable data storage.',
      'Gained practical experience in Python backend development through hands-on implementation.'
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
