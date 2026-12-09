import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring, useTransform } from 'motion/react'

import About from './components/About'
import TechnicalSkills from './components/TechnicalSkills'
import WorkProcess from './components/WorkProcess'
import FeaturedProjects from './components/FeaturedProjects'
import MyWorkstation from './components/MyWorkstation'
import ContactFooter from './components/ContactFooter'
import ContactModal from './components/ContactModal'

import './App.css'

// Butter-smooth quintic easing programmatic scroller (60fps silky glide)
function smoothScrollTo(targetY, duration = 680) {
  const startY = window.pageYOffset || document.documentElement.scrollTop
  const diff = targetY - startY
  if (Math.abs(diff) < 2) return

  const startTime = performance.now()
  const easeInOutQuint = (t) =>
    t < 0.5 ? 16 * t * t * t * t * t : 1 + 16 * (--t) * t * t * t * t

  let animId

  const cancelOnInteraction = () => {
    cancelAnimationFrame(animId)
    window.removeEventListener('wheel', cancelOnInteraction)
    window.removeEventListener('touchmove', cancelOnInteraction)
  }

  const step = (now) => {
    const elapsed = now - startTime
    const progress = Math.min(elapsed / duration, 1)
    const ease = easeInOutQuint(progress)

    window.scrollTo({ top: startY + diff * ease, behavior: 'instant' })

    if (progress < 1) {
      animId = requestAnimationFrame(step)
    } else {
      window.removeEventListener('wheel', cancelOnInteraction)
      window.removeEventListener('touchmove', cancelOnInteraction)
    }
  }

  window.addEventListener('wheel', cancelOnInteraction, { passive: true })
  window.addEventListener('touchmove', cancelOnInteraction, { passive: true })

  animId = requestAnimationFrame(step)
}

function scrollToSection(id, offset = 75) {
  if (id === 'home') {
    smoothScrollTo(0, 540)
    return
  }
  const el = document.getElementById(id)
  if (el) {
    const yCoord = el.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop) - offset
    smoothScrollTo(Math.max(0, yCoord), 580)
  }
}

// Animated Count-Up Stat Value (starts after delayMs so it syncs with the 3s Hero reveal)
function AnimatedStatNumber({ target, suffix = '', decimals = 0, start, delayMs = 2950 }) {
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!start) return
    let rafId
    const timeoutId = setTimeout(() => {
      const duration = 900
      const t0 = performance.now()

      const tick = (now) => {
        const p = Math.min((now - t0) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setVal(target * eased)
        if (p < 1) {
          rafId = requestAnimationFrame(tick)
        }
      }

      rafId = requestAnimationFrame(tick)
    }, delayMs)

    return () => {
      clearTimeout(timeoutId)
      cancelAnimationFrame(rafId)
    }
  }, [target, start, delayMs])

  return (
    <span className="hero-stat-digit">
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </span>
  )
}

// Smooth Scroll-Linked Transition Bridge between adjacent sections
function SectionBridge() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.96', 'start 0.62']
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 })
  const scaleX = useTransform(smooth, [0, 1], [0.16, 1])
  const opacity = useTransform(smooth, [0, 1], [0.25, 1])

  return (
    <div ref={ref} className="section-seam-bridge" aria-hidden="true">
      <motion.div className="section-seam-beam" style={{ scaleX, opacity }}>
        <span className="section-seam-core" />
      </motion.div>
    </div>
  )
}

// Friction-free GPU Section Reveal (never fights scroll wheel velocity)
function ScrollSectionStage({ children }) {
  return (
    <motion.div
      className="scroll-section-stage"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

const SECTION_RAIL_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'process', label: 'Process' },
  { id: 'projects', label: 'Projects' },
  { id: 'workstation', label: 'Workstation' },
  { id: 'contact', label: 'Contact' }
]

const RESUME_PDF_URL = '/Resume/Sairam_Resume%20now%20latest.pdf'

