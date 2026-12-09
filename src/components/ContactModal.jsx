import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Send, CheckCircle2, Mail, AlertCircle, Loader2, X, Sparkles } from 'lucide-react'

const PROJECT_TYPES = [
  'Web Development',
  'Full-Stack App',
  'Backend & APIs',
  'SWE / Job Role',
  'Collaboration'
]

export default function ContactModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    projectType: 'Web Development',
    message: ''
  })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')
  const [submittedEmail, setSubmittedEmail] = useState('')

  const resetForm = () => {
    setForm({
      name: '',
      email: '',
      subject: '',
      projectType: 'Web Development',
      message: ''
    })
    setStatus('idle')
    setErrorMsg('')
  }

  const handleClose = () => {
    if (status === 'sending') return
    onClose()
    if (status === 'success') {
      setTimeout(resetForm, 250)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const trimmedName = form.name.trim()
    const trimmedEmail = form.email.trim()
    const trimmedSubject = form.subject.trim()
    const trimmedMessage = form.message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setErrorMsg('Please fill in your Name, Email, Subject, and Message before sending.')
      setStatus('error')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.')
      setStatus('error')
      return
    }

    setStatus('sending')
    setErrorMsg('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage
        })
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.error || 'Could not deliver message. Please try again.')
      }

      setSubmittedEmail(form.email)
      setStatus('success')
    } catch (err) {
      setErrorMsg(err.message || 'Unable to send email right now.')
      setStatus('error')
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label="Send an Inquiry to Sairam"
        >
          <motion.div
            className="modal-content-card"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="modal-kicker">DIRECT TRANSMISSION</span>
                <h3 className="modal-title">
                  Get In <span className="modal-title-accent">Touch</span>
                </h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={handleClose}
                aria-label="Close contact form"
              >
                <X size={18} />
              </button>
            </div>

            {status === 'success' ? (
              <div className="contact-success-view">
                <div className="contact-success-icon">
                  <CheckCircle2 size={38} />
                </div>
                <h4 className="contact-success-title">Message Delivered!</h4>
                <p className="contact-success-desc">
                  Your inquiry has been sent to <strong>sairammuttukuru@gmail.com</strong>, and a confirmation email with your message summary has also been dispatched to{' '}
                  <span className="contact-success-email">{submittedEmail}</span>.
                </p>

                <div className="contact-success-badges">
                  <span className="cs-badge">
                    <Mail size={13} />
                    <span>Dual Email Confirmed</span>
                  </span>
                  <span className="cs-badge">
                    <Sparkles size={13} />
                    <span>Reply Usually Within 24h</span>
                  </span>
                </div>

                <div className="contact-success-actions">
                  <button
                    type="button"
                    className="btn-hero-secondary"
                    onClick={resetForm}
                  >
                    Send Another Message
                  </button>
                  <button
                    type="button"
                    className="btn-hero-primary"
                    onClick={handleClose}
                  >
                    Back to Portfolio
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="contact-form">
                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="cf-name" className="form-label">
                      Your Name
                    </label>
                    <input
                      id="cf-name"
                      required
                      type="text"
                      placeholder="Rahul Sharma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="form-input"
                      data-gramm="false"
                      data-enable-grammarly="false"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="cf-email" className="form-label">
                      Your Email
                    </label>
                    <input
                      id="cf-email"
                      required
                      type="email"
                      placeholder="rahul@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="form-input"
                      data-gramm="false"
                      data-enable-grammarly="false"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="cf-subject" className="form-label">
                    Subject
                  </label>
                  <input
                    id="cf-subject"
                    required
                    type="text"
                    placeholder="Discuss Portfolio Project / SWE Role"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="form-input"
                    data-gramm="false"
                    data-enable-grammarly="false"
                  />
                </div>

                <div className="form-group">
                  <span className="form-label">Project / Inquiry Type</span>
                  <div className="project-type-pills" role="group" aria-label="Select project type">
                    {PROJECT_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        className={`project-type-pill ${form.projectType === type ? 'is-selected' : ''}`}
                        onClick={() => setForm({ ...form, projectType: type })}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="cf-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="cf-message"
                    required
                    placeholder="Hi Sairam, I would like to discuss a project or engineering opportunity..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="form-textarea"
                    data-gramm="false"
                    data-gramm_editor="false"
                    data-enable-grammarly="false"
                  />
                </div>

                {status === 'error' && (
                  <div className="contact-error-banner" role="alert">
                    <AlertCircle size={16} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="contact-submit-row">
                  <span className="contact-dual-note">
                    You&apos;ll also receive an instant confirmation email.
                  </span>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-hero-primary contact-submit-btn"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={16} className="spin-loader-icon" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
