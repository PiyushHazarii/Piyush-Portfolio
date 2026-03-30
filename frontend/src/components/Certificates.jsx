import { useInView } from 'react-intersection-observer'
import { FaExternalLinkAlt, FaCertificate } from 'react-icons/fa'
import './Certificates.css'

const certificates = [
  {
    id: 'cert1',
    name: 'Problem Solving (Basic)',
    issuer: 'HackerRank',
    description: 'Demonstrating fundamental problem-solving abilities and algorithmic thinking.',
    file: '/certificates/problem_solving_basic.pdf',
    color: 'green'
  },
  {
    id: 'cert2',
    name: 'Software Engineer Intern',
    issuer: 'HackerRank',
    description: 'Assessment confirming readiness and basic skills for a software engineering internship role.',
    file: '/certificates/software_engineer_intern.pdf',
    color: 'cyan'
  },
  {
    id: 'cert3',
    name: 'SQL (Basic)',
    issuer: 'HackerRank',
    description: 'Proficiency in writing basic SQL queries, joins, and database operations.',
    file: '/certificates/sql_basic.pdf',
    color: 'purple'
  },
  {
    id: 'cert4',
    name: 'Programming Foundations: Beyond the Fundamentals',
    issuer: 'LinkedIn Learning',
    description: 'Course covering programming foundations beyond the fundamentals.',
    file: '#',
    color: 'amber'
  },
  {
    id: 'cert5',
    name: '21-Day Coding Challenge',
    issuer: 'Ninja Slayground 2.0',
    description: 'Participation in the 21-day continuous coding challenge.',
    file: '#',
    color: 'green'
  }
]

function Certificates() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="certificates" className="section certificates-section">
      <div className="container">
        <div className={`certificates-wrapper ${inView ? 'visible' : ''}`} ref={ref}>
          <h2 className="section-title">Certificates</h2>
          <p className="section-subtitle">// ls ./certificates/</p>
          <div className="section-line" />

          <div className="certificates-grid">
            {certificates.map((cert, i) => (
               <div
                 className={`certificate-card terminal-window accent-${cert.color}`}
                 key={cert.id}
                 style={{ animationDelay: `${i * 100}ms` }}
               >
                 <div className="terminal-header">
                   <span className="terminal-dot dot-red" />
                   <span className="terminal-dot dot-yellow" />
                   <span className="terminal-dot dot-green" />
                   <span className="terminal-title">{cert.id}{cert.file !== '#' ? '.pdf' : '.txt'}</span>
                   {cert.file !== '#' && <span className="cert-link-icon"><FaExternalLinkAlt /></span>}
                 </div>
                 <div className="terminal-body" style={{ display: 'flex', flexDirection: 'column' }}>
                   {cert.file !== '#' && (
                     <div className="cert-preview-container">
                       <div className="cert-preview-overlay"></div>
                       <object 
                         data={`${cert.file}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`} 
                         type="application/pdf" 
                         className="cert-preview-object"
                         title={`${cert.name} Certificate`}
                         aria-label={`Preview of ${cert.name} certificate`}
                       >
                          <p>PDF overlay. <a href={cert.file}>Download</a></p>
                       </object>
                     </div>
                   )}
                   <h3 className={`cert-name text-${cert.color}`}>{cert.name}</h3>
                   <h4 className="cert-issuer">Issuer: {cert.issuer}</h4>
                   <p className="cert-description">{cert.description}</p>
                   {cert.file !== '#' && (
                     <a
                       href={cert.file}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="cert-btn"
                       style={{ marginTop: 'auto', textDecoration: 'none', color: '#fff' }}
                     >
                       View Certificate
                     </a>
                   )}
                 </div>
               </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certificates
