import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { BrainCircuit, Braces, Sparkles } from 'lucide-react'
import { profileMeta } from './aboutData'
import { easeOut } from './motion'

const spring = { stiffness: 120, damping: 22, mass: 0.55 }

export default function ProfileCard() {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, spring)
  const sy = useSpring(my, spring)

  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8])
  const shiftX = useTransform(sx, [-0.5, 0.5], [-10, 10])
  const shiftY = useTransform(sy, [-0.5, 0.5], [-8, 8])

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div
      ref={ref}
      className="profile-card"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="profile-card__orb profile-card__orb--a" aria-hidden="true" />
      <div className="profile-card__orb profile-card__orb--b" aria-hidden="true" />

      <motion.div
        className="profile-card__stage"
        style={{ rotateX, rotateY, x: shiftX, y: shiftY }}
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.75, ease: easeOut }}
      >
        <motion.div
          className="profile-card__float"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="identity-card">
            <div className="identity-card__top">
              <div className="identity-card__avatar" aria-hidden="true">
                <span>O</span>
                <BrainCircuit className="identity-card__avatar-icon" size={14} />
              </div>
              <div>
                <p className="identity-card__name">{profileMeta.name}</p>
                <p className="identity-card__role">{profileMeta.role}</p>
              </div>
            </div>

            <p className="identity-card__tagline">{profileMeta.tagline}</p>

            <div className="identity-card__badges">
              {profileMeta.badges.map((badge) => (
                <span key={badge} className="identity-badge">
                  {badge}
                </span>
              ))}
            </div>

            <div className="identity-card__grid">
              <div className="identity-terminal">
                <div className="identity-terminal__bar">
                  <span />
                  <span />
                  <span />
                  <em>agent.sh</em>
                </div>
                <pre>
                  <code>
                    <span className="tok-prompt">$</span> deploy --ai product
                    {'\n'}
                    <span className="tok-ok">✓</span> frontend ready
                    {'\n'}
                    <span className="tok-ok">✓</span> rag pipeline online
                  </code>
                </pre>
              </div>

              <div className="identity-snippet">
                <div className="identity-snippet__label">
                  <Braces size={12} />
                  stack.ts
                </div>
                <pre>
                  <code>
                    <span className="tok-kw">export</span> const stack = [
                    {'\n'}
                    {'  '}
                    <span className="tok-str">&quot;React&quot;</span>,
                    {'\n'}
                    {'  '}
                    <span className="tok-str">&quot;NestJS&quot;</span>,
                    {'\n'}
                    {'  '}
                    <span className="tok-str">&quot;LLM&quot;</span>
                    {'\n'}]
                  </code>
                </pre>
              </div>
            </div>

            <div className="identity-card__status">
              <Sparkles size={13} />
              Shipping intelligent systems end-to-end
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
