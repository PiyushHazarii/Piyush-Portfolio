import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane, FaPhone } from 'react-icons/fa'
import emailjs from '@emailjs/browser'
import Tilt3D from './Tilt3D'
import './Contact.css'

function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [logs, setLogs] = useState([])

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
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          title: form.subject,
          name: form.name,
          email: form.email,
          message: form.message,
          time: new Date().toLocaleString(),
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      addLog('success', 'Message delivered successfully!')
      setStatus('success')
      setTimeout(() => setForm({ name: '', email: '', subject: '', message: '' }), 3000)
    } catch (err) {
      let errorMsg = 'Connection failed. Please try again.'
      if (err.text) {
        errorMsg = `Error: ${err.text}`
      }
      addLog('error', errorMsg)
      setStatus('error')
    }
  }

  const handleRetry = () => {
    setStatus('idle')
    setLogs([])
  }

  const contactLinks = [
    {
      href: 'mailto:mepiyushhazari@gmail.com',
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'mepiyushhazari@gmail.com',
    },
    {
      href: 'tel:+918340207707',
      icon: <FaPhone />,
      label: 'Phone',
      value: '+91 83402 07707',
    },
    {
      href: 'https://github.com/PiyushHazarii',
      icon: <FaGithub />,
      label: 'GitHub',
      value: 'github.com/PiyushHazarii',
      external: true,
    },
    {
      href: 'https://www.linkedin.com/in/piyush-hazari-b338952a1/',
      icon: <FaLinkedin />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/piyush-hazari',
      external: true,
    },
  ]

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div ref={ref} className={`contact-inner ${inView ? 'visible' : ''}`}>
          <div className="section-head">
            <span className="eyebrow">Contact</span>
            <h2 className="section-title">
              Let&apos;s build something <em>solid</em>.
            </h2>
            <p className="section-subtitle">
              Open to internships, full-time roles, collaborations and interesting
              projects. Don&apos;t hesitate to reach out.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <ul className="contact-links">
                {contactLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="contact-link"
                      {...(link.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      <span className="contact-link-icon">{link.icon}</span>
                      <span className="contact-link-text">
                        <span className="contact-link-label">{link.label}</span>
                        <span className="contact-link-value">{link.value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="contact-note glass">
                <span className="contact-note-dot" />
                <div>
                  <span className="contact-note-label">Usually replies within</span>
                  <strong>24 hours</strong>
                </div>
              </div>

              {logs.length > 0 && (
                <div className="contact-console" role="log" aria-live="polite">
                  <div className="console-bar">
                    <span className="console-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="console-title">delivery.log</span>
                  </div>
                  <div className="console-body">
                    {logs.map((l, i) => (
                      <div key={i} className={`console-line console-${l.type}`}>
                        <span className="console-time">{l.time}</span>
                        <span className="console-tag">
                          {l.type === 'info' ? 'info' : l.type === 'success' ? 'ok' : 'err'}
                        </span>
                        <span>{l.msg}</span>
                      </div>
                    ))}
                    {status === 'loading' && (
                      <div className="console-line console-loading">
                        <span className="console-cursor" />
                        <span>Processing…</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <Tilt3D className="glass contact-form-card" intensity={4}>
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-name">
                      Name
                    </label>
                    <input
                      id="contact-name"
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
                    <label className="form-label" htmlFor="contact-email">
                      Email
                    </label>
                    <input
                      id="contact-email"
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
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-subject">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="What is this about?"
                    required
                    disabled={status === 'loading'}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-message">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    className="form-input form-textarea"
                    placeholder="Tell me a little about the project or role…"
                    rows={5}
                    required
                    disabled={status === 'loading'}
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
                    {status === 'loading' ? (
                      <>
                        Sending<span className="console-cursor" />
                      </>
                    ) : (
                      <>
                        <FaPaperPlane aria-hidden="true" />
                        Send message
                      </>
                    )}
                  </button>

                  {status === 'error' && (
                    <button type="button" onClick={handleRetry} className="btn btn-ghost">
                      Retry
                    </button>
                  )}

                  {status === 'success' && (
                    <span className="form-success">Message sent — I&apos;ll reply soon.</span>
                  )}
                </div>
              </form>
            </Tilt3D>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
