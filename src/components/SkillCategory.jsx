import { motion } from 'framer-motion'
import TechBadge from './TechBadge'
import { easeOut } from './motion'

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
}

const listVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.12,
    },
  },
}

export default function SkillCategory({
  category,
  description,
  icon: Icon,
  accent = 'cyan',
  technologies,
}) {
  return (
    <motion.article
      className={`skill-card skill-card--${accent}`}
      variants={cardVariants}
      whileHover={{
        y: -8,
        transition: { type: 'spring', stiffness: 320, damping: 22 },
      }}
    >
      <div className="skill-card__glow" aria-hidden="true" />

      <header className="skill-card__header">
        <span className="skill-card__icon" aria-hidden="true">
          <Icon size={20} strokeWidth={2.1} />
        </span>
        <div>
          <h3 className="skill-card__title">{category}</h3>
          <p className="skill-card__desc">{description}</p>
        </div>
      </header>

      <motion.ul
        className="skill-card__tech"
        variants={listVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
      >
        {technologies.map((tech) => (
          <TechBadge key={tech.name} name={tech.name} icon={tech.icon} />
        ))}
      </motion.ul>
    </motion.article>
  )
}
