import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { techCardEnter } from './motion'

export default function FloatingTechCard({
  label,
  icon: Icon,
  className = '',
  delay = 0,
  floatDuration = 4.2,
  floatRange = 10,
  rotateRange = 4,
  glow = 'cyan',
  enableFloat = true,
}) {
  const prefersReducedMotion = useReducedMotion()
  const shouldFloat = enableFloat && !prefersReducedMotion

  return (
    <motion.div
      className={`tech-card tech-card--${glow} ${className}`}
      variants={techCardEnter}
      initial="hidden"
      animate="show"
      custom={delay}
      whileHover={
        shouldFloat
          ? {
              scale: 1.05,
              y: -3,
              transition: { type: 'spring', stiffness: 360, damping: 20 },
            }
          : undefined
      }
    >
      <motion.div
        className="tech-card__float"
        animate={
          shouldFloat
            ? {
                y: [0, -floatRange, 0],
                rotate: [-rotateRange * 0.25, rotateRange * 0.6, -rotateRange * 0.25],
              }
            : { y: 0, rotate: 0 }
        }
        transition={
          shouldFloat
            ? {
                y: {
                  duration: floatDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: delay + 0.4,
                },
                rotate: {
                  duration: floatDuration * 1.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: delay + 0.55,
                },
              }
            : undefined
        }
      >
        <span className="tech-card__icon" aria-hidden="true">
          <Icon size={14} strokeWidth={2.2} />
        </span>
        <span className="tech-card__label">{label}</span>
      </motion.div>
    </motion.div>
  )
}

export function usePrefersFinePointer() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return enabled
}
