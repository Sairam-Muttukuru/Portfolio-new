import { useState } from 'react'
import { motion } from 'motion/react'
import './About.css'

export default function About() {
  const portraitPhoto = '/about_sairam_portrait.jpg'
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const cardSlideLeft = {
    hidden: { opacity: 0, x: -42, scale: 0.97 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] }
    }
  }

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.08
      }
    }
  }

  const itemFadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
    }
  }

  const pillars = [
    {
      num: '01',
      title: 'Build',
      desc: 'Full-Stack Applications',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
          <polyline points="8 9 5 12 8 15" />
          <polyline points="16 9 19 12 16 15" />
        </svg>
      )
    },
    {
      num: '02',
      title: 'Learn',
      desc: 'New Technologies',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
          <line x1="9" y1="9" x2="9.01" y2="9" />
          <line x1="15" y1="15" x2="15.01" y2="15" />
        </svg>
      )
    },
    {
      num: '03',
      title: 'Solve',
      desc: 'Real-World Problems',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      )
    }
  ]

  const infoCards = [
    {
      title: 'Education',
      accent: 'cyan',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
        </svg>
      ),
      mainVal: 'B.Tech in Computer Science',
      subVal: 'Narayana Engineering College, Nellore'
    },
    {
      title: 'Location',
      accent: 'indigo',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      mainVal: 'Nellore,',
      subVal: 'Andhra Pradesh, India'
    },
    {
      title: 'Interests',
      accent: 'pink',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      ),
      interests: 'Problem Solving • Building Projects • Tech Exploration • Anime • Cricket'
    }
  ]

  const handlePortraitMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -y * 7, ry: x * 7 })
  }

  const resetPortraitTilt = () => setTilt({ rx: 0, ry: 0 })

  const handleSpotlightMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section id="about" className="about-section-wrapper" aria-label="About Sairam">
      {/* Subtle Cosmic Grid & Ambient Background Lights */}
      <div className="about-grid-overlay" aria-hidden="true" />
      <div className="about-ambient-glow-top" aria-hidden="true" />
      <div className="about-ambient-glow-bottom" aria-hidden="true" />

      <div className="about-container">
        {/* LEFT COLUMN: INTERACTIVE ORBITAL PORTRAIT SHIELD */}
        <div className="about-left-column">
          <motion.div
            className="about-portrait-wrap"
            variants={cardSlideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            onMouseMove={handlePortraitMove}
            onMouseLeave={resetPortraitTilt}
          >
            {/* Subtle Rotating Orbital Aura Behind Frame */}
            <div className="about-portrait-orbit" aria-hidden="true" />
            <div className="about-portrait-ambient-glow" aria-hidden="true" />

            {/* Asymmetric Shield Frame with GPU 3D Tilt */}
            <div
              className="about-portrait-frame"
              style={{
                transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
              }}
            >
              <img
                src={portraitPhoto}
                alt="Sairam Muttukuru - Software Developer"
                className="about-portrait-img"
                loading="lazy"
                decoding="async"
              />
              <div className="about-portrait-sheen" aria-hidden="true" />
            </div>

            {/* Crisp Floating Status Chips anchored neatly at shield edges */}
            <motion.div
              className="about-badge-top"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.35 }}
            >
              <span className="about-badge-cyan-dot" />
              <span>B.Tech CSE • 8.8+ CGPA</span>
            </motion.div>

            <motion.div
              className="about-badge-bottom"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.45 }}
            >
              <span className="about-badge-green-dot" />
              <span>Open to SWE Roles</span>
            </motion.div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: STORY, PILLARS & INFO BENTO */}
        <motion.div
          className="about-right-column"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
        >
          {/* Section Kicker */}
          <motion.div className="about-kicker-row" variants={itemFadeUp}>
            <span className="about-kicker-tag">ABOUT ME</span>
            <span className="about-kicker-bar" />
          </motion.div>

          {/* Heading */}
          <motion.h2 className="about-hero-title" variants={itemFadeUp}>
            Hi, I&apos;m <span className="about-name-cyan">Sairam</span>
            <span className="about-wave-hand" role="img" aria-label="Waving hand">👋</span>
          </motion.h2>

          {/* Role Capsule */}
          <motion.div className="about-role-capsule" variants={itemFadeUp}>
            <svg className="about-role-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
            <span className="about-role-primary">Software Developer</span>
            <span className="about-role-divider">|</span>
            <span className="about-role-secondary">Full-Stack Architect</span>
          </motion.div>

          {/* Lead Bio with Glowing Left Accent */}
          <motion.div className="about-bio-lead-box" variants={itemFadeUp}>
            <p className="about-bio-lead">
              I&apos;m a passionate Software Developer who enjoys building end-to-end web applications that solve real-world problems. I love working across the full stack — from designing intuitive user interfaces to engineering scalable, secure backend systems.
            </p>
          </motion.div>

          {/* Secondary Bio */}
          <motion.p className="about-bio-secondary" variants={itemFadeUp}>
            I&apos;m constantly learning, exploring modern architectures, and sharpening my algorithmic thinking to ship reliable, high-craft software products.
          </motion.p>

          {/* 3 Interactive Pillars */}
          <motion.div className="about-pillars-grid" variants={itemFadeUp}>
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="about-pillar-card"
                onMouseMove={handleSpotlightMove}
              >
                <div className="about-card-spotlight" aria-hidden="true" />
                <div className="about-pillar-icon-box">
                  {pillar.icon}
                </div>
                <div className="about-pillar-text">
                  <div className="about-pillar-top">
                    <span className="about-pillar-title">{pillar.title}</span>
                    <span className="about-pillar-num">{pillar.num}</span>
                  </div>
                  <span className="about-pillar-desc">{pillar.desc}</span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* 3 Bottom Info Bento Cards */}
          <motion.div className="about-info-cards-grid" variants={itemFadeUp}>
            {infoCards.map((card) => (
              <div
                key={card.title}
                className={`about-info-card about-info-${card.accent}`}
                onMouseMove={handleSpotlightMove}
              >
                <div className="about-card-spotlight" aria-hidden="true" />
                <div className="about-info-card-header">
                  <span className="about-info-icon-pill">{card.icon}</span>
                  <span className="about-info-card-title">{card.title}</span>
                </div>
                <div className="about-info-card-body">
                  {card.interests ? (
                    <div className="about-info-interests-text">{card.interests}</div>
                  ) : (
                    <>
                      <div className="about-info-main-val">{card.mainVal}</div>
                      <div className="about-info-sub-val">{card.subVal}</div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
