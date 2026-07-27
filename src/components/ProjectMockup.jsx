import { motion } from 'framer-motion'
import { easeOut } from './motion'

const MOCKUPS = {
  docs: {
    url: 'docs.orbit.ai/workspace',
    title: 'Knowledge Base',
    body: (
      <>
        <div className="mock-docs__sidebar">
          <div className="mock-skel mock-skel--title" />
          <div className="mock-file is-active">
            <span />
            Q3 Report.pdf
          </div>
          <div className="mock-file">
            <span />
            Policy.docx
          </div>
          <div className="mock-file">
            <span />
            Specs.md
          </div>
        </div>
        <div className="mock-docs__main">
          <div className="mock-chat">
            <div className="mock-bubble mock-bubble--user">Summarize risk section</div>
            <div className="mock-bubble mock-bubble--ai">
              Key risks: supply latency, API rate limits, and compliance gaps in EU data flows.
            </div>
          </div>
          <div className="mock-search">
            <span className="mock-dot" />
            RAG match · 4 sources · 182ms
          </div>
        </div>
      </>
    ),
  },
  support: {
    url: 'agent.support.app/inbox',
    title: 'Live Agent',
    body: (
      <>
        <div className="mock-support__list">
          <div className="mock-ticket is-active">
            <strong>Billing issue</strong>
            <span>Priority · High</span>
          </div>
          <div className="mock-ticket">
            <strong>Reset password</strong>
            <span>Priority · Med</span>
          </div>
          <div className="mock-ticket">
            <strong>API access</strong>
            <span>Priority · Low</span>
          </div>
        </div>
        <div className="mock-support__thread">
          <div className="mock-bubble mock-bubble--user">Where is my invoice?</div>
          <div className="mock-bubble mock-bubble--ai">
            I found invoice #4821. Sent a secure link and escalated to billing if needed.
          </div>
          <div className="mock-agent-bar">
            <span className="mock-dot" />
            Agent resolving · auto-reply draft ready
          </div>
        </div>
      </>
    ),
  },
  commerce: {
    url: 'admin.shopcloud.io/overview',
    title: 'Commerce Admin',
    body: (
      <>
        <div className="mock-commerce__metrics">
          <div className="mock-metric">
            <span>Revenue</span>
            <strong>$128.4k</strong>
          </div>
          <div className="mock-metric">
            <span>Orders</span>
            <strong>3,482</strong>
          </div>
          <div className="mock-metric">
            <span>Tenants</span>
            <strong>64</strong>
          </div>
        </div>
        <div className="mock-commerce__chart">
          <svg viewBox="0 0 240 80" aria-hidden="true">
            <defs>
              <linearGradient id="commerceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 58 C30 52 40 30 70 34 C100 38 110 18 140 24 C170 30 180 42 210 36 C225 33 235 28 240 26 L240 80 L0 80 Z"
              fill="url(#commerceFill)"
            />
            <path
              d="M0 58 C30 52 40 30 70 34 C100 38 110 18 140 24 C170 30 180 42 210 36 C225 33 235 28 240 26"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </>
    ),
  },
  enterprise: {
    url: 'ops.enterprise.app/roles',
    title: 'Access Control',
    body: (
      <>
        <div className="mock-table">
          <div className="mock-table__head">
            <span>User</span>
            <span>Role</span>
            <span>Status</span>
          </div>
          <div className="mock-table__row">
            <span>Ava Chen</span>
            <span className="mock-pill">Admin</span>
            <span className="mock-status">Active</span>
          </div>
          <div className="mock-table__row">
            <span>Noah Lee</span>
            <span className="mock-pill mock-pill--muted">Editor</span>
            <span className="mock-status">Active</span>
          </div>
          <div className="mock-table__row">
            <span>Mia Park</span>
            <span className="mock-pill mock-pill--muted">Viewer</span>
            <span className="mock-status mock-status--warn">Pending</span>
          </div>
        </div>
        <div className="mock-rbac">
          RBAC policies synced · 12 roles · audit trail on
        </div>
      </>
    ),
  },
}

export default function ProjectMockup({ variant = 'docs', accent = 'cyan' }) {
  const mock = MOCKUPS[variant] ?? MOCKUPS.docs

  return (
    <motion.div
      className={`project-mockup project-mockup--${accent}`}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: easeOut }}
    >
      <motion.div
        className="project-mockup__float"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="project-mockup__browser">
          <div className="project-mockup__chrome">
            <div className="project-mockup__dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="project-mockup__url">{mock.url}</div>
          </div>
          <div className="project-mockup__body" data-variant={variant}>
            <div className="project-mockup__label">{mock.title}</div>
            <div className="project-mockup__canvas">{mock.body}</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