const HERO_PARTICLES = [
  { id: 1, left: '8%', top: '24%', size: 3, delay: '0s', duration: '9s' },
  { id: 2, left: '18%', top: '68%', size: 2.5, delay: '1.4s', duration: '11s' },
  { id: 3, left: '29%', top: '18%', size: 3.5, delay: '0.8s', duration: '10s' },
  { id: 4, left: '42%', top: '78%', size: 2.5, delay: '2.2s', duration: '12s' },
  { id: 5, left: '48%', top: '34%', size: 3, delay: '1.1s', duration: '9.5s' },
  { id: 6, left: '56%', top: '14%', size: 2.5, delay: '3s', duration: '11.5s' },
  { id: 7, left: '64%', top: '82%', size: 3, delay: '0.5s', duration: '10.5s' },
  { id: 8, left: '88%', top: '22%', size: 3, delay: '1.8s', duration: '12.5s' },
  { id: 9, left: '93%', top: '64%', size: 2.5, delay: '2.6s', duration: '10s' }
]

const ROTATING_SPECIALTIES = [
  'Scalable Spring Boot APIs',
  'Interactive React Interfaces',
  'Real-Time WebSocket Systems',
  'High-Performance Databases'
]

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [loadProgress, setLoadProgress] = useState(0)
  const [activeTab, setActiveTab] = useState('Home')
  const [activeSectionId, setActiveSectionId] = useState('home')
  const [isProjectsOpen, setIsProjectsOpen] = useState(false)
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false)
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [specialtyIdx, setSpecialtyIdx] = useState(0)
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 })

  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const topProgressScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  })

  // Refined cosmic boot preloader (~900ms crisp telemetry sequence)
  useEffect(() => {
    let current = 0
    const timer = setInterval(() => {
      current += Math.max(5, Math.round((100 - current) * 0.22 + 4))
      if (current >= 100) {
        current = 100
        setLoadProgress(100)
        clearInterval(timer)
        setTimeout(() => setIsLoading(false), 240)
      } else {
        setLoadProgress(current)
      }
    }, 32)
    return () => clearInterval(timer)
  }, [])

  // Rotate Hero specialty subtitle smoothly
  useEffect(() => {
    if (isLoading) return
    const id = setInterval(() => {
      setSpecialtyIdx((prev) => (prev + 1) % ROTATING_SPECIALTIES.length)
    }, 2800)
    return () => clearInterval(id)
  }, [isLoading])

  // Lightweight navbar scrolled-state listener (no layout thrashing)
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY
          setIsScrolled(y > 30)
          if (y < 220) {
            setActiveTab('Home')
            setActiveSectionId('home')
          }
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // IntersectionObserver for zero-jank active section nav highlight
  useEffect(() => {
    const sectionMap = [
      { id: 'home', name: 'Home' },
      { id: 'about', name: 'About' },
      { id: 'skills', name: 'Skills' },
      { id: 'process', name: 'Process' },
      { id: 'projects', name: 'Projects' },
      { id: 'workstation', name: 'Projects' },
      { id: 'contact', name: 'Contact' }
    ]

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id)
            const match = sectionMap.find((s) => s.id === entry.target.id)
            if (match) setActiveTab(match.name)
          }
        })
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0.05 }
    )

    sectionMap.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  // Lock background page scroll while any top-level modal is open
  useEffect(() => {
    const anyModalOpen = isProjectsOpen || isContactOpen || isResumeModalOpen || Boolean(isInfoModalOpen)
    if (!anyModalOpen) return

    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    const prevBodyPadding = document.body.style.paddingRight
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth

    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    if (scrollbarW > 0) {
      document.body.style.paddingRight = `${scrollbarW}px`
    }

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      document.body.style.paddingRight = prevBodyPadding
    }
  }, [isProjectsOpen, isContactOpen, isResumeModalOpen, isInfoModalOpen])

  // Close open modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsProjectsOpen(false)
        setIsContactOpen(false)
        setIsResumeModalOpen(false)
        setIsInfoModalOpen(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleHeroMouseMove = (e) => {
    if (!heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setMouseParallax({ x: nx * 16, y: ny * 12 })
  }

  const resetHeroMouse = () => setMouseParallax({ x: 0, y: 0 })

  const handleDownloadResume = async () => {
    try {
      const res = await fetch(RESUME_PDF_URL)
      if (!res.ok) throw new Error('Failed to fetch resume')
      const blob = await res.blob()
      const blobUrl = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = blobUrl
      link.download = 'Sairam_Muttukuru_Resume.pdf'
      document.body.appendChild(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1500)
    } catch {
      window.open(RESUME_PDF_URL, '_blank', 'noopener,noreferrer')
    }
  }

  const handleNavClick = (tabName) => {
    setActiveTab(tabName)
    if (tabName === 'Home') scrollToSection('home')
    else if (tabName === 'About') scrollToSection('about')
    else if (tabName === 'Skills') scrollToSection('skills')
    else if (tabName === 'Process') scrollToSection('process')
    else if (tabName === 'Projects') scrollToSection('projects')
    else if (tabName === 'Contact') scrollToSection('contact')
  }

  const navMenuItems = ['Home', 'About', 'Skills', 'Process', 'Projects', 'Contact']
  const heroReady = !isLoading
  const loaderStatus =
    loadProgress < 35
      ? 'INITIALIZING ARCHITECTURE'
      : loadProgress < 75
        ? 'MOUNTING SHOWCASE & SKILLS'
        : loadProgress < 100
          ? 'CALIBRATING MOTION ENGINE'
          : 'SYSTEM ONLINE'

  return (
    <MotionConfig reducedMotion="user">
      <div className="hero-page-wrapper">
        {/* ====================================================================
            0. COSMIC CYBERNETIC STUDIO LOADER
            ==================================================================== */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              key="preloader"
              className="portfolio-intro-preloader"
              initial={{ opacity: 1 }}
              exit={{
                opacity: 0,
                scale: 1.04,
                pointerEvents: 'none',
                transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] }
              }}
            >
              <div className="preloader-grid-bg" aria-hidden="true" />
              <div className="preloader-content-box">
                <div className="preloader-logo-ring">
                  <div className="preloader-outer-halo" />
                  <div className="preloader-neon-orbit orbit-1" />
                  <div className="preloader-neon-orbit orbit-2" />
                  <div className="preloader-center-badge">
                    <span className="preloader-code-glyph">&lt;/&gt;</span>
                  </div>
                </div>

                <div className="preloader-brand-name">
                  <span>Sairam</span>
                  <span className="p-dot">.</span>
                  <span className="p-domain">dev</span>
                </div>

                <div className="preloader-tagline">{loaderStatus}</div>

                <div className="preloader-track-bar">
                  <div
                    className="preloader-track-fill"
                    style={{ width: `${Math.min(loadProgress, 100)}%` }}
                  >
                    <div className="preloader-track-gleam" />
                  </div>
                </div>

                <div className="preloader-percent-num">
                  <span>{String(Math.min(loadProgress, 100)).padStart(2, '0')}</span>%
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Desktop Section Navigator Rail */}
        {heroReady && (
          <nav className="section-rail-nav" aria-label="Section quick navigation">
            {SECTION_RAIL_ITEMS.map((item) => {
              const isActive = activeSectionId === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`section-rail-dot-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => scrollToSection(item.id)}
                  aria-label={`Jump to ${item.label}`}
                >
                  <span className="section-rail-tooltip">{item.label}</span>
                  <span className="section-rail-dot" />
                </button>
              )
            })}
          </nav>
        )}

        {/* 0.5. COSMIC TOP SCROLL PROGRESS RIBBON */}
        <motion.div
          className="global-scroll-progress-bar"
          style={{ scaleX: topProgressScale }}
          aria-hidden="true"
        />

        {/* 1. FIXED TOP NAVBAR */}
        <header className="site-navbar-wrapper">
          <motion.div
            className={`site-navbar ${isScrolled ? 'scrolled' : ''}`}
            initial={{ opacity: 0, y: -22 }}
            animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -22 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="brand-logo"
              onClick={() => handleNavClick('Home')}
              title="Sairam Portfolio"
            >
              <span className="brand-code-badge">&lt;/&gt;</span>
              <span className="brand-name-text">Sairam</span>
              <span className="brand-dot-blue">•</span>
            </div>

            <nav aria-label="Main Navigation">
              <ul className="nav-links-menu">
                {navMenuItems.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      className={`nav-btn-link ${activeTab === item ? 'active' : ''}`}
                      onClick={() => handleNavClick(item)}
                    >
                      {item}
                      {activeTab === item && (
                        <motion.div
                          className="nav-active-glow-indicator"
                          layoutId="navIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.button
              type="button"
              className="btn-nav-resume"
              onClick={() => setIsResumeModalOpen(true)}
              title="Download Sairam's Resume"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Resume</span>
            </motion.button>
          </motion.div>
        </header>

        {/* ====================================================================
            HERO LANDING SECTION (Animated Cosmic Developer Workspace)
            ==================================================================== */}
        <div
          ref={heroRef}
          className="hero-section-wrapper"
          id="home"
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={resetHeroMouse}
        >
          {/* GPU-Animated Ambient Cosmic Layers */}
          <div className="hero-aurora-orb orb-left" aria-hidden="true" />
          <div className="hero-aurora-orb orb-right" aria-hidden="true" />
          <div className="hero-perspective-grid" aria-hidden="true" />
          <div className="hero-particles-layer" aria-hidden="true">
            {HERO_PARTICLES.map((p) => (
              <span
                key={p.id}
                className="hero-star-particle"
                style={{
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDelay: p.delay,
                  animationDuration: p.duration
                }}
              />
            ))}
          </div>

          <main className="hero-main-container">
            {/* LEFT COLUMN: 3.2-Second Choreographed Professional Entrance */}
            <section className="hero-content-col" aria-label="Developer Introduction">
              {/* Step 1 (0.55s): Role Pill + Live Cycling Specialty */}
              <motion.div
                className="hero-role-pill"
                initial={{ opacity: 0, x: -24 }}
                animate={heroReady ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
                transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="hero-role-dot" />
                <span className="hero-role-text">Software Developer</span>
                <span className="hero-role-sep">•</span>
                <div className="hero-specialty-ticker">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={specialtyIdx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="hero-specialty-text"
                    >
                      {ROTATING_SPECIALTIES[specialtyIdx]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Step 2 (0.95s -> 1.95s): Animated Masked Line Headline */}
              <h1 className="hero-main-headline">
                <span className="headline-line-mask">
                  <motion.span
                    className="headline-line-inner"
                    initial={{ y: '108%', opacity: 0 }}
                    animate={heroReady ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                    transition={{ duration: 0.8, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
                  >
                    Turning Ideas Into
                  </motion.span>
                </span>
                <span className="headline-line-mask">
                  <motion.span
                    className="headline-line-inner"
                    initial={{ y: '108%', opacity: 0 }}
                    animate={heroReady ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                    transition={{ duration: 0.85, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    Powerful <span className="hero-digital-highlight">Digital</span>
                  </motion.span>
                </span>
                <span className="headline-line-mask">
                  <motion.span
                    className="headline-line-inner"
                    initial={{ y: '108%', opacity: 0 }}
                    animate={heroReady ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                    transition={{ duration: 0.85, delay: 1.65, ease: [0.16, 1, 0.3, 1] }}
                  >
                    Experiences.
                  </motion.span>
                </span>
              </h1>

              {/* Step 3 (1.95s -> 2.45s): Bio with Self-Drawing Left Accent Bar */}
              <motion.div
                className="hero-bio-container"
                initial={{ opacity: 0, x: -18 }}
                animate={heroReady ? { opacity: 1, x: 0 } : { opacity: 0, x: -18 }}
                transition={{ duration: 0.75, delay: 1.98, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  className="hero-bio-bar"
                  initial={{ scaleY: 0 }}
                  animate={heroReady ? { scaleY: 1 } : { scaleY: 0 }}
                  transition={{ duration: 0.7, delay: 2.05, ease: [0.16, 1, 0.3, 1] }}
                />
                <p className="hero-bio-text">
                  I'm Sairam, a Software Developer who loves building scalable web applications, intuitive user experiences, and reliable backend systems using modern technologies.
                </p>
              </motion.div>

              {/* Step 4 (2.30s -> 2.75s): Action Buttons Row */}
              <motion.div
                className="hero-actions-row"
                initial={{ opacity: 0, y: 18 }}
                animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ duration: 0.7, delay: 2.32, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.button
                  type="button"
                  className="btn-hero-primary-blue btn-shimmer-cta"
                  onClick={() => scrollToSection('projects')}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="cta-shine-sweep" aria-hidden="true" />
                  <span>Explore My Projects</span>
                  <span className="btn-arrow-icon">→</span>
                </motion.button>

                <motion.a
                  href="https://github.com/Sairam-Muttukuru"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-hero-glass"
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>View GitHub</span>
                </motion.a>

                <motion.button
                  type="button"
                  className="btn-hero-glass"
                  onClick={() => setIsContactOpen(true)}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>Let's Connect</span>
                </motion.button>
              </motion.div>

              {/* Step 5 (2.60s -> 3.10s): Staggered Tech Stack Pills */}
              <motion.div
                className="hero-tech-pills-row"
                initial={{ opacity: 0, y: 14 }}
                animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ duration: 0.65, delay: 2.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {[
                  { name: 'Java', icon: '/Technical-skills-clean/java.png' },
                  { name: 'Spring Boot', icon: '/Technical-skills-clean/springboot.png' },
                  { name: 'React', icon: '/Technical-skills-clean/reactjs.png' },
                  { name: 'Node.js', icon: '/Technical-skills-clean/nodejs.png' },
                  { name: 'Python', icon: '/Technical-skills-clean/python.png' },
                ].map((tech, idx) => (
                  <motion.div
                    key={tech.name}
                    className="hero-tech-badge-pill"
                    onClick={() => scrollToSection('skills')}
                    initial={{ opacity: 0, y: 12, scale: 0.92 }}
                    animate={heroReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.92 }}
                    transition={{ duration: 0.45, delay: 2.65 + idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -3, scale: 1.05 }}
                  >
                    <img src={tech.icon} alt={tech.name} className="hero-tech-badge-icon" />
                    <span className="hero-tech-badge-label">{tech.name}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Step 6 (2.95s -> 3.55s): Animated Count-Up Stats Row */}
              <motion.div
                className="hero-stats-row"
                initial={{ opacity: 0, y: 16 }}
                animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.7, delay: 2.95, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="hero-stat-item" onClick={() => scrollToSection('projects')}>
                  <div className="hero-stat-glyph-box">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                  </div>
                  <div className="hero-stat-text-stack">
                    <AnimatedStatNumber target={3} suffix="+" start={heroReady} delayMs={3000} />
                    <span className="hero-stat-desc">Major Projects</span>
                  </div>
                </div>

                <div className="hero-stat-divider-line" />

                <div className="hero-stat-item" onClick={() => window.open('https://github.com/Sairam-Muttukuru', '_blank', 'noopener,noreferrer')}>
                  <div className="hero-stat-glyph-box">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#94a3b8">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </div>
                  <div className="hero-stat-text-stack">
                    <AnimatedStatNumber target={200} suffix="+" start={heroReady} delayMs={3000} />
                    <span className="hero-stat-desc">DSA Problems</span>
                  </div>
                </div>

                <div className="hero-stat-divider-line" />

                <div className="hero-stat-item" onClick={() => scrollToSection('about')}>
                  <div className="hero-stat-glyph-box">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="1.2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <div className="hero-stat-text-stack">
                    <AnimatedStatNumber target={8.8} decimals={1} suffix="+" start={heroReady} delayMs={3000} />
                    <span className="hero-stat-desc">BTech CGPA</span>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* RIGHT COLUMN: Clean Animated Cosmic Portrait Stage */}
            <section className="hero-visual-col" aria-label="Sairam Workspace Visual">
              {/* Rotating Cosmic Halo Rings Behind Portrait */}
              <div className="hero-orbit-ring orbit-outer" aria-hidden="true" />
              <div className="hero-orbit-ring orbit-inner" aria-hidden="true" />

              <motion.div
                className="hero-portrait-stage"
                initial={{ opacity: 0, x: 42, scale: 0.96 }}
                animate={heroReady ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 42, scale: 0.96 }}
                transition={{ duration: 1.15, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  transform: `translate3d(${mouseParallax.x}px, ${mouseParallax.y}px, 0)`
                }}
              >
                <div className="hero-portrait-float-wrap">
                  <img
                    src="/hero_sairam_original.jpg"
                    alt="Sairam - Software Developer"
                    className="hero-portrait-image"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </motion.div>
            </section>
          </main>

          {/* Animated Scroll-Down Cue (Appears cleanly at 3.25s without pushing layout) */}
          <motion.button
            type="button"
            className="hero-scroll-cue"
            onClick={() => scrollToSection('about')}
            initial={{ opacity: 0, y: 10 }}
            animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.65, delay: 3.25 }}
            aria-label="Scroll to About section"
          >
            <span className="scroll-mouse-shell">
              <span className="scroll-mouse-wheel" />
            </span>
            <span className="scroll-cue-label">Scroll</span>
          </motion.button>
        </div>

        {/* ====================================================================
            PORTFOLIO SECTIONS (Friction-free GPU transitions & luminous seams)
            ==================================================================== */}
        <SectionBridge />
        <ScrollSectionStage>
          <About />
        </ScrollSectionStage>

        <SectionBridge />
        <ScrollSectionStage>
          <TechnicalSkills />
        </ScrollSectionStage>

        <SectionBridge />
        <WorkProcess />

        <SectionBridge />
        <FeaturedProjects />

        <SectionBridge />
        <MyWorkstation />

        <SectionBridge />
        <ScrollSectionStage>
          <ContactFooter
            onNavigate={(sectionId) => scrollToSection(sectionId)}
            onOpenContact={() => setIsContactOpen(true)}
            onOpenResume={() => setIsResumeModalOpen(true)}
          />
        </ScrollSectionStage>

        {/* ====================================================================
            INTERACTIVE MODALS
            ==================================================================== */}
        {isProjectsOpen && (
          <div className="modal-overlay" onClick={() => setIsProjectsOpen(false)}>
            <div className="modal-content-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3 className="modal-title">
                  Featured <span className="modal-title-accent">Projects</span>
                </h3>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setIsProjectsOpen(false)}
                >
                  ✕
                </button>
              </div>
              <p style={{ color: '#a3968d', fontSize: '0.92rem', marginBottom: '16px' }}>
                Handpicked scalable backend systems and responsive web applications.
              </p>
            </div>
          </div>
        )}

        {isResumeModalOpen && (
          <div className="modal-overlay" onClick={() => setIsResumeModalOpen(false)}>
            <div className="modal-content-card modal-resume-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <span className="modal-kicker">CURRICULUM VITAE</span>
                  <h3 className="modal-title">
                    Sairam&apos;s <span className="modal-title-accent">Resume</span>
                  </h3>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setIsResumeModalOpen(false)}
                  aria-label="Close resume modal"
                >
                  ✕
                </button>
              </div>

              <div className="resume-preview-summary">
                <div>
                  <h4 className="resume-summary-name">Sairam Muttukuru</h4>
                  <p className="resume-summary-role">
                    B.Tech CSE Graduate • Backend &amp; Full-Stack Developer (Java, Spring Boot, React, PostgreSQL)
                  </p>
                </div>
                <span className="resume-pdf-badge">PDF • Updated</span>
              </div>

              <div className="resume-pdf-viewer-frame">
                <iframe
                  src={`${RESUME_PDF_URL}#view=FitH`}
                  title="Sairam Muttukuru Resume PDF Preview"
                  className="resume-pdf-iframe"
                />
              </div>

              <div className="resume-modal-actions">
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="btn-hero-primary"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Download Resume PDF</span>
                </button>

                <a
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-hero-secondary"
                >
                  <span>Open in New Tab ↗</span>
                </a>

                <button
                  type="button"
                  className="btn-hero-secondary"
                  onClick={() => {
                    setIsResumeModalOpen(false)
                    setIsContactOpen(true)
                  }}
                >
                  <span>Contact Sairam</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
        />

        {isInfoModalOpen && (
          <div className="modal-overlay" onClick={() => setIsInfoModalOpen(null)}>
            <div className="modal-content-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3 className="modal-title">
                  {isInfoModalOpen} <span className="modal-title-accent">Overview</span>
                </h3>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setIsInfoModalOpen(null)}
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  )
}
