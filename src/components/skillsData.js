import {
  Binary,
  Boxes,
  Bot,
  BrainCircuit,
  Braces,
  Cloud,
  Container,
  Database,
  FileCode2,
  Hexagon,
  Monitor,
  Network,
  Rocket,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react'

export const skills = [
  {
    id: 'frontend',
    category: 'Frontend',
    description:
      'Modern product interfaces with component architecture and type-safe UI systems.',
    accent: 'cyan',
    icon: Monitor,
    technologies: [
      { name: 'React', icon: Braces },
      { name: 'Next.js', icon: Workflow },
      { name: 'TypeScript', icon: FileCode2 },
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    description:
      'Scalable APIs and service architecture for production applications.',
    accent: 'violet',
    icon: Server,
    technologies: [
      { name: 'Node.js', icon: Server },
      { name: 'NestJS', icon: Boxes },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    description:
      'Reliable data layers for transactional systems and high-speed caching.',
    accent: 'cyan',
    icon: Database,
    technologies: [
      { name: 'PostgreSQL', icon: Database },
      { name: 'Redis', icon: Binary },
    ],
  },
  {
    id: 'devops',
    category: 'DevOps',
    description:
      'Containerized delivery and cloud infrastructure for stable releases.',
    accent: 'violet',
    icon: Rocket,
    technologies: [
      { name: 'Docker', icon: Container },
      { name: 'AWS', icon: Cloud },
      { name: 'Kubernetes', icon: Hexagon },
    ],
  },
  {
    id: 'ai',
    category: 'AI',
    description:
      'Production AI features with RAG pipelines and multi-agent systems.',
    accent: 'cyan',
    icon: BrainCircuit,
    technologies: [
      { name: 'Python', icon: Terminal },
      { name: 'FastAPI', icon: Sparkles },
      { name: 'RAG', icon: Network },
      { name: 'Multi-Agent Systems', icon: Bot },
    ],
  },
]

export const pipelineSteps = [
  { label: 'Frontend', id: 'frontend' },
  { label: 'Backend', id: 'backend' },
  { label: 'Database', id: 'database' },
  { label: 'AI', id: 'ai' },
  { label: 'DevOps', id: 'devops' },
]
