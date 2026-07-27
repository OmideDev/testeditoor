import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { easeOut } from './motion'

const formVariants = {
  hidden: { opacity: 0, x: 36 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
}

const INITIAL = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL)
  const [status, setStatus] = useState('idle')

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    setStatus('sent')
    setForm(INITIAL)
    window.setTimeout(() => setStatus('idle'), 3200)
  }

  return (
    <motion.form
      className="contact-form"
      onSubmit={onSubmit}
      variants={formVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      noValidate
    >
      <div className="contact-form__glow" aria-hidden="true" />

      <div className="contact-form__grid">
        <label className="contact-field">
          <span>Name</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={onChange}
            placeholder="Your name"
            required
            autoComplete="name"
          />
        </label>

        <label className="contact-field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            placeholder="you@company.com"
            required
            autoComplete="email"
          />
        </label>
      </div>

      <label className="contact-field">
        <span>Subject</span>
        <input
          type="text"
          name="subject"
          value={form.subject}
          onChange={onChange}
          placeholder="Project or opportunity"
          required
        />
      </label>

      <label className="contact-field">
        <span>Message</span>
        <textarea
          name="message"
          value={form.message}
          onChange={onChange}
          placeholder="Tell me about the product, timeline, and goals..."
          rows={5}
          required
        />
      </label>

      <motion.button
        type="submit"
        className="contact-submit"
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
      >
        <Send size={16} strokeWidth={2.2} />
        Send Message
      </motion.button>

      {status === 'sent' && (
        <p className="contact-form__status" role="status">
          Message prepared — connect a backend to deliver it.
        </p>
      )}
    </motion.form>
  )
}
