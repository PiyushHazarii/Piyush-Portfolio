import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane, FaPhone } from 'react-icons/fa'
import axios from 'axios'
import './Contact.css'

function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [logs, setLogs] = useState([])
  const [retryCount, setRetryCount] = useState(0)

  const addLog = (type, msg) => {
    setLogs((prev) => [...prev, { type, msg, time: new Date().toLocaleTimeString() }])
  }

  const validateForm = () => {
    const errors = {}
    if (!form.name.trim()) errors.name = 'Name is required'
    if (!form.email.trim()) errors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = 'Invalid email format'
    if (!form.subject.trim()) errors.subject = 'Subject is required'
    if (!form.message.trim()) errors.message = 'Message is required'
    else if (form.message.length < 10) errors.message = 'Message must be at least 10 characters'
    return errors
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = validateForm()
    if (Object.keys(errors).length > 0) {
      setStatus('error')
      addLog('error', 'Validation failed: ' + Object.values(errors).join(', '))
      return
    }
    setStatus('loading')
    setLogs([])
    addLog('info', 'Initializing connection to server...')
    addLog('info', 'Sending contact message...')

    try {
      const response = await axios.post('/api/contact', form, { timeout: 10000 })
      addLog('success', 'Message delivered successfully!')
      setStatus('success')
      setTimeout(() => setForm({ name: '', email: '', subject: '', message: '' }), 3000)
    } catch (err) {
      let errorMsg = 'Connection failed. Please try again.'
      if (err.response) {
        if (err.response.status === 400) errorMsg = 'Invalid data. Please check your input.'
        else if (err.response.status === 429) errorMsg = 'Too many requests. Please wait and try again.'
        else if (err.response.status >= 500) errorMsg = 'Server error. Please try again later.'
      } else if (err.code === 'ECONNABORTED') {
        errorMsg = 'Request timed out. Please try again.'
      }
      addLog('error', errorMsg)
      setStatus('error')
    }
  }

  const handleRetry = () => {
    setStatus('idle')
    setLogs([])
    setRetryCount(c => c + 1)
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className={`contact-wrapper ${inView ? 'visible' : ''}`} ref={ref}>
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">// send --message</p>
          <div className="section-line" />

          <div className="contact-grid">
            {/* Info Panel */}
            <div className="contact-info">
              <div className="terminal-window">
                <div className="terminal-header">
                  <span className="terminal-dot dot-red" />
                  <span className="terminal-dot dot-yellow" />
                  <span className="terminal-dot dot-green" />
                  <span className="terminal-title">contact.json</span>
                </div>
                <div className="terminal-body">
                  <div className="ci-section">
                    <div className="ci-title">Let's Connect</div>
                    <p className="ci-text">
                      Open to internships, full-time roles, collaborations, and interesting projects.
                      Don't hesitate to reach out!
                    </p>
                  </div>
                  <div className="ci-links">
                    <a href="mailto:mepiyushhazari@gmail.com" className="ci-link">
                      <FaEnvelope className="ci-link-icon green" />
                      <span>mepiyushhazari@gmail.com</span>
                    </a>
                    <a href="tel:+918340207707" className="ci-link">
                      <FaPhone className="ci-link-icon amber" />
                      <span>+91 8340207707</span>
                    </a>
                    <a href="https://github.com/PiyushHazarii" target="_blank" rel="noopener noreferrer" className="ci-link">
                      <FaGithub className="ci-link-icon cyan" />
                      <span>github.com/PiyushHazarii</span>
                    </a>
                    <a href="https://www.linkedin.com/in/piyush-hazari-b338952a1/" target="_blank" rel="noopener noreferrer" className="ci-link">
                      <FaLinkedin className="ci-link-icon purple" />
                      <span>linkedin.com/in/piyush-hazari</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Terminal log output */}
              {logs.length > 0 && (
                <div className="terminal-window log-window">
                  <div className="terminal-header">
                    <span className="terminal-dot dot-red" />
                    <span className="terminal-dot dot-yellow" />
                    <span className="terminal-dot dot-green" />
                    <span className="terminal-title">system.log</span>
                  </div>
                  <div className="terminal-body log-body">
                    {logs.map((l, i) => (
                      <div key={i} className={`log-line log-${l.type}`}>
                        <span className="log-time">[{l.time}]</span>
                        <span className={`log-prefix-${l.type}`}>
                          {l.type === 'info' ? '[INFO]' : l.type === 'success' ? '[OK]' : '[ERR]'}
                        </span>
                        <span>{l.msg}</span>
                      </div>
                    ))}
                    {status === 'loading' && (
                      <div className="log-loading">
                        <span className="cursor" /> Processing...
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Form Panel */}
            <div className="terminal-window contact-form-card">
              <div className="terminal-header">
                <span className="terminal-dot dot-red" />
                <span className="terminal-dot dot-yellow" />
                <span className="terminal-dot dot-green" />
                <span className="terminal-title">send_message.sh</span>
              </div>
              <div className="terminal-body">
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">
                      <span className="label-prefix">$</span> name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Your full name"
                      required
                      disabled={status === 'loading'}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <span className="label-prefix">$</span> email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="your.email@example.com"
                      required
                      disabled={status === 'loading'}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <span className="label-prefix">$</span> subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Subject line"
                      required
                      disabled={status === 'loading'}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <span className="label-prefix">$</span> message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      className="form-input form-textarea"
                      placeholder="Your message..."
                      rows={5}
                      required
                      disabled={status === 'loading'}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary submit-btn"
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? (
                      <>Processing<span className="cursor" /></>
                    ) : (
                      <><FaPaperPlane /> Send Message</>
                    )}
                  </button>

                  {status === 'error' && (
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="btn btn-secondary"
                    >
                      Retry
                    </button>
                  )}

                  {status === 'success' && (
                    <div className="form-success">
                      ✓ Message sent! I'll get back to you soon.
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
