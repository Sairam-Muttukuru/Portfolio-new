import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'motion/react'
import './WorkProcess.css'

export default function WorkProcess() {
  const [selectedModalStep, setSelectedModalStep] = useState(null)

  useEffect(() => {
    if (!selectedModalStep) return
    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    const prevBodyPadding = document.body.style.paddingRight
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth

    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    if (scrollbarW > 0) {
      document.body.style.paddingRight = `${scrollbarW}px`
    }

    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedModalStep(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      document.body.style.paddingRight = prevBodyPadding
    }
  }, [selectedModalStep])

  const steps = [
    {
      id: '01',
      title: 'Understand',
      image: '/workflow_clean_01.jpg',
      description: 'Analyze the requirements, identify the problem, and define a clear solution.',
      tagText: 'Analyze • Plan',
      tagIcon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      ),
      details: [
        'Understand User Needs: Identify target users, pain points, expectations, and use-case scenarios.',
        'Gather Requirements: Document functional & non-functional requirements and technical constraints.',
        'Problem Formulation: Define clear problem boundaries, root causes, and target outcomes.',
        'Define Scope & Roadmap: Establish key deliverables, milestones, and acceptance criteria.'
      ]
    },
    {
      id: '02',
      title: 'Design',
      image: '/workflow_clean_02.jpg',
      description: 'Plan the architecture, design the database, and create an intuitive and scalable flow.',
      tagText: 'Plan • Architect',
      tagIcon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      ),
      details: [
        'System Architecture: Modular layered structure, clean separation of concerns, and scalable contracts.',
        'Database Schema: Entity relationships, PostgreSQL table indexing, normalization, and data integrity.',
        'User Journey & Wireframes: Map smooth user flows, intuitive navigational hierarchies, and low-latency layouts.',
        'Design System: Dark cosmic aesthetics, accessible contrast, clean typography, and reusable components.'
      ]
    },
    {
      id: '03',
      title: 'Develop',
      image: '/workflow_clean_03.jpg',
      description: 'Build the application using clean, maintainable code and the right technologies.',
      tagText: 'Code • Build',
      tagIcon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
      details: [
        'Frontend Engineering: Modern React components, smooth Framer Motion transitions, responsive views.',
        'Backend Development: Robust REST APIs, Spring Boot microservices, MVC patterns, secure authorization.',
        'Database Integration: Efficient connection pooling, PostgreSQL queries, transactions, and caching.',
        'Code Quality: Clean code principles, DRY architecture, and self-documenting implementation.'
      ]
    },
    {
      id: '04',
      title: 'Test',
      image: '/workflow_clean_04.jpg',
      description: 'Test the features, fix issues, and ensure the application is reliable and secure.',
      tagText: 'Test • Ensure',
      tagIcon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      ),
      details: [
        'Functional & Unit Testing: Verify every workflow, edge cases, input validation, and expected responses.',
        'Cross-Device & Browser QA: Flawless layout and interaction across mobile, tablet, and 4K desktop.',
        'Performance Optimization: Asset compression, lazy loading, and bundle size reduction for rapid load times.',
        'Security Review: Parameter sanitation, vulnerability prevention, and HTTPS protocol compliance.'
      ]
    },
    {
      id: '05',
      title: 'Deploy',
      image: '/workflow_clean_05.jpg',
      description: 'Deploy the application to a live environment and continuously improve it.',
      tagText: 'Deploy • Monitor',
      tagIcon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
          <polyline points="12 12 12 16" />
          <polyline points="9 13 12 10 15 13" />
        </svg>
      ),
      details: [
        'Live Production Deployment: Automated build pipeline, optimized bundles, and cloud host deployment.',
        'Continuous Health Telemetry: Monitor live uptime, error tracking, and response latency.',
        'User Feedback Incorporation: Iterate features and optimize workflows based on actual usage patterns.',
        'Ongoing Evolution: Keep dependencies updated, maintain security patches, and add new capabilities.'
      ]
    }
  ]

  const principles = [
    {
      title: 'User-Centric Development',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    },
    {
      title: 'Clean & Maintainable Code',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 3h12l4 6-10 13L2 9z" />
          <path d="M11 3 8 9l4 13 4-13-3-6" />
          <path d="M2 9h20" />
        </svg>
      )
    },
    {
      title: 'Scalable & Secure Solutions',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      )
    },
    {
      title: 'Continuous Improvement',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      )
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  }

  return (
    <section id="process" className="work-process-section" aria-label="Development Process">
      {/* Cybernetic ambient code symbol */}
      <div className="workflow-ambient-code-badge" aria-hidden="true">
        <span className="workflow-code-glyph">&lt;/&gt;</span>
        <div className="workflow-dot-matrix">
          <span /><span /><span /><span />
          <span /><span /><span /><span />
          <span /><span /><span /><span />
        </div>
      </div>

      <div className="workflow-container">
        {/* ==================================================================
            1. SECTION HEADER (MY WORK PROCESS capsule & Title)
            ================================================================== */}
        <motion.div
          className="workflow-header-wrap"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Capsule Kicker: —— MY WORK PROCESS —— */}
          <div className="workflow-kicker-capsule-row">
            <span className="workflow-kicker-line-left" />
            <div className="workflow-kicker-capsule">
              <span className="workflow-kicker-text">MY WORK PROCESS</span>
            </div>
            <span className="workflow-kicker-line-right" />
          </div>

          {/* Main Title: My Development Workflow */}
          <h2 className="workflow-main-title">
            My Development <span className="workflow-title-cyan">Workflow</span>
          </h2>

          {/* Subtitle */}
          <p className="workflow-subtitle">
            A structured and iterative process I follow to turn ideas into <span className="workflow-highlight-cyan">scalable, real-world solutions.</span>
          </p>
        </motion.div>

        {/* ==================================================================
            2. 5 WORKFLOW CARDS ROW WITH NEON CHEVRONS
            ================================================================== */}
        <motion.div
          className="workflow-row-wrapper"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {steps.map((step, idx) => {
            const isPurpleFeatured = step.id === '03'

            return (
              <div key={step.id} style={{ display: 'contents' }}>
                <motion.div
                  className={`workflow-card ${isPurpleFeatured ? 'card-purple-featured' : ''}`}
                  variants={cardVariants}
                  onClick={() => {
                    setSelectedModalStep(step)
                  }}
                  title={`Click to view ${step.title} details`}
                >
                  {/* Top Node Badge */}
                  <div className="workflow-top-node">{step.id}</div>

                  {/* 3D Stage Image */}
                  <div className="workflow-stage-wrap">
                    <img
                      src={step.image}
                      alt={`${step.title} Stage`}
                      className="workflow-stage-img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="workflow-card-body">
                    <h3 className="workflow-card-title">{step.title}</h3>
                    <p className="workflow-card-desc">{step.description}</p>

                    {/* Bottom Tag */}
                    <div className="workflow-tag-pill">
                      {step.tagIcon}
                      <span>{step.tagText}</span>
                    </div>
                  </div>
                </motion.div>

                {/* Neon Chevron between cards (not after last card) */}
                {idx < steps.length - 1 && (
                  <span className="workflow-chevron" aria-hidden="true">»</span>
                )}
              </div>
            )
          })}
        </motion.div>

        {/* ==================================================================
            3. BOTTOM DOCK: "KEY PRINCIPLES"
            ================================================================== */}
        <motion.div
          className="workflow-principles-dock"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.2 }}
        >
          {/* Floating Star Badge */}
          <div className="principles-center-badge">
            <span className="principles-badge-star">★</span>
            <span>Key Principles</span>
          </div>

          {principles.map((pr) => (
            <div key={pr.title} className="principle-item">
              <div className="principle-icon-wrap">
                {pr.icon}
              </div>
              <span className="principle-label">{pr.title}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ==================================================================
          4. DETAILED BREAKDOWN MODAL (Portaled above all stacking contexts)
          ================================================================== */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedModalStep && (
          <motion.div
            className="workflow-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedModalStep(null)}
          >
            <motion.div
              className="workflow-modal-content"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="workflow-modal-close-btn"
                onClick={() => setSelectedModalStep(null)}
                aria-label="Close modal"
              >
                ✕
              </button>

              <div className="workflow-modal-header">
                <div
                  className="workflow-modal-node"
                  style={{
                    background: selectedModalStep.id === '03' ? '#7c3aed' : '#0284c7',
                    boxShadow: selectedModalStep.id === '03' ? '0 0 16px rgba(192, 132, 252, 0.8)' : '0 0 16px rgba(56, 189, 248, 0.8)'
                  }}
                >
                  {selectedModalStep.id}
                </div>
                <div>
                  <span style={{ fontSize: '0.78rem', fontWeight: '700', color: selectedModalStep.id === '03' ? '#c084fc' : '#38bdf8', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                    STEP {selectedModalStep.id}
                  </span>
                  <h3 className="workflow-modal-title">{selectedModalStep.title}</h3>
                </div>
              </div>

              <p className="workflow-modal-desc">{selectedModalStep.description}</p>

              <div style={{ marginBottom: '14px', fontSize: '0.86rem', fontWeight: '700', color: selectedModalStep.id === '03' ? '#c084fc' : '#38bdf8', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Key Focus &amp; Deliverables
              </div>

              <ul className="workflow-modal-checklist">
                {selectedModalStep.details.map((point, idx) => (
                  <li key={idx} className="workflow-modal-item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={selectedModalStep.id === '03' ? '#c084fc' : '#38bdf8'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="workflow-tag-pill" style={{ padding: '7px 16px', fontSize: '0.82rem' }}>
                {selectedModalStep.tagIcon}
                <span>{selectedModalStep.tagText}</span>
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
