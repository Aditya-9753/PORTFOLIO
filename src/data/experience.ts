import type { Experience } from '../types'

/** Reverse-chronological. Dates are exactly as provided — see README "Content to confirm" for the July 2026 overlap. */
export const experience: Experience[] = [
  {
    company: 'FlyRank AI',
    companyHref: 'https://www.linkedin.com/company/105167969/',
    role: 'Front-End AI Engineering Intern',
    type: 'Internship',
    start: 'July 2026',
    end: 'October 2026',
    location: 'Remote',
    current: true,
    summary: 'Frontend engineering for AI-powered applications and developer tools.',
    highlights: [
      'Developing AI-powered query interfaces using modern frontend technologies to simplify natural language interactions with data and APIs.',
      'Building reusable React UI components, interactive dashboards, input forms, query panels, and dynamic result sections.',
      'Integrating frontend interfaces with backend APIs to process user queries and display structured responses.',
      'Implementing responsive layouts using modern CSS practices, ensuring clean UI, accessibility, and cross-device compatibility.',
      'Exploring AI-assisted query generation and natural language processing to improve user experience and reduce manual query-writing effort.',
      'Leveraging AI tools such as ChatGPT and Claude for code generation, debugging, prompt improvement, and development productivity.',
      'Testing frontend functionality, validating API responses, debugging integration issues, and ensuring consistent application behavior.',
      'Using Git and GitHub for version control, collaborative development, and maintaining clean project workflows.',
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
