import { Braces, BrainCircuit, Cpu, Database, LayoutTemplate, Server, Wrench } from 'lucide-react'
import type { SkillGroup } from '../types'

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Typed, readable code across the stack.',
    icon: Braces,
    skills: ['JavaScript', 'TypeScript', 'Python'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Responsive, component-driven interfaces.',
    icon: LayoutTemplate,
    skills: [
      'React.js',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Responsive Web Design',
      'Reusable UI Components',
      'Axios & API Integration',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Secure APIs and access control.',
    icon: Server,
    skills: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'REST APIs',
      'JWT Authentication',
      'Protected Routes',
      'Role-Based Access Control',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Document and relational data stores.',
    icon: Database,
    skills: ['MongoDB', 'MySQL', 'SQLite'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    description: 'Version control, hosting and containers.',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'Visual Studio Code', 'Vercel', 'Netlify', 'Render', 'Docker'],
  },
  {
    id: 'core',
    title: 'Core Computer Science',
    description: 'Foundations behind the frameworks.',
    icon: Cpu,
    skills: [
      'Object-Oriented Programming',
      'Authentication & Authorization',
      'API Integration',
      'Full-Stack Application Development',
      'CI/CD & Application Deployment',
    ],
  },
  {
    id: 'ai',
    title: 'AI Application Development',
    description: 'Interfaces and workflows around LLMs.',
    icon: BrainCircuit,
    skills: [
      'AI-powered application interfaces',
      'NL → SQL workflows (AI QueryHub)',
      'LLM integration (Groq, Gemini)',
      'LangGraph agent tooling',
    ],
  },
]
