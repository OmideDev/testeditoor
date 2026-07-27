import { motion } from 'framer-motion'
import SkillCategory from './SkillCategory'
import { skills, pipelineSteps } from './skillsData'
import { easeOut, staggerContainer } from './motion'

const introItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
}

export default function Skills() {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <div className="skills__atmosphere" aria-hidden="true">
        <div className="skills__glow skills__glow--cyan" />
        <div className="skills__glow skills__glow--violet" />
      </div>

      <div className="skills__container">
        <motion.div
          className="skills__intro"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
          variants={staggerContainer(0.1, 0)}
        >
          <motion.p className="skills__eyebrow" variants={introItem}>
            Role-ready stack
          </motion.p>
          <motion.h2 id="skills-title" className="skills__title" variants={introItem}>
            Technologies I Build With
          </motion.h2>
          <motion.p className="skills__subtitle" variants={introItem}>
            The core stack behind my resume: Frontend, Backend, Database, DevOps
            and AI systems for production products.
          </motion.p>
        </motion.div>

        <motion.div
          className="skills__pipeline"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: easeOut, delay: 0.1 }}
          aria-label="Product development pipeline"
        >
          <div className="skills__pipeline-track" aria-hidden="true">
            <span className="skills__pipeline-flow" />
          </div>
          <ol className="skills__pipeline-steps">
            {pipelineSteps.map((step, index) => (
              <li key={step.id} className="skills__pipeline-step">
                <span className="skills__pipeline-index">{index + 1}</span>
                <span className="skills__pipeline-label">{step.label}</span>
                {index < pipelineSteps.length - 1 && (
                  <span className="skills__pipeline-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </motion.div>

        <motion.div
          className="skills__grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          variants={staggerContainer(0.14, 0.08)}
        >
          {skills.map((skill) => (
            <SkillCategory
              key={skill.id}
              category={skill.category}
              description={skill.description}
              icon={skill.icon}
              accent={skill.accent}
              technologies={skill.technologies}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
