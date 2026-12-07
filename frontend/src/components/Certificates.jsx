import { useInView } from 'react-intersection-observer'
import { FaExternalLinkAlt, FaCertificate } from 'react-icons/fa'
import Tilt3D from './Tilt3D'
import './Certificates.css'

/* Ordered from highest to lowest level. Files live in public/certificates. */
const certificates = [
  {
    id: 'cert1',
    name: 'Software Engineer Intern',
    issuer: 'HackerRank',
    level: 'Role-level',
    tier: 'advanced',
    description:
      'Assessment confirming readiness and core skills for a software engineering internship role.',
    file: '/certificates/software_engineer_intern.pdf',
    accent: 'gold',
  },
  {
    id: 'cert2',
    name: 'Problem Solving (Basic)',
    issuer: 'HackerRank',
    level: 'Advanced',
    tier: 'advanced',
    description:
      'Demonstrating fundamental problem-solving abilities and algorithmic thinking.',
    file: '/certificates/problem_solving_basic.pdf',
    accent: 'gold',
  },
  {
    id: 'cert3',
    name: 'SQL (Basic)',
    issuer: 'HackerRank',
    level: 'Advanced',
    tier: 'advanced',
    description:
      'Proficiency in writing basic SQL queries, joins, and database operations.',
    file: '/certificates/sql_basic.pdf',
    accent: 'ice',
  },
  {
    id: 'cert4',
    name: 'Java (Basic)',
    issuer: 'HackerRank',
    level: 'Intermediate',
    tier: 'mid',
    description:
      'Fundamentals of the Java language: types, control flow, collections and object basics.',
    file: '/certificates/java_basic.pdf',
    accent: 'ice',
  },
  {
    id: 'cert5',
    name: 'OOPs in Java',
    issuer: 'Code360 · Coding Ninjas',
    level: 'Intermediate',
    tier: 'mid',
    description:
      'Guided path covering classes, objects, access modifiers, constructors and inheritance.',
    file: '/certificates/coding_ninjas_oops.pdf',
    accent: 'violet',
  },
  {
    id: 'cert6',
    name: 'Programming Foundations: Beyond the Fundamentals',
    issuer: 'LinkedIn Learning',
    level: 'Foundational',
    tier: 'base',
    description:
      'Course covering programming foundations beyond the fundamentals.',
    file: '/certificates/programming_foundations.pdf',
    accent: 'violet',
  },
]

function Certificates() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.04 })

  return (
    <section id="certificates" className="section certificates-section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Certifications</span>
          <h2 className="section-title">
            Verified <em>credentials</em>.
          </h2>
          <p className="section-subtitle">
            Six assessments and courses, ordered from the highest level down.
          </p>
        </div>

        <div ref={ref} className={`certificates-grid ${inView ? 'visible' : ''}`}>
          {certificates.map((cert, i) => (
            <Tilt3D
              key={cert.id}
              as="article"
              className={`certificate-card glass accent-${cert.accent}`}
              intensity={7}
            >
              <div className="cert-head">
                <span className="cert-icon">
                  <FaCertificate aria-hidden="true" />
                </span>
                <div className="cert-meta">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <span className={`cert-level level-${cert.tier}`}>{cert.level}</span>
                </div>
                <span className="cert-rank" aria-label={`Rank ${i + 1} of 6`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="cert-name">{cert.name}</h3>
              <p className="cert-description">{cert.description}</p>

              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-btn"
              >
                View certificate
                <FaExternalLinkAlt aria-hidden="true" />
              </a>
            </Tilt3D>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certificates
