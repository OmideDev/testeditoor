import { motion } from 'framer-motion'
import { ArrowRight, Download, Sparkles } from 'lucide-react'
import HeroVisual from './HeroVisual'
import { fadeIn, fadeLeft, fadeUp, easeOut } from './motion'
import { siteMeta, trustSignals } from './siteData'

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__atmosphere" aria-hidden="true">
        <div className="hero__glow hero__glow--cyan" />
        <div className="hero__glow hero__glow--violet" />
        <div className="hero__grid" />
        <div className="hero__particles">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className={`particle particle--${(i % 6) + 1}`} />
          ))}
        </div>
      </div>

      <div className="hero__container">
        <div className="hero__content">
          <motion.div
            className="hero__badge"
            variants={fadeIn}
            initial="hidden"
            animate="show"
            custom={0.08}
          >
            <span className="hero__badge-dot" aria-hidden="true" />
            Available for Remote Opportunities
          </motion.div>

          <motion.p
            className="hero__kicker"
            variants={fadeLeft}
            initial="hidden"
            animate="show"
            custom={0.14}
          >
            Full-Stack Architecture · AI Applications
          </motion.p>

          <motion.h1
            id="hero-title"
            className="hero__title"
            variants={fadeLeft}
            initial="hidden"
            animate="show"
            custom={0.22}
          >
            Full-Stack AI Engineer building scalable, production-ready products
          </motion.h1>

          <motion.p
            className="hero__lead"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.38}
          >
            I design and ship end-to-end systems with React, Next.js, TypeScript,
            Node.js, NestJS, Python, LLMs and RAG — from product UI to backend
            architecture and AI features companies can deploy.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.1, delayChildren: 0.52 },
              },
            }}
          >
            <motion.a
              href="#projects"
              className="hero-btn hero-btn--primary"
              variants={{
                hidden: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View Projects
              <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </motion.a>

            <motion.a
              href={siteMeta.resumeUrl}
              className="hero-btn hero-btn--secondary"
              download
              variants={{
                hidden: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download size={16} strokeWidth={2.2} aria-hidden="true" />
              Download Resume
            </motion.a>
          </motion.div>

          <motion.ul
            className="hero__trust"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.7}
            aria-label="Focus areas"
          >
            {trustSignals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </motion.ul>

          <motion.p
            className="hero__meta"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.82}
          >
            <Sparkles size={14} strokeWidth={2} aria-hidden="true" />
            React · Next.js · TypeScript · Node.js · NestJS · Python · RAG · Multi-Agent
          </motion.p>
        </div>

        <div className="hero__media" aria-hidden="true">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
