import { motion } from 'framer-motion'
import TechBadge from './TechBadge'
import { easeOut, staggerContainer } from './motion'

export default function TimelineItem({
  experience,
  index,
  side = 'left',
}) {
  const isLeft = side === 'left'
  const slideX = isLeft ? -36 : 36

  return (
    <li className={`timeline-item timeline-item--${side} timeline-item--${experience.accent}`}>
      <motion.span
        className="timeline-item__point"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.4 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.45, delay: index * 0.12, ease: easeOut }}
      >
        <span className="timeline-item__pulse" />
      </motion.span>

      <motion.article
        className="timeline-card"
        initial={{ opacity: 0, x: slideX, y: 18 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65, delay: 0.08 + index * 0.1, ease: easeOut }}
        whileHover={{
          y: -6,
          transition: { type: 'spring', stiffness: 320, damping: 22 },
        }}
      >
        <div className="timeline-card__glow" aria-hidden="true" />

        <div className="timeline-card__meta">
          <p className="timeline-card__period">{experience.period}</p>
          <p className="timeline-card__company">{experience.company}</p>
        </div>

        <h3 className="timeline-card__title">{experience.role}</h3>
        <p className="timeline-card__desc">{experience.description}</p>

        {experience.highlights?.length ? (
          <ul className="timeline-card__highlights">
            {experience.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}

        <motion.ul
          className="timeline-card__tech"
          variants={staggerContainer(0.05, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          {experience.technologies.map((tech) => (
            <TechBadge
              key={tech.name}
              name={tech.name}
              icon={tech.icon}
              compact
            />
          ))}
        </motion.ul>
      </motion.article>
    </li>
  )
}
