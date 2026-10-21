import type { Profile } from '../types'

export const profile: Profile = {
  name: 'Aditya Tiwari',
  firstName: 'Aditya',
  title: 'Full-Stack Developer | Front-End AI Engineering Intern',
  roles: ['Full-Stack Developer', 'Front-End AI Engineering Intern'],
  headline: 'Building Modern Web Experiences with React, TypeScript & AI.',
  subheadline:
    'I develop responsive web applications, integrate reliable APIs, and build practical software experiences across frontend, backend, and AI-powered workflows.',
  summary:
    'Full-Stack Developer and Front-End AI Engineering Intern who builds modern web applications, responsive interfaces, secure APIs and AI-powered developer tools — with clean interfaces, maintainable code and reliable user experiences.',
  about: [
    "I'm a Full-Stack Developer with a B.Tech in Computer Science from ITM University, Gwalior, currently working as a Front-End AI Engineering Intern at FlyRank AI. Most of my work sits where the interface meets the API: React and TypeScript components that stay responsive, accessible and predictable while real data loads, fails or changes underneath them.",
    'Before FlyRank, I spent six months as a Frontend Developer at Karvision Technologies building dashboards, forms and verification workflows for administrative case management — integrating REST APIs with Axios and implementing JWT authentication, protected routes and role-based access control.',
    'On the backend I work with Node.js, Express.js and FastAPI on MongoDB, MySQL and SQLite, and I ship my projects to Vercel, Netlify and Render, with Docker where it helps. Lately I have been focused on AI-powered tooling — like AI QueryHub, which turns plain-language questions into firewalled SQL and auditable answers.',
  ],
  email: 'adityatiwari2044@gmail.com',
  phone: '+91 9329600271',
  showPhone: true,
  location: null,
  photo: { src: null, alt: 'Portrait of Aditya Tiwari' },
  resume: {
    href: '/resume/aditya-tiwari-resume.pdf',
    fileName: 'Aditya-Tiwari-Resume.pdf',
    updated: 'October 2026',
  },
  github: {
    label: 'GitHub',
    href: 'https://github.com/Aditya-9753',
    handle: 'Aditya-9753',
  },
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/aditya-tiwari-5a1977249',
    handle: 'aditya-tiwari-5a1977249',
  },
  currentRole: {
    title: 'Front-End AI Engineering Intern',
    company: 'FlyRank AI',
    href: 'https://www.linkedin.com/company/105167969/',
  },
}

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
] as const
