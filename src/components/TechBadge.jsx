import { motion } from 'framer-motion'
import { easeOut } from './motion'

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease: easeOut },
  },
}

export default function TechBadge({ name, icon: Icon, compact = false }) {
  return (
    <motion.li className={`tech-badge${compact ? ' tech-badge--compact' : ''}`} variants={badgeVariants} whileHover="hover">
      <motion.span
        className="tech-badge__inner"
        variants={{
          hover: {
            scale: 1.05,
            transition: { type: 'spring', stiffness: 380, damping: 18 },
          },
        }}
      >
        {Icon ? (
          <motion.span
            className="tech-badge__icon"
            aria-hidden="true"
            variants={{
              hover: {
                rotate: [0, -8, 8, 0],
                transition: { duration: 0.45 },
              },
            }}
          >
            <Icon size={compact ? 12 : 14} strokeWidth={2.15} />
          </motion.span>
        ) : null}
        <span className="tech-badge__name">{name}</span>
      </motion.span>
    </motion.li>
  )
}
