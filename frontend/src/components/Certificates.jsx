import { useInView } from 'react-intersection-observer'
import { FaExternalLinkAlt, FaCertificate } from 'react-icons/fa'
import './Certificates.css'

const certificates = [
  {
    id: 'cert1',
    name: 'Java Basic',
    issuer: 'HackerRank',
    description: 'Certification covering basic Java concepts and problem-solving skills.',
    file: '/certificates/java_basic.pdf',
    color: 'amber'
  },
  {
    id: 'cert2',
    name: 'Problem Solving Basic',
    issuer: 'HackerRank',
    description: 'Demonstrating fundamental problem-solving abilities and algorithmic thinking.',
    file: '/certificates/problem_solving_basic.pdf',
    color: 'green'
  },
  {
    id: 'cert3',
    name: 'Software Engineer Intern',
    issuer: 'HackerRank',
    description: 'Assessment confirming readiness and basic skills for a software engineering internship role.',
    file: '/certificates/software_engineer_intern.pdf',
    color: 'cyan'
  },
  {
    id: 'cert4',
    name: 'SQL Basic',
    issuer: 'HackerRank',
    description: 'Proficiency in writing basic SQL queries, joins, and database operations.',
    file: '/certificates/sql_basic.pdf',
    color: 'purple'
  },
  {
    id: 'cert5',
    name: 'Java Course',
    issuer: 'Great Learning',
    description: 'Comprehensive course completion covering fundamental to intermediate Java programming.',
    file: '/certificates/java_free_course.pdf',
    color: 'amber'
  },
  {
    id: 'cert6',
    name: 'Object Oriented Programming',
    issuer: 'Coding Ninjas',
    description: 'Detailed study of OOPs concepts including inheritance, polymorphism, encapsulation.',
    file: '/certificates/coding_ninjas_oops.pdf',
    color: 'green'
  },
  {
    id: 'cert7',
    name: 'Python Level 1',
    issuer: 'Coding Ninjas',
    description: 'Foundations of Python programming, standard structures, and scripting capabilities.',
    file: '/certificates/coding_ninjas_python_1.pdf',
    color: 'cyan'
  },
  {
    id: 'cert8',
    name: 'Level 1 Certificate',
    issuer: 'Coding Ninjas',
    description: 'General programming and computer science level 1 assessment completion.',
    file: '/certificates/level_1_certificate.pdf',
    color: 'purple'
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
               <a 
                 href={cert.file} 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className={`certificate-card terminal-window accent-${cert.color}`}
                 key={cert.id}
                 style={{ animationDelay: `${i * 100}ms` }}
               >
                 <div className="terminal-header">
                   <span className="terminal-dot dot-red" />
                   <span className="terminal-dot dot-yellow" />
                   <span className="terminal-dot dot-green" />
                   <span className="terminal-title">{cert.id}.pdf</span>
                   <span className="cert-link-icon"><FaExternalLinkAlt /></span>
                 </div>
                 <div className="terminal-body">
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
                   <h3 className={`cert-name text-${cert.color}`}>{cert.name}</h3>
                   <h4 className="cert-issuer">Issuer: {cert.issuer}</h4>
                   <p className="cert-description">{cert.description}</p>
                 </div>
               </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certificates
