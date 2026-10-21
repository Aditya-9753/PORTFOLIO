import type { LucideIcon } from 'lucide-react'

export interface SocialLink {
  label: string
  href: string
  handle: string
}

export interface Profile {
  name: string
  firstName: string
  title: string
  roles: string[]
  headline: string
  subheadline: string
  summary: string
  about: string[]
  email: string
  phone: string
  /** Set to false to hide the phone number everywhere on the site. */
  showPhone: boolean
  /** Set to null to keep the location hidden. */
  location: string | null
  /** Set `src` to a file in /public (e.g. "/images/profile.webp") to replace the monogram placeholder. */
  photo: { src: string | null; alt: string }
  resume: { href: string; fileName: string; updated: string }
  github: SocialLink
  linkedin: SocialLink
  currentRole: { title: string; company: string; href: string }
}

export interface SkillGroup {
  id: string
  title: string
  description: string
  icon: LucideIcon
  skills: string[]
}

export interface ProjectImage {
  /** Path without the width suffix, e.g. "/images/projects/linkzap-landing". Files exist as -640.webp and -1280.webp. */
  base: string
  alt: string
  width: number
  height: number
  caption?: string
  /** Live-demo capture vs. image published in the project's repository. */
  source: 'repository' | 'live demo'
}

export interface Project {
  slug: string
  name: string
  category: string
  tagline: string
  summary: string
  problem: string
  solution: string
  features: string[]
  stack: string[]
  contribution: string
  repo: string
  live?: string
  featured: boolean
  /** Gallery; the first image is used on the card. Empty → a generated cover is shown. */
  images: ProjectImage[]
  /** Accent hue for generated covers. */
  accent: 'violet' | 'blue' | 'cyan' | 'indigo'
  associatedWith?: string
  note?: string
}

export interface Experience {
  company: string
  companyHref?: string
  role: string
  /** Employment type (e.g. "Internship"). Omit when not confirmed. */
  type?: string
  start: string
  end: string
  location: string
  current?: boolean
  summary?: string
  highlights: string[]
  tech: string[]
  project?: { name: string; href: string }
}

export interface Education {
  degree: string
  field: string
  institution: string
  start: string
  end: string
  grade: string
}

export interface Certification {
  title: string
  issuer: string
  year: string
  /** Only add once a verifiable credential URL is available. */
  credentialUrl?: string
}
