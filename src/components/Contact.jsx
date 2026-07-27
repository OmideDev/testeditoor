import { motion } from 'framer-motion'
import ContactCard from './ContactCard'
import ContactForm from './ContactForm'
import { contactCopy, contacts } from './contactData'
import { siteMeta } from './siteData'
import { easeOut, staggerContainer } from './motion'

const introItem = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOut },
  },
}

const leftItem = {
  hidden: { opacity: 0, x: -32 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
}

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__atmosphere" aria-hidden="true">
        <div className="contact__glow contact__glow--cyan" />
        <div className="contact__glow contact__glow--violet" />
        <div className="contact__particles">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={`contact-particle contact-particle--${(i % 4) + 1}`} />
          ))}
        </div>
      </div>

      <div className="contact__container">
        <motion.div
          className="contact__intro"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
          variants={staggerContainer(0.1, 0)}
        >
          <motion.p className="contact__eyebrow" variants={introItem}>
            Contact
          </motion.p>
          <motion.h2 id="contact-title" className="contact__title" variants={introItem}>
            {contactCopy.title}
          </motion.h2>
          <motion.p className="contact__subtitle" variants={introItem}>
            {contactCopy.subtitle}
          </motion.p>
        </motion.div>

        <div className="contact__grid">
          <motion.div
            className="contact__left"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            variants={staggerContainer(0.1, 0.05)}
          >
            <motion.h3 className="contact__cta" variants={leftItem}>
              {contactCopy.cta}
            </motion.h3>

            <motion.a
              href={`mailto:${siteMeta.email}`}
              className="contact__primary-cta"
              variants={leftItem}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {contactCopy.primaryAction}
            </motion.a>

            <motion.div className="contact__availability" variants={leftItem}>
              <span className="contact__availability-dot" aria-hidden="true" />
              {contactCopy.availability}
            </motion.div>

            <motion.div
              className="contact__methods"
              variants={staggerContainer(0.1, 0.08)}
            >
              {contacts.map((item) => (
                <ContactCard
                  key={item.id}
                  title={item.title}
                  value={item.value}
                  href={item.href}
                  icon={item.icon}
                  accent={item.accent}
                />
              ))}
            </motion.div>
          </motion.div>

          <div className="contact__right">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
