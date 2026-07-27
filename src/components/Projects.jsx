import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { projects } from './projectsData'
import { easeOut, staggerContainer } from './motion'

const introItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
}

export default function Projects() {
  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <div className="projects__atmosphere" aria-hidden="true">
        <div className="projects__glow projects__glow--cyan" />
        <div className="projects__glow projects__glow--violet" />
      </div>

      <div className="projects__container">
        <motion.div
          className="projects__intro"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
          variants={staggerContainer(0.1, 0)}
        >
          <motion.p className="projects__eyebrow" variants={introItem}>
            Selected work
          </motion.p>
          <motion.h2 id="projects-title" className="projects__title" variants={introItem}>
            Featured Projects
          </motion.h2>
          <motion.p className="projects__subtitle" variants={introItem}>
            A focused selection of AI products and full-stack systems — details live
            in the resume and GitHub repositories.
          </motion.p>
        </motion.div>

        <div className="projects__list">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
