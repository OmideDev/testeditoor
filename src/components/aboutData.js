import { Boxes, BrainCircuit, Layers, Rocket } from 'lucide-react'

export const aboutHighlights = [
  {
    id: 'fullstack',
    title: 'Full-Stack Architecture',
    description:
      'Building complete applications from frontend interfaces to backend systems and APIs.',
    icon: Boxes,
    accent: 'cyan',
  },
  {
    id: 'ai',
    title: 'AI-Powered Systems',
    description:
      'Shipping intelligent features with LLMs, RAG architectures and production AI APIs.',
    icon: BrainCircuit,
    accent: 'violet',
  },
  {
    id: 'product',
    title: 'Production Engineering',
    description:
      'Turning product requirements into reliable, deployable software.',
    icon: Rocket,
    accent: 'cyan',
  },
]

export const aboutCopy = {
  title: 'About Me',
  subtitle: 'Engineering scalable applications and intelligent systems.',
  paragraphs: [
    'I am a Full-Stack AI Engineer who designs and ships scalable web applications and AI-powered products end to end.',
    'My stack covers React, Next.js, TypeScript, Node.js, NestJS, PostgreSQL, Redis, Docker, AWS, Kubernetes, Python, FastAPI, RAG and Multi-Agent Systems.',
  ],
}

export const profileMeta = {
  name: 'OMID',
  role: 'Full-Stack AI Engineer',
  tagline: 'Building production-ready AI-powered products',
  badges: ['React', 'NestJS', 'RAG', 'Kubernetes'],
}

export const aboutTrust = [
  { label: 'Production-ready applications', icon: Rocket },
  { label: 'Full-stack architecture', icon: Layers },
  { label: 'AI-powered systems', icon: BrainCircuit },
]
