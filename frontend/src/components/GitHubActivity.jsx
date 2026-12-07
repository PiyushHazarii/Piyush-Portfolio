import { FaGithub, FaStar, FaCodeBranch, FaExternalLinkAlt } from 'react-icons/fa'
import './GitHubActivity.css'

const repositories = [
  { name: 'My-Personal-AI-ChatBot', description: 'RAG chatbot grounded in Piyush Hazari’s verified profile data.', language: 'Python', url: 'https://github.com/PiyushHazarii/My-Personal-AI-ChatBot' },
  { name: 'JobFit-AI', description: 'ATS resume matcher with structured AI analysis and SQLite history.', language: 'Python', url: 'https://github.com/PiyushHazarii/JobFit-AI' },
  { name: 'Spring-JWT-Authentication', description: 'Spring Security authentication implementation using JWT.', language: 'Java', url: 'https://github.com/PiyushHazarii/Spring-JWT-Authentication' },
]

export default function GitHubActivity() {
  return (
    <section id="github" className="section github-section">
      <div className="container">
        <h2 className="section-title">GitHub</h2>
        <p className="section-subtitle">// open-source / public repositories</p>
        <div className="section-line" />

        <div className="github-layout">
          <a className="github-profile" href="https://github.com/PiyushHazarii" target="_blank" rel="noopener noreferrer">
            <div className="github-profile-mark"><FaGithub /></div>
            <div>
              <span className="github-label">GITHUB PROFILE</span>
              <h3>@PiyushHazarii</h3>
              <p>Explore repositories, code, and engineering experiments.</p>
            </div>
            <FaExternalLinkAlt className="github-open" />
          </a>

          <div className="github-repos">
            {repositories.map((repo) => (
              <a className="github-repo" href={repo.url} target="_blank" rel="noopener noreferrer" key={repo.name}>
                <div className="repo-head">
                  <FaCodeBranch />
                  <h3>{repo.name}</h3>
                  <FaExternalLinkAlt />
                </div>
                <p>{repo.description}</p>
                <span className="repo-language"><i /> {repo.language}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
