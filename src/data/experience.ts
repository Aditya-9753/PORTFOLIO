import type { Experience } from '../types'

/** Reverse-chronological. Dates are exactly as provided — see README "Content to confirm" for the July 2026 overlap. */
export const experience: Experience[] = [
  {
    company: 'FlyRank AI',
    companyHref: 'https://www.linkedin.com/company/105167969/',
    role: 'Front-End AI Engineering Intern',
    type: 'Internship',
    start: 'July 2026',
    end: 'Present',
    location: 'Remote',
    current: true,
    summary: 'Frontend engineering for AI-powered applications and developer tools.',
    highlights: [
      'Building responsive, reusable user interface components with React.js and TypeScript.',
      "Working on AI QueryHub's frontend workflows — the role-aware workbench, query and investigation workspaces, and evidence-graph views.",
      'Integrating frontend components with backend APIs and handling loading, success, validation and error states.',
      'Improving responsive layouts, usability, accessibility and interface consistency.',
      'Using Git and GitHub for version control and collaborative development.',
    ],
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'REST APIs', 'Git'],
    project: { name: 'AI QueryHub', href: 'https://github.com/Aditya-9753/AI-QueryHub' },
  },
  {
    company: 'Karvision Technologies',
    role: 'Frontend Developer',
    start: 'January 2026',
    end: 'July 2026',
    location: 'Burhar, Madhya Pradesh',
    highlights: [
      'Developed responsive, reusable React.js UI components for dashboards, forms, tables and modals.',
      'Integrated REST APIs using Axios and implemented JWT authentication, protected routes and role-based access control.',
      'Built case management and document review interfaces, plus DL, RC, permit and fitness verification dashboards.',
      'Developed case-status tracking interfaces for administrative workflows.',
      'Collaborated with backend and UI/UX teams to debug API integrations and improve application performance.',
      'Used Git and GitHub for version control, code reviews and collaborative development.',
    ],
    tech: ['React.js', 'JavaScript', 'Axios', 'JWT', 'RBAC', 'Git'],
  },
  {
    company: 'ITM University',
    role: 'Full Stack Development Intern',
    type: 'Internship',
    start: 'June 2025',
    end: 'July 2025',
    location: 'Gwalior, Madhya Pradesh',
    highlights: [
      'Developed full-stack applications using MongoDB, Express.js, React.js and Node.js (MERN).',
      'Designed and optimized MongoDB queries and integrated backend logic with Express.js APIs.',
      'Implemented JWT authentication and secure REST API endpoints.',
      'Deployed frontend applications on Netlify and backend services on Render.',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'Netlify', 'Render'],
  },
]
