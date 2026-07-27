import { GitBranch, Link2, Mail } from 'lucide-react'
import { siteMeta } from './siteData'

export const contacts = [
  {
    id: 'email',
    title: 'Email',
    value: siteMeta.email,
    href: `mailto:${siteMeta.email}`,
    icon: Mail,
    accent: 'cyan',
  },
  {
    id: 'github',
    title: 'GitHub',
    value: siteMeta.githubLabel,
    href: siteMeta.github,
    icon: GitBranch,
    accent: 'violet',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    value: siteMeta.linkedinLabel,
    href: siteMeta.linkedin,
    icon: Link2,
    accent: 'cyan',
  },
]

export const contactCopy = {
  title: "Let's Build Something Intelligent",
  subtitle:
    'Open to remote Full-Stack AI Engineer roles, technical partnerships, and AI product builds. Share the opportunity and next step.',
  cta: "Let's build your next AI-powered product together.",
  availability: 'Available for Remote Opportunities',
  primaryAction: "Let's Build Together",
}
