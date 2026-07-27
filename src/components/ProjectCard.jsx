import { motion } from 'framer-motion'
import { ExternalLink, GitBranch } from 'lucide-react'
import ProjectMockup from './ProjectMockup'
import TechBadge from './TechBadge'
import { easeOut, staggerContainer } from './motion'

const contentVariants = {
  hidden: { opacity: 0, x: 0, y: 28 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
}

export default function ProjectCard({ project, reverse = false, index = 0 }) {
  const fromLeft = reverse ? 40 : -40

  return (
    <motion.article
      className={`project-card project-card--${project.accent}${reverse ? ' is-reverse' : ''}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: { opacity: 0, y: 40 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.7, ease: easeOut, delay: index * 0.05 },
        },
      }}
      whileHover={{
        y: -4,
        transition: { type: 'spring', stiffness: 280, damping: 22 },
      }}
    >
      <motion.div
        className="project-card__media"
        initial={{ opacity: 0, x: fromLeft, scale: 0.96 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: easeOut }}
      >
        <ProjectMockup variant={project.variant} accent={project.accent} />
      </motion.div>

      <motion.div
        className="project-card__content"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          ...contentVariants,
          hidden: { opacity: 0, x: reverse ? -28 : 28 },
        }}
      >
        <p className="project-card__index">Project 0{index + 1}</p>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__summary">{project.summary}</p>

        <ul className="project-highlights">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <motion.ul
          className="project-card__tech"
          variants={staggerContainer(0.05, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          {project.tech.map((tech) => (
            <TechBadge
              key={tech.name}
              name={tech.name}
              icon={tech.icon}
              compact
            />
          ))}
        </motion.ul>

        <div className="project-card__actions">
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="project-btn project-btn--primary"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ExternalLink size={15} strokeWidth={2.2} aria-hidden="true" />
            Live Demo
          </motion.a>
          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="project-btn project-btn--ghost"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <GitBranch size={15} strokeWidth={2.2} aria-hidden="true" />
            GitHub
          </motion.a>
        </div>
      </motion.div>
    </motion.article>
  )
}
