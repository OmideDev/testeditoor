import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { GitBranch, FileText, Mail, Menu, X } from 'lucide-react'
import { navItem, staggerContainer, easeOut } from './motion'
import { navLinks, siteMeta } from './siteData'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <motion.header
      className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: easeOut }}
    >
      <div className="site-header__inner">
        <a href="#home" className="site-logo" onClick={() => setOpen(false)}>
          <span className="site-logo__name">{siteMeta.name}</span>
          <span className="site-logo__role">{siteMeta.role}</span>
        </a>

        <motion.nav
          className="site-nav"
          aria-label="Primary"
          variants={staggerContainer(0.06, 0.25)}
          initial="hidden"
          animate="show"
        >
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="site-nav__link"
              variants={navItem}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </motion.a>
          ))}
        </motion.nav>

        <motion.div
          className="site-header__actions"
          variants={staggerContainer(0.08, 0.4)}
          initial="hidden"
          animate="show"
        >
          <motion.a
            href={siteMeta.github}
            target="_blank"
            rel="noreferrer"
            className="header-btn header-btn--ghost"
            variants={navItem}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <GitBranch size={15} strokeWidth={2.1} aria-hidden="true" />
            GitHub
          </motion.a>
          <motion.a
            href={siteMeta.resumeUrl}
            download
            className="header-btn header-btn--ghost"
            variants={navItem}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <FileText size={15} strokeWidth={2.1} aria-hidden="true" />
            Resume
          </motion.a>
          <motion.a
            href="#contact"
            className="header-btn header-btn--solid"
            variants={navItem}
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Mail size={15} strokeWidth={2.1} aria-hidden="true" />
            Let&apos;s Build Together
          </motion.a>
        </motion.div>

        <button
          type="button"
          className="site-header__menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <motion.div
        id="mobile-nav"
        className="site-header__mobile"
        initial={false}
        animate={open ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.3, ease: easeOut }}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="site-header__mobile-actions">
          <a href={siteMeta.github} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
            GitHub
          </a>
          <a href={siteMeta.resumeUrl} download tabIndex={open ? 0 : -1}>
            Resume
          </a>
          <a href={siteMeta.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
            LinkedIn
          </a>
          <a href="#contact" tabIndex={open ? 0 : -1}>
            Let&apos;s Build Together
          </a>
        </div>
      </motion.div>
    </motion.header>
  )
}
