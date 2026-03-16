import { useInView } from 'react-intersection-observer'
import './Skills.css'

const skillGroups = [
  {
    category: 'Languages',
    prefix: 'lang',
    color: 'green',
    skills: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    category: 'Web Technologies',
    prefix: 'web',
    color: 'amber',
    skills: ['Spring Boot', 'Spring Data JPA', 'Microservices', 'REST APIs', 'FastAPI', 'React', 'JWT', 'Spring Security'],
  },
  {
    category: 'Databases',
    prefix: 'db',
    color: 'cyan',
    skills: ['MySQL', 'PostgreSQL'],
  },
  {
    category: 'Tools & DevOps',
    prefix: 'tools',
    color: 'purple',
    skills: ['Git', 'GitHub', 'Docker', 'Linux (Ubuntu)', 'Maven'],
  },
  {
    category: 'Cloud (AWS)',
    prefix: 'cloud',
    color: 'amber',
    skills: ['EC2', 'S3', 'CloudFront (CDN)', 'Load Balancer', 'ACM', 'RDS'],
  },
  {
    category: 'AI / GenAI',
    prefix: 'ai',
    color: 'cyan',
    skills: ['Google Gemini API', 'OpenAI APIs', 'Generative AI'],
  },
]

function SkillBar({ skill, color, delay }) {
  return (
    <div className={`skill-tag tag tag-${color}`} style={{ animationDelay: `${delay}ms` }}>
      {skill}
    </div>
  )
}

function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className={`skills-wrapper ${inView ? 'visible' : ''}`} ref={ref}>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">// skills --list-all</p>
          <div className="section-line" />

          <div className="skills-grid">
            {skillGroups.map((group, gi) => (
              <div className="skill-group terminal-window" key={group.category}>
                <div className="terminal-header">
                  <span className="terminal-dot dot-red" />
                  <span className="terminal-dot dot-yellow" />
                  <span className="terminal-dot dot-green" />
                  <span className="terminal-title">{group.prefix}.config</span>
                </div>
                <div className="terminal-body skill-group-body">
                  <div className={`skill-category-label sk-${group.color}`}>
                    [{group.category}]
                  </div>
                  <div className="skill-tags">
                    {group.skills.map((skill, si) => (
                      <SkillBar key={skill} skill={skill} color={group.color} delay={(gi * 100) + (si * 60)} />
                    ))}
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

export default Skills
