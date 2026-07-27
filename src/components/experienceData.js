import {
  Binary,
  Boxes,
  Bot,
  Braces,
  Cloud,
  Container,
  Database,
  FileCode2,
  Hexagon,
  Network,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react'

export const experiences = [
  {
    id: 'frontend-eng',
    period: '2021 — 2022',
    role: 'Frontend Engineer',
    company: 'Product Engineering · Remote',
    description:
      'Owned production UI delivery for web products: component architecture, TypeScript adoption, and performance-focused React/Next.js interfaces.',
    highlights: [
      'Shipped reusable React/Next.js UI systems used across product flows',
      'Improved type safety and maintainability with TypeScript',
      'Collaborated with backend teams on API-driven frontend features',
    ],
    accent: 'cyan',
    technologies: [
      { name: 'React', icon: Braces },
      { name: 'Next.js', icon: Workflow },
      { name: 'TypeScript', icon: FileCode2 },
    ],
  },
  {
    id: 'backend-eng',
    period: '2022 — 2023',
    role: 'Backend Engineer',
    company: 'Platform & API Development · Remote',
    description:
      'Built and maintained NestJS/Node.js services, relational data models, and caching layers for scalable application backends.',
    highlights: [
      'Designed NestJS APIs for production product features',
      'Implemented PostgreSQL data models and Redis caching patterns',
      'Improved service reliability through modular backend architecture',
    ],
    accent: 'violet',
    technologies: [
      { name: 'Node.js', icon: Server },
      { name: 'NestJS', icon: Boxes },
      { name: 'PostgreSQL', icon: Database },
      { name: 'Redis', icon: Binary },
    ],
  },
  {
    id: 'ai-eng',
    period: '2023 — 2024',
    role: 'AI Engineer',
    company: 'AI Product Development · Remote',
    description:
      'Integrated LLM capabilities into applications with FastAPI services, RAG pipelines, and multi-agent workflows for real product use cases.',
    highlights: [
      'Built RAG systems for document search and grounded answers',
      'Developed FastAPI services for LLM and retrieval workflows',
      'Designed multi-agent flows for automated support and knowledge tasks',
    ],
    accent: 'cyan',
    technologies: [
      { name: 'Python', icon: Terminal },
      { name: 'FastAPI', icon: Sparkles },
      { name: 'RAG', icon: Network },
      { name: 'Multi-Agent Systems', icon: Bot },
    ],
  },
  {
    id: 'fullstack-ai',
    period: '2024 — Present',
    role: 'Full-Stack AI Engineer',
    company: 'End-to-End Product Delivery · Remote',
    description:
      'Leading full-stack delivery of AI-powered products: frontend, backend APIs, data layer, and cloud deployment for production systems.',
    highlights: [
      'Delivered complete AI product features from UI to infrastructure',
      'Combined NestJS/React systems with Python AI services',
      'Deployed with Docker, AWS and Kubernetes-ready workflows',
    ],
    accent: 'violet',
    technologies: [
      { name: 'React', icon: Braces },
      { name: 'NestJS', icon: Boxes },
      { name: 'FastAPI', icon: Sparkles },
      { name: 'Docker', icon: Container },
      { name: 'AWS', icon: Cloud },
      { name: 'Kubernetes', icon: Hexagon },
    ],
  },
]
