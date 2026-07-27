import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  Boxes,
  BrainCircuit,
  Braces,
  Container,
  Database,
  FileCode2,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react'
import FloatingTechCard, { usePrefersFinePointer } from './FloatingTechCard'
import { scaleIn } from './motion'

const spring = { stiffness: 110, damping: 22, mass: 0.55 }

const TECH = [
  { label: 'React', icon: Braces, className: 'tech-card--pos-1', delay: 0.45, floatDuration: 4.2, floatRange: 8, rotateRange: 3, glow: 'cyan' },
  { label: 'Next.js', icon: Workflow, className: 'tech-card--pos-2', delay: 0.55, floatDuration: 4.8, floatRange: 9, rotateRange: 3, glow: 'violet' },
  { label: 'TypeScript', icon: FileCode2, className: 'tech-card--pos-3', delay: 0.65, floatDuration: 4.5, floatRange: 7, rotateRange: 3, glow: 'cyan' },
  { label: 'Node.js', icon: Server, className: 'tech-card--pos-4', delay: 0.75, floatDuration: 4.0, floatRange: 8, rotateRange: 3, glow: 'violet' },
  { label: 'NestJS', icon: Boxes, className: 'tech-card--pos-5', delay: 0.85, floatDuration: 5.0, floatRange: 7, rotateRange: 3, glow: 'cyan' },
  { label: 'Python', icon: Terminal, className: 'tech-card--pos-6', delay: 0.95, floatDuration: 4.4, floatRange: 9, rotateRange: 3, glow: 'violet' },
  { label: 'FastAPI', icon: Sparkles, className: 'tech-card--pos-7', delay: 1.05, floatDuration: 4.7, floatRange: 7, rotateRange: 3, glow: 'cyan' },
  { label: 'RAG', icon: BrainCircuit, className: 'tech-card--pos-8', delay: 1.15, floatDuration: 4.1, floatRange: 8, rotateRange: 3, glow: 'violet' },
  { label: 'PostgreSQL', icon: Database, className: 'tech-card--pos-9', delay: 1.25, floatDuration: 4.9, floatRange: 6, rotateRange: 2, glow: 'cyan' },
  { label: 'Docker', icon: Container, className: 'tech-card--pos-10', delay: 1.35, floatDuration: 4.3, floatRange: 8, rotateRange: 3, glow: 'violet' },
]

const MOBILE_STRIP = ['React', 'NestJS', 'Python', 'RAG', 'Docker']

function useIsCompactHero() {
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 900px)')
    const update = () => setCompact(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return compact
}

export default function HeroVisual() {
  const ref = useRef(null)
  const isCompact = useIsCompactHero()
  const canParallax = usePrefersFinePointer() && !isCompact
  const prefersReducedMotion = useReducedMotion()

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, spring)
  const sy = useSpring(my, spring)

  const rotateX = useTransform(sy, [-0.5, 0.5], canParallax ? [6, -6] : [0, 0])
  const rotateY = useTransform(sx, [-0.5, 0.5], canParallax ? [-8, 8] : [0, 0])
  const shiftX = useTransform(sx, [-0.5, 0.5], canParallax ? [-10, 10] : [0, 0])
  const shiftY = useTransform(sy, [-0.5, 0.5], canParallax ? [-6, 6] : [0, 0])
  const nearX = useTransform(sx, [-0.5, 0.5], canParallax ? [-14, 14] : [0, 0])
  const nearY = useTransform(sy, [-0.5, 0.5], canParallax ? [-10, 10] : [0, 0])
  const farX = useTransform(sx, [-0.5, 0.5], canParallax ? [-5, 5] : [0, 0])
  const farY = useTransform(sy, [-0.5, 0.5], canParallax ? [-3, 3] : [0, 0])

  const onMove = (e) => {
    if (!canParallax) return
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
      className={`hero-visual${isCompact ? ' is-compact' : ''}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="hero-visual__orb hero-visual__orb--a" aria-hidden="true" />
      <div className="hero-visual__orb hero-visual__orb--b" aria-hidden="true" />

      <motion.div
        className="hero-visual__stage"
        style={{ rotateX, rotateY, x: shiftX, y: shiftY }}
        variants={scaleIn}
        initial="hidden"
        animate="show"
      >
        <div className="ai-panel">
          <div className="ai-panel__top">
            <div className="ai-panel__dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="ai-panel__tabs">
              <span className="is-active">agent.ts</span>
              <span>rag.pipeline</span>
              <span>api</span>
            </div>
          </div>

          <div className="ai-panel__body">
            <motion.div className="ai-code" style={{ x: farX, y: farY }}>
              <pre>
                <code>
                  <span className="tok-kw">const</span>{' '}
                  <span className="tok-fn">agent</span> ={' '}
                  <span className="tok-kw">await</span>{' '}
                  <span className="tok-fn">createAgent</span>({`{`}
                  {'\n'}
                  {'  '}model: <span className="tok-str">&quot;gpt-4.1&quot;</span>,
                  {'\n'}
                  {'  '}tools: [<span className="tok-str">&quot;search&quot;</span>,{' '}
                  <span className="tok-str">&quot;code&quot;</span>],
                  {'\n'}
                  {'  '}memory: <span className="tok-str">&quot;vector&quot;</span>,
                  {'\n'}
                  {`}`})
                </code>
              </pre>
            </motion.div>

            <div className="ai-panel__grid">
              <motion.div className="ai-card ai-card--metric" style={{ x: nearX, y: nearY }}>
                <p className="ai-card__label">Latency</p>
                <p className="ai-card__value">142<span>ms</span></p>
                <div className="ai-card__bar">
                  <span style={{ width: '72%' }} />
                </div>
              </motion.div>

              <motion.div className="ai-card ai-card--nodes" style={{ x: farX, y: nearY }}>
                <svg viewBox="0 0 140 78" className="ai-net" aria-hidden="true">
                  <defs>
                    <linearGradient id="netStroke" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.9" />
                    </linearGradient>
                  </defs>
                  <line x1="20" y1="20" x2="70" y2="39" stroke="url(#netStroke)" strokeWidth="1.2" opacity="0.55" />
                  <line x1="20" y1="58" x2="70" y2="39" stroke="url(#netStroke)" strokeWidth="1.2" opacity="0.55" />
                  <line x1="70" y1="39" x2="120" y2="20" stroke="url(#netStroke)" strokeWidth="1.2" opacity="0.55" />
                  <line x1="70" y1="39" x2="120" y2="58" stroke="url(#netStroke)" strokeWidth="1.2" opacity="0.55" />
                  <circle cx="20" cy="20" r="4.5" fill="#22d3ee" />
                  <circle cx="20" cy="58" r="4.5" fill="#67e8f9" />
                  <circle cx="70" cy="39" r="6" fill="#a78bfa" />
                  <circle cx="120" cy="20" r="4.5" fill="#c4b5fd" />
                  <circle cx="120" cy="58" r="4.5" fill="#22d3ee" />
                </svg>
                <p className="ai-card__caption">Neural routing</p>
              </motion.div>
            </div>

            <motion.div className="ai-status" style={{ x: nearX, y: farY }}>
              <span className="ai-status__pulse" />
              Streaming response · RAG context matched
            </motion.div>
          </div>
        </div>
      </motion.div>

      {!isCompact &&
        TECH.map((tech) => (
          <FloatingTechCard
            key={tech.label}
            {...tech}
            enableFloat={!prefersReducedMotion}
          />
        ))}

      {isCompact && (
        <ul className="hero-visual__strip" aria-label="Core technologies">
          {MOBILE_STRIP.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
