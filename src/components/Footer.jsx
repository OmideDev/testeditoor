import { motion } from 'framer-motion'
import { GitBranch, Link2, Mail } from 'lucide-react'
import { easeOut, staggerContainer } from './motion'
import { navLinks, siteMeta } from './siteData'

const socialLinks = [
  {
    href: siteMeta.github,
    label: 'GitHub',
    icon: GitBranch,
    external: true,
  },
  {
    href: siteMeta.linkedin,
    label: 'LinkedIn',
    icon: Link2,
    external: true,
  },
  {
    href: `mailto:${siteMeta.email}`,
    label: 'Email',
    icon: Mail,
    external: false,
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
}

const linkItem = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: easeOut },
  },
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__border" aria-hidden="true" />
      <div className="site-footer__atmosphere" aria-hidden="true">
        <div className="site-footer__glow site-footer__glow--cyan" />
        <div className="site-footer__glow site-footer__glow--violet" />
        <div className="site-footer__particles">
          {Array.from({ length: 6 }, (_, i) => (
            <span
              key={i}
              className={`footer-particle footer-particle--${(i % 4) + 1}`}
            />
          ))}
        </div>
      </div>

      <motion.div
        className="site-footer__container"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer(0.1, 0)}
      >
        <motion.div className="site-footer__statement" variants={fadeUp}>
          <h2 className="site-footer__headline">
            Building scalable applications and AI-powered products.
          </h2>
          <p className="site-footer__desc">
            Full-Stack AI Engineer specializing in modern web technologies,
            backend systems and artificial intelligence.
          </p>
        </motion.div>

        <motion.div className="site-footer__main" variants={fadeUp}>
          <div className="site-footer__brand">
            <p className="site-footer__name">{siteMeta.name}</p>
            <p className="site-footer__role">{siteMeta.role}</p>
          </div>

          <div className="site-footer__links-wrap">
            <motion.nav
              className="site-footer__nav"
              aria-label="Footer"
              variants={staggerContainer(0.06, 0.05)}
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="site-footer__nav-link"
                  variants={linkItem}
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.nav>

            <motion.div
              className="site-footer__social"
              variants={staggerContainer(0.08, 0.1)}
            >
              {socialLinks.map(({ href, label, icon: Icon, external }) => (
                <motion.a
                  key={label}
                  href={href}
                  className="site-footer__social-link"
                  aria-label={label}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  variants={linkItem}
                  whileHover={{
                    scale: 1.1,
                    rotate: 6,
                    transition: { type: 'spring', stiffness: 380, damping: 16 },
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={16} strokeWidth={2.1} aria-hidden="true" />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </motion.div>

        <motion.div className="site-footer__bottom" variants={fadeUp}>
          <p>© 2026 Omid. All rights reserved.</p>
          <p className="site-footer__built">
            Built with React + AI + Passion for Engineering
          </p>
        </motion.div>
      </motion.div>
    </footer>
  )
}
