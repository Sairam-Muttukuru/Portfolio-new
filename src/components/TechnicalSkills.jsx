import { useState } from 'react'
import { motion } from 'motion/react'
import './TechnicalSkills.css'

export default function TechnicalSkills() {
  const [activeCardId, setActiveCardId] = useState('01')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.08
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 26, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  }

  const skillCategories = [
    {
      id: '01',
      title: 'Programming Languages',
      description: 'Languages I use to build and solve problems.',
      badge: 'Core Logic',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
      skills: [
        { name: 'Java', image: '/Technical-skills-clean/java.png' },
        { name: 'Python', image: '/Technical-skills-clean/python.png' }
      ]
    },
    {
      id: '02',
      title: 'Frontend Technologies',
      description: 'For building responsive and interactive user interfaces.',
      badge: 'UI & Motion',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
      skills: [
        { name: 'React.js', image: '/Technical-skills-clean/reactjs.png' },
        { name: 'HTML5', image: '/Technical-skills-clean/html.png' },
        { name: 'CSS3', image: '/Technical-skills-clean/css.png' },
        { name: 'JavaScript', image: '/Technical-skills-clean/javascript.png' }
      ]
    },
    {
      id: '03',
      title: 'Backend Technologies',
      description: 'For building robust APIs and server-side logic.',
      badge: 'APIs & Auth',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="5" rx="1.5" />
          <rect x="2" y="10" width="20" height="5" rx="1.5" />
          <rect x="2" y="17" width="20" height="5" rx="1.5" />
          <line x1="6" y1="5.5" x2="6.01" y2="5.5" strokeWidth="2.5" />
          <line x1="6" y1="12.5" x2="6.01" y2="12.5" strokeWidth="2.5" />
          <line x1="6" y1="19.5" x2="6.01" y2="19.5" strokeWidth="2.5" />
        </svg>
      ),
      skills: [
        { name: 'Spring Boot', image: '/Technical-skills-clean/springboot.png' },
        { name: 'Node.js', image: '/Technical-skills-clean/nodejs.png' },
        { name: 'Express.js', image: '/Technical-skills-clean/express.png' },
        { name: 'MVC', image: '/Technical-skills-clean/springmvc.png' }
      ]
    },
    {
      id: '04',
      title: 'Databases',
      description: 'For efficient and reliable data storage.',
      badge: 'ACID Data',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      ),
      skills: [
        { name: 'PostgreSQL', image: '/Technical-skills-clean/postgressql.png' },
        { name: 'MySQL', image: '/Technical-skills-clean/mysql.png' }
      ]
    },
    {
      id: '05',
      title: 'Tools & Platforms',
      description: 'Tools I use for development, testing, and deployment.',
      badge: 'Workflow',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      ),
      skills: [
        { name: 'Git', image: '/Technical-skills-clean/git.png' },
        { name: 'GitHub', image: '/Technical-skills-clean/github.png' },
        { name: 'Postman', image: '/Technical-skills-clean/postman.png' },
        { name: 'VS Code', image: '/Technical-skills-clean/vscode.png' },
        { name: 'IntelliJ IDEA', image: '/Technical-skills-clean/intellij.png' }
      ]
    },
    {
      id: '06',
      title: 'Core Computer Science',
      description: 'Fundamentals that strengthen my problem-solving and development skills.',
      badge: 'Foundations',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 12 12 17 22 12" />
          <polyline points="2 17 12 22 22 17" />
        </svg>
      ),
      skills: [
        {
          name: 'DSA',
          icon: (
            <svg className="core-cs-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="5" r="2.5" />
              <circle cx="6" cy="18" r="2.5" />
              <circle cx="18" cy="18" r="2.5" />
              <line x1="10.5" y1="7.2" x2="7.5" y2="15.8" />
              <line x1="13.5" y1="7.2" x2="16.5" y2="15.8" />
              <line x1="8.5" y1="18" x2="15.5" y2="18" />
            </svg>
          )
        },
        {
          name: 'OOP',
          icon: (
            <svg className="core-cs-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          )
        },
        {
          name: 'DBMS',
          icon: (
            <svg className="core-cs-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <ellipse cx="12" cy="5" rx="8" ry="2.8" />
              <path d="M4 5v5.5c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8V5" />
              <path d="M4 10.5v5.5c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8v-5.5" />
            </svg>
          )
        },
        {
          name: 'OS',
          icon: (
            <svg className="core-cs-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="13" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="16" x2="12" y2="21" />
            </svg>
          )
        },
        {
          name: 'CN',
          icon: (
            <svg className="core-cs-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="6" r="3" />
              <circle cx="18" cy="18" r="3" />
              <line x1="8.8" y1="10.6" x2="15.2" y2="7.4" />
              <line x1="8.8" y1="13.4" x2="15.2" y2="16.6" />
            </svg>
          )
        }
      ]
    }
  ]

  const marqueeItems = [
    { name: 'Java', image: '/Technical-skills-clean/java.png' },
    { name: 'Spring Boot', image: '/Technical-skills-clean/springboot.png' },
    { name: 'React.js', image: '/Technical-skills-clean/reactjs.png' },
    { name: 'Node.js', image: '/Technical-skills-clean/nodejs.png' },
    { name: 'Express.js', image: '/Technical-skills-clean/express.png' },
    { name: 'PostgreSQL', image: '/Technical-skills-clean/postgressql.png' },
    { name: 'MySQL', image: '/Technical-skills-clean/mysql.png' },
    { name: 'JavaScript', image: '/Technical-skills-clean/javascript.png' },
    { name: 'Python', image: '/Technical-skills-clean/python.png' },
    { name: 'Git', image: '/Technical-skills-clean/git.png' },
    { name: 'Postman', image: '/Technical-skills-clean/postman.png' },
    { name: 'VS Code', image: '/Technical-skills-clean/vscode.png' }
  ]

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section id="skills" className="tech-skills-section" aria-label="Technical Skills">
      {/* Subtle Blueprint Grid + Luminous Ambient Swooshes */}
      <div className="skills-grid-overlay" aria-hidden="true" />
      <svg className="skills-ambient-swoosh-tl" viewBox="0 0 600 450" fill="none" aria-hidden="true">
        <path
          d="M-40 280C140 240 280 140 380 40C420 0 490 -40 560 -20"
          stroke="url(#ambientTlGrad)"
          strokeWidth="4"
        />
        <path
          d="M-60 360C120 320 260 200 420 80C500 20 540 -10 600 -30"
          stroke="url(#ambientTlGradSoft)"
          strokeWidth="2.5"
        />
        <defs>
          <linearGradient id="ambientTlGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.1" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="ambientTlGradSoft" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.05" />
          </linearGradient>
        </defs>
      </svg>

      <svg className="skills-ambient-swoosh-br" viewBox="0 0 600 450" fill="none" aria-hidden="true">
        <path
          d="M60 460C180 420 360 380 460 260C540 160 580 80 640 40"
          stroke="url(#ambientBrGrad)"
          strokeWidth="4"
        />
        <defs>
          <linearGradient id="ambientBrGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.1" />
            <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.15" />
          </linearGradient>
        </defs>
      </svg>

      <div className="skills-container">
        {/* Section Header */}
        <motion.div
          className="skills-header-wrapper"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="skills-kicker-row">
            <span className="skills-kicker-line-left" />
            <span className="skills-kicker-text">TECH STACK</span>
            <span className="skills-kicker-line-right" />
          </div>

          <h2 className="skills-main-heading">
            Technologies I Work <span className="skills-title-cyan">With</span>
            <span className="skills-sparkle-icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#38bdf8">
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </svg>
            </span>
          </h2>

          <p className="skills-subtitle">
            I use a combination of <span className="skills-highlight-cyan">modern technologies</span> to build scalable, secure, and user-friendly web applications.
          </p>
        </motion.div>

        {/* 6-Card Technical Skills Grid with Magnetic Glow & Cursor Spotlight */}
        <motion.div
          className="skills-cards-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          {skillCategories.map((cat) => {
            const isFeatured = activeCardId === cat.id

            return (
              <motion.div
                key={cat.id}
                className={`skill-category-card ${isFeatured ? 'card-featured' : ''}`}
                variants={cardVariants}
                onMouseMove={handleCardMouseMove}
                onMouseEnter={() => setActiveCardId(cat.id)}
                onClick={() => setActiveCardId(cat.id)}
              >
                <div className="skills-card-spotlight" aria-hidden="true" />
                {isFeatured && (
                  <motion.div
                    layoutId="activeSkillAura"
                    className="skills-shared-active-border"
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    aria-hidden="true"
                  />
                )}

                <div className="card-header-row">
                  <div className="card-header-left">
                    <div className="category-icon-box">
                      {cat.icon}
                    </div>
                    <div className="category-header-text">
                      <div className="category-title-line">
                        <h3 className="category-title">{cat.title}</h3>
                      </div>
                      <p className="category-desc">{cat.description}</p>
                    </div>
                  </div>
                  <div className="category-right-meta">
                    <span className="category-num-badge">{cat.id}</span>
                    <span className="category-role-micro">{cat.badge}</span>
                  </div>
                </div>

                <div className={`skills-tiles-grid grid-count-${cat.skills.length}`}>
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="skill-tile">
                      <div className="skill-tile-icon-wrap">
                        {skill.image ? (
                          <img
                            src={skill.image}
                            alt={skill.name}
                            className="skill-tile-img"
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          skill.icon
                        )}
                      </div>
                      <span className="skill-tile-name">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Continuous Butter-Smooth Cosmic Tech Marquee Strip */}
        <motion.div
          className="skills-marquee-shell"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Continuous technology marquee"
        >
          <div className="skills-marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <div key={`${item.name}-${idx}`} className="skills-marquee-pill">
                <img src={item.image} alt="" className="skills-marquee-icon" loading="lazy" />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
