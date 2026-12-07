import { useInView } from 'react-intersection-observer'
import { FaGraduationCap } from 'react-icons/fa'
import Tilt3D from './Tilt3D'
import './Education.css'

const educations = [
  {
    id: 'edu1',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Gandhi Institute Of Excellent Technocrats (GIET)',
    location: 'Bhubaneswar',
    duration: '2022 – 2026',
    score: 'GPA: 8.3 / 10',
    scoreType: 'gpa',
    board: 'University',
  },
  {
    id: 'edu2',
    degree: 'Senior Secondary (XII) — Science',
    institution: 'Saraswati Vidya Mandir, Shyamdih, Dhanbad',
    location: 'Dhanbad, Jharkhand',
    duration: '2020 – 2022',
    score: 'Score: 70%',
    scoreType: 'percent',
    board: 'CBSE',
  },
  {
    id: 'edu3',
    degree: 'Secondary (X)',
    institution: 'DAV Public School, Barora, Dhanbad',
    location: 'Dhanbad, Jharkhand',
    duration: '2019 – 2020',
    score: 'Score: 80%',
    scoreType: 'percent',
    board: 'CBSE',
  },
]

function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 })

  return (
    <section id="education" className="section education-section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Education</span>
          <h2 className="section-title">
            The academic <em>foundation</em>.
          </h2>
          <p className="section-subtitle">
            A computer science degree built on a steady record of academic
            performance.
          </p>
        </div>

        <div ref={ref} className={`edu-grid ${inView ? 'visible' : ''}`}>
          {educations.map((edu, i) => (
            <Tilt3D key={edu.id} as="article" className="edu-card glass" intensity={7}>
              <header className="edu-head">
                <span className="edu-icon-wrap">
                  <FaGraduationCap aria-hidden="true" />
                </span>
                <span className="edu-board">{edu.board}</span>
              </header>

              <h3 className="edu-degree">{edu.degree}</h3>
              <p className="edu-institution">{edu.institution}</p>

              <div className="edu-meta">
                <span className="edu-duration">{edu.duration}</span>
                <span className="edu-location">{edu.location}</span>
              </div>

              <div className={`edu-score score-${edu.scoreType}`}>
                <span className="edu-score-label">
                  {edu.scoreType === 'gpa' ? 'CGPA' : 'Percentage'}
                </span>
                <span className="edu-score-value">
                  {edu.score.replace(/^(GPA|Score):\s*/, '')}
                </span>
              </div>

              <span className="edu-index" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
            </Tilt3D>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
