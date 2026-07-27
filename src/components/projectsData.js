import {
  Binary,
  Bot,
  Boxes,
  Braces,
  Cloud,
  Container,
  Cpu,
  Database,
  FileCode2,
  Network,
  Server,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { siteMeta } from './siteData'

export const projects = [
  {
    id: 'doc-intel',
    title: 'AI Document Intelligence Platform',
    summary:
      'RAG platform for document upload, semantic search, and grounded LLM answers.',
    highlights: [
      'RAG pipeline with vector search',
      'Source-cited AI answers',
      'React + FastAPI + Docker',
    ],
    tech: [
      { name: 'React', icon: Braces },
      { name: 'TypeScript', icon: FileCode2 },
      { name: 'FastAPI', icon: Sparkles },
      { name: 'LLM', icon: Cpu },
      { name: 'RAG', icon: Network },
      { name: 'Docker', icon: Container },
    ],
    liveUrl: siteMeta.github,
    githubUrl: siteMeta.github,
    accent: 'cyan',
    variant: 'docs',
  },
  {
    id: 'support-agent',
    title: 'AI Customer Support Agent',
    summary:
      'LLM agent that automates support conversations and escalates complex tickets.',
    highlights: [
      'Automated first-response handling',
      'Redis-backed conversation memory',
      'Next.js + NestJS + OpenAI',
    ],
    tech: [
      { name: 'Next.js', icon: Workflow },
      { name: 'NestJS', icon: Boxes },
      { name: 'PostgreSQL', icon: Database },
      { name: 'Redis', icon: Binary },
      { name: 'OpenAI API', icon: Bot },
    ],
    liveUrl: siteMeta.github,
    githubUrl: siteMeta.github,
    accent: 'violet',
    variant: 'support',
  },
  {
    id: 'ecommerce',
    title: 'SaaS E-commerce Platform',
    summary:
      'Multi-tenant commerce platform with auth, payments, and admin management.',
    highlights: [
      'Multi-tenant architecture',
      'Secure auth and payments',
      'React + NestJS + PostgreSQL',
    ],
    tech: [
      { name: 'React', icon: Braces },
      { name: 'Node.js', icon: Server },
      { name: 'NestJS', icon: Boxes },
      { name: 'PostgreSQL', icon: Database },
      { name: 'Docker', icon: Container },
    ],
    liveUrl: siteMeta.github,
    githubUrl: siteMeta.github,
    accent: 'cyan',
    variant: 'commerce',
  },
  {
    id: 'enterprise',
    title: 'Enterprise Management System',
    summary:
      'Production business app with RBAC and cloud-ready service architecture.',
    highlights: [
      'Role-based access control',
      'Modular NestJS APIs',
      'React + PostgreSQL + AWS',
    ],
    tech: [
      { name: 'React', icon: Braces },
      { name: 'NestJS', icon: Boxes },
      { name: 'PostgreSQL', icon: Database },
      { name: 'AWS', icon: Cloud },
      { name: 'Docker', icon: Container },
    ],
    liveUrl: siteMeta.github,
    githubUrl: siteMeta.github,
    accent: 'violet',
    variant: 'enterprise',
  },
]
