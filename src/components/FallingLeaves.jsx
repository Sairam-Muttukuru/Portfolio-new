import './FallingLeaves.css'

/**
 * Signature Falling Leaves Animation for Sairam's Nature-Inspired Hero Section.
 * Real botanical leaves gently drifting across the perimeter edges, resembling a peaceful breeze.
 * Strictly positioned around the outer margins so they NEVER obstruct Sairam's face, introduction, buttons, or navigation.
 */
export default function FallingLeaves() {
  return (
    <div className="falling-leaves-container" aria-hidden="true">
      {/* Leaf 1: Drifts slowly from left edge toward center-left */}
      <div className="leaf-item leaf-drift-1">
        <svg viewBox="0 0 32 32" className="leaf-svg" fill="none">
          <defs>
            <linearGradient id="leafGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a3e635" />
              <stop offset="50%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
          </defs>
          <path
            d="M16 2 C24 7 28 17 22 25 C16 31 8 28 6 20 C4 12 10 5 16 2 Z"
            fill="url(#leafGrad1)"
          />
          <path d="M16 4 Q17 16 14 27" stroke="#14532d" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
          <path d="M16 10 Q20 12 22 15" stroke="#14532d" strokeWidth="0.8" opacity="0.5" />
          <path d="M15 15 Q10 17 8 19" stroke="#14532d" strokeWidth="0.8" opacity="0.5" />
        </svg>
      </div>

      {/* Leaf 2: Drifts down from top-left corner */}
      <div className="leaf-item leaf-drift-2">
        <svg viewBox="0 0 32 32" className="leaf-svg" fill="none">
          <defs>
            <linearGradient id="leafGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="45%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#14532d" />
            </linearGradient>
          </defs>
          <path
            d="M4 16 C8 8 18 4 26 8 C30 16 24 26 16 28 C10 26 4 22 4 16 Z"
            fill="url(#leafGrad2)"
          />
          <path d="M6 16 Q16 16 25 9" stroke="#14532d" strokeWidth="1.1" strokeLinecap="round" opacity="0.65" />
          <path d="M12 16 Q13 11 16 9" stroke="#14532d" strokeWidth="0.8" opacity="0.5" />
          <path d="M17 16 Q18 21 21 23" stroke="#14532d" strokeWidth="0.8" opacity="0.5" />
        </svg>
      </div>

      {/* Leaf 3: Small distant background leaf with soft depth of field */}
      <div className="leaf-item leaf-drift-3 leaf-distant">
        <svg viewBox="0 0 24 24" className="leaf-svg" fill="none">
          <path
            d="M12 2 C18 6 21 14 17 20 C13 25 7 23 5 16 C3 10 7 4 12 2 Z"
            fill="#4ade80"
          />
          <path d="M12 4 Q13 12 11 21" stroke="#15803d" strokeWidth="0.9" opacity="0.5" />
        </svg>
      </div>

      {/* Leaf 4: Drifts down near top-right corner / window edge */}
      <div className="leaf-item leaf-drift-4">
        <svg viewBox="0 0 32 32" className="leaf-svg" fill="none">
          <defs>
            <linearGradient id="leafGrad4" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#bbf7d0" />
              <stop offset="50%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#166534" />
            </linearGradient>
          </defs>
          <path
            d="M16 2 C24 7 28 17 22 25 C16 31 8 28 6 20 C4 12 10 5 16 2 Z"
            fill="url(#leafGrad4)"
          />
          <path d="M16 4 Q17 16 14 27" stroke="#14532d" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
          <path d="M16 12 Q21 14 23 17" stroke="#14532d" strokeWidth="0.8" opacity="0.5" />
        </svg>
      </div>

      {/* Leaf 5: Gently enters from mid-left edge */}
      <div className="leaf-item leaf-drift-5">
        <svg viewBox="0 0 28 28" className="leaf-svg" fill="none">
          <defs>
            <linearGradient id="leafGrad5" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a3e635" />
              <stop offset="60%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#14532d" />
            </linearGradient>
          </defs>
          <path
            d="M4 14 C8 6 18 4 24 8 C27 15 22 23 15 25 C9 23 4 19 4 14 Z"
            fill="url(#leafGrad5)"
          />
          <path d="M6 14 Q15 14 23 9" stroke="#14532d" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>

      {/* Leaf 6: Distant floating leaf near upper right canopy */}
      <div className="leaf-item leaf-drift-6 leaf-distant">
        <svg viewBox="0 0 24 24" className="leaf-svg" fill="none">
          <path
            d="M12 2 C18 6 21 14 17 20 C13 25 7 23 5 16 C3 10 7 4 12 2 Z"
            fill="#86efac"
          />
          <path d="M12 4 Q13 12 11 21" stroke="#15803d" strokeWidth="0.9" opacity="0.5" />
        </svg>
      </div>

      {/* Leaf 7: Drifts slowly down the far right perimeter */}
      <div className="leaf-item leaf-drift-7">
        <svg viewBox="0 0 30 30" className="leaf-svg" fill="none">
          <defs>
            <linearGradient id="leafGrad7" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a3e635" />
              <stop offset="50%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
          </defs>
          <path
            d="M15 2 C22 7 26 16 20 23 C15 29 8 26 6 19 C4 11 9 5 15 2 Z"
            fill="url(#leafGrad7)"
          />
          <path d="M15 4 Q16 15 13 25" stroke="#166534" strokeWidth="1.1" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>
    </div>
  )
}

