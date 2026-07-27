import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { easeOut } from './motion'

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
}

export default function ContactCard({
  title,
  value,
  href,
  icon: Icon,
  accent = 'cyan',
}) {
  return (
    <motion.a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer' : undefined}
      className={`contact-card contact-card--${accent}`}
      variants={cardVariants}
      whileHover={{
        y: -5,
        transition: { type: 'spring', stiffness: 340, damping: 20 },
      }}
    >
      <motion.span
        className="contact-card__icon"
        aria-hidden="true"
        whileHover={{
          rotate: [0, -10, 10, 0],
          transition: { duration: 0.45 },
        }}
      >
        <Icon size={17} strokeWidth={2.1} />
      </motion.span>

      <span className="contact-card__meta">
        <span className="contact-card__label">{title}</span>
        <span className="contact-card__value">{value}</span>
      </span>

      <ArrowUpRight className="contact-card__arrow" size={16} strokeWidth={2.1} />
    </motion.a>
  )
}
