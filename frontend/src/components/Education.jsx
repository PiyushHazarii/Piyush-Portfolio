import { useInView } from 'react-intersection-observer'
import { FaGraduationCap } from 'react-icons/fa'
import './Education.css'

const educations = [
  {
    id: 'edu1',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Gandhi Institute Of Excellent Technocrats (GIET)',
    location: 'Bhubaneswar',
    duration: '2022 – 2026',
    score: 'GPA: 8.1 / 10',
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
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="education" className="section education-section">
      <div className="container">
        <div className={`edu-wrapper ${inView ? 'visible' : ''}`} ref={ref}>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">// cat academic_records.txt</p>
          <div className="section-line" />

          <div className="edu-grid">
            {educations.map((edu, i) => (
              <div className="edu-card terminal-window" key={edu.id} style={{ animationDelay: `${i * 120}ms` }}>
                <div className="terminal-header">
                  <span className="terminal-dot dot-red" />
                  <span className="terminal-dot dot-yellow" />
                  <span className="terminal-dot dot-green" />
                  <span className="terminal-title">record_{i + 1}.txt</span>
                  <span className="board-badge">{edu.board}</span>
                </div>
                <div className="terminal-body edu-body">
                  <div className="edu-icon-wrap">
                    <FaGraduationCap className="edu-icon" />
                  </div>
                  <div className="edu-content">
                    <div className="edu-degree">{edu.degree}</div>
                    <div className="edu-institution">{edu.institution}</div>
                    <div className="edu-meta">
                      <span className="edu-duration">{edu.duration}</span>
                      <span className="edu-location">{edu.location}</span>
                    </div>
                    <div className={`edu-score score-${edu.scoreType}`}>
                      {edu.score}
                    </div>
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

export default Education
