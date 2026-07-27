import { motion } from 'framer-motion'
import { easeOut } from './motion'

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOut },
  },
}

export default function HighlightCard({ title, description, icon: Icon, accent = 'cyan' }) {
  return (
    <motion.article
      className={`highlight-card highlight-card--${accent}`}
      variants={cardVariants}
      whileHover={{
        y: -6,
        transition: { type: 'spring', stiffness: 320, damping: 22 },
      }}
    >
      <div className="highlight-card__glow" aria-hidden="true" />
      <span className="highlight-card__icon" aria-hidden="true">
        <Icon size={18} strokeWidth={2.1} />
      </span>
      <div>
        <h3 className="highlight-card__title">{title}</h3>
        <p className="highlight-card__desc">{description}</p>
      </div>
    </motion.article>
  )
}
