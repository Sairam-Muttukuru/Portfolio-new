import { useState } from 'react'
import { motion } from 'motion/react'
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
      {/* Subtle Cosmic Ambient Glow */}
      <div className="cf-ambient-glow-top" aria-hidden="true" />

      {/* ====================================================================
          1. HEROIC CTA BAND ("HAVE A PROJECT? LET'S TALK" + ORBITAL HIRE ME)
          ==================================================================== */}
      <div className="cf-cta-container">
        <motion.div
          className="cf-cta-left"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="cf-availability-pill">
            <span className="cf-avail-dot" />
            <span>OPEN TO OPPORTUNITIES</span>
          </div>

          <h2 className="cf-cta-headline">
            HAVE A PROJECT?
            <span className="cf-cta-accent">LET&apos;S TALK</span>
          </h2>

          <p className="cf-cta-pitch">
            Have an ambitious product vision, a scalable backend architecture challenge, or a full-stack engineering role? Send a transmission and let&apos;s build something remarkable.
          </p>
        </motion.div>

        <motion.div
          className="cf-cta-right"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hire-orb-wrapper">
            <div className="hire-orb-orbit-ring" aria-hidden="true" />
            <motion.button
              type="button"
              className="hire-orb-button"
              onClick={onOpenContact}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Open contact form to hire Sairam"
            >
              <span className="hire-orb-label">HIRE ME</span>
              <span className="hire-orb-arrow">↗</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* ====================================================================
          2. DIRECT TRANSMISSION EMAIL BAR
          ==================================================================== */}
      <div className="cf-transmission-band">
        <div className="cf-transmission-inner">
          <div className="transmission-left">
            <span className="transmission-kicker">DIRECT TRANSMISSION</span>
            <a href={`mailto:${email}`} className="transmission-email">
              {email}
            </a>
          </div>

          <div className="transmission-actions">
            <button
              type="button"
              className={`btn-copy-email ${copied ? 'copied' : ''}`}
              onClick={handleCopyEmail}
            >
              {copied ? (
                <>
                  <span>✓</span>
                  <span>COPIED EMAIL</span>
                </>
              ) : (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                  <span>COPY EMAIL</span>
                </>
              )}
            </button>

            <button
              type="button"
              className="btn-send-transmission"
              onClick={onOpenContact}
            >
              <span>SEND MESSAGE</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>

      {/* ====================================================================
          3. 4-COLUMN COSMIC PORTFOLIO FOOTER
          ==================================================================== */}
      <div className="cf-footer-main">
        <div className="cf-footer-grid">
          {/* Col 1: Brand Identity */}
          <div className="cf-footer-brand">
            <div className="cf-brand-lockup" onClick={() => onNavigate('home')}>
              <span className="cf-brand-glyph">&lt;/&gt;</span>
              <span className="cf-brand-name">Sairam</span>
              <span className="cf-brand-dot">.dev</span>
            </div>
            <p className="cf-brand-bio">
              Engineering scalable backend architectures, real-time systems, and refined full-stack web experiences.
            </p>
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

          {/* Col 3: Social */}
          <div className="cf-footer-col">
            <h3 className="cf-col-heading">CONNECT</h3>
            <ul className="cf-col-list">
              <li>
                <a
                  href="https://github.com/sairammuttukuru"
                  target="_blank"
                  rel="noreferrer"
                  className="cf-footer-link"
                >
                  GitHub ↗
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

          {/* Col 4: Location */}
          <div className="cf-footer-col">
            <h3 className="cf-col-heading">LOCATION</h3>
            <div className="cf-location-block">
              <div className="cf-location-primary">Nellore, Andhra Pradesh, India</div>
              <div className="cf-location-sub">Available for Full-Time &amp; Remote</div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="cf-footer-bottom-bar">
          <span className="cf-copyright">
            © {new Date().getFullYear()} Sairam Muttukuru. Crafted with React &amp; Framer Motion.
          </span>
          <button
            type="button"
            className="cf-back-top-btn"
            onClick={() => onNavigate('home')}
          >
            <span>Back to Top</span>
            <span>↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
