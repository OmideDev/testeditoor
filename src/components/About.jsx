import { motion } from 'framer-motion'
import ProfileCard from './ProfileCard'
import HighlightCard from './HighlightCard'
import { aboutCopy, aboutHighlights, aboutTrust } from './aboutData'
import { easeOut, staggerContainer } from './motion'

const introItem = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOut },
  },
}

const textItem = {
  hidden: { opacity: 0, x: 28 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
}

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about__atmosphere" aria-hidden="true">
        <div className="about__glow about__glow--cyan" />
        <div className="about__glow about__glow--violet" />
      </div>

      <div className="about__container">
        <motion.div
          className="about__intro"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          variants={staggerContainer(0.1, 0)}
        >
          <motion.p className="about__eyebrow" variants={introItem}>
            Profile
          </motion.p>
          <motion.h2 id="about-title" className="about__title" variants={introItem}>
            {aboutCopy.title}
          </motion.h2>
          <motion.p className="about__subtitle" variants={introItem}>
            {aboutCopy.subtitle}
          </motion.p>
        </motion.div>

        <div className="about__grid">
          <div className="about__visual">
            <ProfileCard />
          </div>

          <motion.div
            className="about__content"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            variants={staggerContainer(0.12, 0.08)}
          >
            {aboutCopy.paragraphs.map((paragraph) => (
              <motion.p key={paragraph} className="about__text" variants={textItem}>
                {paragraph}
              </motion.p>
            ))}

            <motion.ul className="about__trust" variants={textItem} aria-label="Engineering focus">
              {aboutTrust.map((item) => (
                <li key={item.label}>
                  <item.icon size={14} strokeWidth={2.1} aria-hidden="true" />
                  {item.label}
                </li>
              ))}
            </motion.ul>

            <motion.div
              className="about__highlights"
              variants={staggerContainer(0.12, 0.05)}
            >
              {aboutHighlights.map((item) => (
                <HighlightCard
                  key={item.id}
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                  accent={item.accent}
                />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
