import { useState } from 'react'
import { motion } from 'motion/react'
import { Copy, Check, ArrowUpRight, Send, FileText, ArrowUp, MapPin, Sparkles } from 'lucide-react'
import './ContactFooter.css'

export default function ContactFooter({ onNavigate, onOpenContact, onOpenResume }) {
  const [copied, setCopied] = useState(false)
  const email = 'sairammuttukuru@gmail.com'

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      onOpenContact()
    }
  }

  const handleCardSpot = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  const navLinks = [
    { label: 'Home', target: 'home' },
    { label: 'About', target: 'about' },
    { label: 'Skills', target: 'skills' },
    { label: 'Process', target: 'process' },
    { label: 'Projects', target: 'projects' },
    { label: 'Workstation', target: 'workstation' }
  ]

  return (
    <footer id="contact" className="contact-footer-section" aria-label="Contact and Footer">
      {/* Sweeping Cosmic Horizon Dome */}
      <div className="cf-horizon-dome" aria-hidden="true" />
      <div className="cf-grid-backdrop" aria-hidden="true" />
      <div className="cf-ambient-glow-top" aria-hidden="true" />

      <div className="cf-inner-container">
        {/* ====================================================================
            1. UNIQUE FINALE SHOWCASE CARD ("LET'S BUILD SOMETHING ICONIC")
            ==================================================================== */}
        <motion.div
          className="cf-finale-card"
          onMouseMove={handleCardSpot}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="cf-finale-spotlight" aria-hidden="true" />

          <div className="cf-cta-row">
            <div className="cf-cta-left">
              <div className="cf-availability-pill">
                <span className="cf-avail-dot" />
                <span>OPEN TO SWE &amp; FULL-STACK ROLES</span>
              </div>

              <h2 className="cf-cta-headline">
                HAVE A PROJECT?
                <span className="cf-cta-accent">LET&apos;S BUILD IT.</span>
              </h2>

              <p className="cf-cta-pitch">
                Looking for an engineer who cares deeply about clean Spring Boot / Node architectures, pixel-sharp React UI, and reliable delivery? Let&apos;s turn your next bold idea into production reality.
              </p>

              {/* Quick Finale Dock Pills */}
              <div className="cf-quick-actions">
                <button
                  type="button"
                  className={`btn-copy-email ${copied ? 'copied' : ''}`}
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? 'EMAIL COPIED' : 'COPY EMAIL'}</span>
                </button>

                <button
                  type="button"
                  className="btn-send-transmission"
                  onClick={onOpenContact}
                >
                  <Send size={14} />
                  <span>SEND MESSAGE</span>
                </button>

                <button
                  type="button"
                  className="btn-finale-ghost"
                  onClick={onOpenResume}
                >
                  <FileText size={14} />
                  <span>RESUME</span>
                </button>
              </div>
            </div>

            {/* Dual Orbital Interactive Hire Core */}
            <div className="cf-cta-right">
              <div className="hire-orb-wrapper">
                <div className="hire-orb-orbit-outer" aria-hidden="true" />
                <div className="hire-orb-orbit-ring" aria-hidden="true" />
                <motion.button
                  type="button"
                  className="hire-orb-button"
                  onClick={onOpenContact}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label="Open contact form to hire Sairam"
                >
                  <Sparkles size={16} className="hire-orb-spark" />
                  <span className="hire-orb-label">HIRE ME</span>
                  <ArrowUpRight size={19} className="hire-orb-arrow" />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Direct Transmission Strip Integrated Inside Finale Card */}
          <div className="cf-transmission-strip">
            <div className="transmission-left">
              <span className="transmission-kicker">DIRECT TRANSMISSION CHANNEL</span>
              <a href={`mailto:${email}`} className="transmission-email">
                {email}
              </a>
            </div>

            <div className="cf-status-badge-group">
              <span className="cf-loc-chip">
                <MapPin size={14} />
                <span>Nellore, India • Remote Ready</span>
              </span>
              <a
                href="https://github.com/Sairam-Muttukuru"
                target="_blank"
                rel="noreferrer"
                className="cf-github-chip"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>Sairam-Muttukuru</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href="https://www.linkedin.com/in/sairammuttukuru"
                target="_blank"
                rel="noreferrer"
                className="cf-github-chip"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* ====================================================================
            2. ARCHITECTURAL 4-COLUMN COSMIC FOOTER
            ==================================================================== */}
        <div className="cf-footer-main">
          <div className="cf-footer-grid">
            {/* Col 1: Brand + Cursive Signature */}
            <div className="cf-footer-brand">
              <div className="cf-brand-lockup" onClick={() => onNavigate('home')}>
                <span className="cf-brand-glyph">&lt;/&gt;</span>
                <span className="cf-brand-name">Sairam</span>
                <span className="cf-brand-dot">.dev</span>
              </div>
              <p className="cf-brand-bio">
                Engineering scalable backend systems, real-time WebSocket architectures, and refined React user interfaces.
              </p>
              <div className="cf-signature-script">Crafted with precision — Sairam Muttukuru</div>
            </div>

            {/* Col 2: Navigation */}
            <div className="cf-footer-col">
              <h3 className="cf-col-heading">NAVIGATION</h3>
              <ul className="cf-col-list">
                {navLinks.map((link) => (
                  <li key={link.target}>
                    <button
                      type="button"
                      className="cf-footer-link"
                      onClick={() => onNavigate(link.target)}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Connect */}
            <div className="cf-footer-col">
              <h3 className="cf-col-heading">CONNECT</h3>
              <ul className="cf-col-list">
                <li>
                  <a
                    href="https://github.com/Sairam-Muttukuru"
                    target="_blank"
                    rel="noreferrer"
                    className="cf-footer-link"
                  >
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/sairammuttukuru"
                    target="_blank"
                    rel="noreferrer"
                    className="cf-footer-link"
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    className="cf-footer-link"
                    onClick={onOpenContact}
                  >
                    Direct Email
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="cf-footer-link"
                    onClick={onOpenResume}
                  >
                    Download Resume
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: Focus Areas */}
            <div className="cf-footer-col">
              <h3 className="cf-col-heading">CORE FOCUS</h3>
              <ul className="cf-col-list">
                <li className="cf-focus-item">Java &amp; Spring Boot APIs</li>
                <li className="cf-focus-item">React 19 &amp; Node.js Systems</li>
                <li className="cf-focus-item">PostgreSQL &amp; System Design</li>
                <li className="cf-focus-item">Clean Full-Stack Architecture</li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & Back-to-Top Strip */}
          <div className="cf-footer-bottom-bar">
            <span className="cf-copyright">
              © {new Date().getFullYear()} Sairam Muttukuru. All rights reserved.
            </span>

            <button
              type="button"
              className="cf-back-top-btn"
              onClick={() => onNavigate('home')}
            >
              <span>Back to Top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
