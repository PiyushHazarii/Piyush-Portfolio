import { useInView } from 'react-intersection-observer'
import {
  FaJava,
  FaReact,
  FaDatabase,
  FaCloud,
  FaTools,
  FaRobot,
} from 'react-icons/fa'
import Tilt3D from './Tilt3D'
import './Skills.css'

const skillGroups = [
  {
    category: 'Languages',
    icon: <FaJava />,
    accent: 'gold',
    items: ['Java', 'Python', 'JavaScript', 'React'],
  },
  {
    category: 'Web Technologies',
    icon: <FaReact />,
    accent: 'ice',
    items: ['Spring Boot', 'Spring Data JPA', 'Microservices', 'FastAPI (CRUD)', 'OAuth 2.0'],
  },
  {
    category: 'Databases',
    icon: <FaDatabase />,
    accent: 'violet',
    items: ['MySQL', 'PostgreSQL', 'Redis'],
  },
  {
    category: 'Tools',
    icon: <FaTools />,
    accent: 'gold',
    items: ['Git', 'GitHub', 'Docker', 'Nginx', 'Linux (Ubuntu)'],
  },
  {
    category: 'Cloud & Deployment',
    icon: <FaCloud />,
    accent: 'ice',
    items: ['AWS (EC2, S3, RDS)', 'CloudFront (CDN)', 'Load Balancer', 'ACM', 'VPS'],
  },
  {
    category: 'AI',
    icon: <FaRobot />,
    accent: 'violet',
    items: ['Generative AI', 'Google Gemini', 'OpenAI APIs'],
  },
]

function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div ref={ref} className={`reveal-3d ${inView ? 'visible' : ''}`}>
          <header className="section-head">
            <span className="eyebrow">02 — Capabilities</span>
            <h2 className="section-title">
              The stack I <em>build with</em>
            </h2>
            <p className="section-subtitle">
              Depth in the Java ecosystem, with enough breadth across data, tooling and AI to ship a
              product end to end.
            </p>
          </header>

          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <Tilt3D
                key={group.category}
                className={`glass skill-card accent-${group.accent}`}
                intensity={8}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div className="skill-head">
                  <span className={`skill-icon accent-${group.accent}`}>{group.icon}</span>
                  <h3>{group.category}</h3>
                  <span className="skill-count">{group.items.length}</span>
                </div>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item} className={`tag tag-${group.accent}`}>
                      {item}
                    </span>
                  ))}
                </div>
              </Tilt3D>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
