import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import TimelineItem from './TimelineItem'
import { experiences } from './experienceData'
import { easeOut, staggerContainer } from './motion'

const introItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
}

export default function Experience() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 55%'],
  })
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  })
  const lineScale = useTransform(lineProgress, [0, 1], [0, 1])

  return (
    <section id="experience" className="experience" aria-labelledby="experience-title">
      <div className="experience__atmosphere" aria-hidden="true">
        <div className="experience__glow experience__glow--cyan" />
        <div className="experience__glow experience__glow--violet" />
      </div>

      <div className="experience__container">
        <motion.div
          className="experience__intro"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
          variants={staggerContainer(0.1, 0)}
        >
          <motion.p className="experience__eyebrow" variants={introItem}>
            Work experience
          </motion.p>
          <motion.h2
            id="experience-title"
            className="experience__title"
            variants={introItem}
          >
            Professional Experience
          </motion.h2>
          <motion.p className="experience__subtitle" variants={introItem}>
            Roles across frontend, backend, AI systems and full-stack product delivery
            for production software.
          </motion.p>
        </motion.div>

        <div className="experience__timeline" ref={timelineRef}>
          <div className="experience__line" aria-hidden="true">
            <div className="experience__line-track" />
            <motion.div
              className="experience__line-progress"
              style={{ scaleY: lineScale }}
            />
          </div>

          <ol className="experience__list">
            {experiences.map((experience, index) => (
              <TimelineItem
                key={experience.id}
                experience={experience}
                index={index}
                side={index % 2 === 0 ? 'left' : 'right'}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
