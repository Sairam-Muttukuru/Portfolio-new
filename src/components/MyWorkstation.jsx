import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react'
import './MyWorkstation.css'

export default function MyWorkstation() {
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const workstations = [
    {
      id: 'dev-env',
      num: '01',
      title: 'DEVELOPMENT ENVIRONMENT',
      stackLine: 'React • JavaScript • Vite • VS Code',
      image: '/workstation_dev_env.jpg',
      alt: 'Development Environment — React, JavaScript, Vite, and VS Code',
      row: 'top'
    },
    {
      id: 'backend-apis',
      num: '02',
      title: 'BACKEND & APIS',
      stackLine: 'Spring Boot • Node.js • Express • PostgreSQL • REST APIs',
      image: '/workstation_backend_api.jpg',
      alt: 'Backend & APIs — Spring Boot, Node.js, Express, PostgreSQL, and REST APIs',
      row: 'top'
    },
    {
      id: 'dev-workflow',
      num: '03',
      title: 'DEVELOPMENT WORKFLOW',
      stackLine: 'Git • GitHub • Version Control • Full-Stack Delivery',
      image: '/workstation_workflow_rich.jpg',
      alt: 'Development Workflow — Plan, Code, Commit, Push, and Deploy pipeline with code workspace',
      row: 'bottom-wide'
    },
    {
      id: 'testing-responsive',
      num: '04',
      title: 'TESTING & RESPONSIVE DEVELOPMENT',
      stackLine: 'Responsive UI • Testing • Debugging • Cross-Device Performance',
      image: '/workstation_testing_rich.jpg',
      alt: 'Testing & Responsive Development — Multi-device desktop, laptop, and mobile dashboard verification',
      row: 'bottom-compact'
    }
  ]

  useEffect(() => {
    if (lightboxIdx === null) return

    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    const prevBodyPadding = document.body.style.paddingRight
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth

    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    if (scrollbarW > 0) {
      document.body.style.paddingRight = `${scrollbarW}px`
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null)
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % workstations.length)
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev - 1 + workstations.length) % workstations.length)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      document.body.style.paddingRight = prevBodyPadding
    }
  }, [lightboxIdx, workstations.length])

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section id="workstation" className="workstation-section" aria-label="My Workstation">
      {/* Subtle Cosmic Grid & Ambient Glows matching Portfolio Theme */}
      <div className="workstation-grid-bg" aria-hidden="true" />
      <div className="workstation-glow-left" aria-hidden="true" />
      <div className="workstation-glow-right" aria-hidden="true" />

      <div className="workstation-container">
        {/* Section Header */}
        <motion.div
          className="workstation-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="workstation-kicker-row">
            <span className="workstation-kicker-line" />
            <span className="workstation-kicker-text">ENGINEERING SETUP</span>
            <span className="workstation-kicker-line workstation-kicker-line-rev" />
          </div>

          <h2 className="workstation-main-title">
            My <span className="workstation-title-cyan">Workstation</span>
          </h2>
          <div className="workstation-accent-underline" aria-hidden="true" />

          <p className="workstation-subtitle">
            The tools and development environment I use to design, build, test, and deploy modern full-stack web applications.
          </p>
        </motion.div>

        {/* Top Row: 2 Equal Showcase Cards */}
        <div className="ws-row-top">
          {workstations.slice(0, 2).map((item, idx) => (
            <motion.article
              key={item.id}
              className="ws-showcase-item"
              onMouseMove={handleCardMouseMove}
              onClick={() => setLightboxIdx(idx)}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${item.title} visual`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setLightboxIdx(idx)
                }
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="workstation-visual-frame">
                <div className="ws-card-spotlight" aria-hidden="true" />
                <img
                  src={item.image}
                  alt={item.alt}
                  className="workstation-visual-img"
                  loading="lazy"
                  decoding="async"
                />
                <span className="ws-zoom-hint" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </div>

              <div className="workstation-card-meta">
                <h3 className="workstation-card-title">{item.title}</h3>
                <p className="workstation-card-stack">{item.stackLine}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Row: Asymmetric Wide Workflow + Compact Testing Showcase */}
        <div className="ws-row-bottom">
          {workstations.slice(2, 4).map((item, idx) => {
            const actualIdx = idx + 2
            return (
              <motion.article
                key={item.id}
                className={`ws-showcase-item ${item.row === 'bottom-wide' ? 'ws-item-wide' : 'ws-item-compact'}`}
                onMouseMove={handleCardMouseMove}
                onClick={() => setLightboxIdx(actualIdx)}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${item.title} visual`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setLightboxIdx(actualIdx)
                  }
                }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: 0.12 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="workstation-visual-frame">
                  <div className="ws-card-spotlight" aria-hidden="true" />
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="workstation-visual-img"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="ws-zoom-hint" aria-hidden="true">
                    <Maximize2 size={14} />
                  </span>
                </div>

                <div className="workstation-card-meta">
                  <h3 className="workstation-card-title">{item.title}</h3>
                  <p className="workstation-card-stack">{item.stackLine}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>

      {/* Fullscreen Visual Inspector Lightbox */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxIdx !== null && (
          <motion.div
            className="ws-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={workstations[lightboxIdx].title}
          >
            <motion.div
              className="ws-lightbox-dialog"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="ws-lightbox-header">
                <div className="ws-lightbox-titles">
                  <span className="ws-lightbox-num">{workstations[lightboxIdx].num}</span>
                  <div>
                    <h3 className="ws-lightbox-title">{workstations[lightboxIdx].title}</h3>
                    <p className="ws-lightbox-stack">{workstations[lightboxIdx].stackLine}</p>
                  </div>
                </div>

                <div className="ws-lightbox-controls">
                  <button
                    type="button"
                    className="ws-lb-btn"
                    onClick={() =>
                      setLightboxIdx((prev) => (prev - 1 + workstations.length) % workstations.length)
                    }
                    aria-label="Previous workstation visual"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="ws-lb-btn"
                    onClick={() => setLightboxIdx((prev) => (prev + 1) % workstations.length)}
                    aria-label="Next workstation visual"
                  >
                    <ChevronRight size={18} />
                  </button>
                  <button
                    type="button"
                    className="ws-lb-btn ws-lb-close"
                    onClick={() => setLightboxIdx(null)}
                    aria-label="Close visual preview"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="ws-lightbox-media">
                <img
                  src={workstations[lightboxIdx].image}
                  alt={workstations[lightboxIdx].alt}
                  className="ws-lightbox-img"
                />
              </div>
            </motion.div>
          </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}
