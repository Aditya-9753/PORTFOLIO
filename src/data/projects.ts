import type { Project } from '../types'

const GH = 'https://github.com/Aditya-9753'

/**
 * Every feature below was checked against the project's README and source tree (package.json /
 * requirements.txt, routes, models). Screenshots are either published in the repository or captured
 * from the live deployment. No usage numbers or outcomes are claimed.
 */
export const projects: Project[] = [
  {
    slug: 'ai-queryhub',
    name: 'AI QueryHub',
    category: 'AI-Powered Developer Tool',
    tagline: 'Ask your database in plain language — then ask why, and get an answer you can audit.',
    summary:
      'Natural-language-to-SQL behind a 4-layer SQL firewall, plus Q-TRACE+, a root-cause engine that turns “why did revenue drop?” into a reproducible, evidence-graded investigation.',
    problem:
      'Most text-to-SQL tools generate a query, run it and hope it is right. When the question is “why”, they return a plausible story with no evidence behind it — and nothing stops an unsafe query from reaching the database.',
    solution:
      'Every query — LLM-written or hand-edited — passes a read-only connection, AST rules, role-based column policy and a cost guard. “Why” questions become experiments: hypotheses are generated, tested statistically, challenged, scored and recorded with checksums so each run can be replayed exactly.',
    features: [
      'Ask: one question → validated SQL → a one-line answer with a table or chart, plus a Monaco SQL editor that stays behind the firewall.',
      'Analyze: breakdowns, trends and two-way splits with shape-aware charts, deterministic insights, an execution trace and CSV export.',
      'Investigate: anomaly gate, variance bridge, hypothesis matrix, evidence graph and a grounded narrative.',
      'Challenge and Replay: a 7-check robustness battery, exact replay via SHA-256 checksums, and JSON/PDF export.',
      'Role-based access (admin / analyst / viewer) enforced in the backend, with a role-aware workbench for each.',
      'Local JWT or Supabase / Google sign-in; CI runs type-checks, tests and an evaluation smoke suite on every push.',
    ],
    stack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'Zustand',
      'Recharts',
      'React Flow',
      'Monaco',
      'FastAPI',
      'SQLAlchemy',
      'sqlglot',
      'PostgreSQL / SQLite',
      'Docker',
      'GitHub Actions',
    ],
    contribution:
      'Associated with my Front-End AI Engineering internship at FlyRank AI, and I am the sole contributor to the public repository. My focus there is the React + TypeScript frontend — the workbench, query and investigation workspaces, evidence graph — and its integration with the FastAPI backend.',
    repo: `${GH}/AI-QueryHub`,
    live: 'https://ai-query-hub.vercel.app',
    featured: true,
    accent: 'cyan',
    associatedWith: 'FlyRank AI',
    images: [
      {
        base: '/images/projects/ai-queryhub-workbench',
        alt: 'AI QueryHub workbench dashboard showing query counts, recent investigations and a role-aware access profile',
        width: 1200,
        height: 750,
        caption: 'Workbench with role-aware access profile',
        source: 'repository',
      },
      {
        base: '/images/projects/ai-queryhub-investigation',
        alt: 'Q-TRACE+ investigation view with anomaly gate, variance bridge and hypothesis lifecycle matrix',
        width: 1200,
        height: 1300,
        caption: 'Q-TRACE+ investigation',
        source: 'repository',
      },
      {
        base: '/images/projects/ai-queryhub-evidence-graph',
        alt: 'Evidence graph linking claims, findings, challenges and SQL queries',
        width: 1200,
        height: 833,
        caption: 'Evidence graph: claim → finding → challenge → SQL',
        source: 'repository',
      },
      {
        base: '/images/projects/ai-queryhub-login',
        alt: 'AI QueryHub sign-in screen listing the SQL firewall, Q-TRACE+ investigations and replay features',
        width: 1280,
        height: 800,
        caption: 'Live deployment — sign-in',
        source: 'live demo',
      },
    ],
  },
  {
    slug: 'interview-platform',
    name: 'Interview Platform',
    category: 'Real-Time Technical Interview Platform',
    tagline: 'Video, chat and a VS Code-style editor in one interview room.',
    summary:
      'A full-stack platform for technical interviews: 1-on-1 video rooms with chat and screen sharing, a Monaco code editor with sandboxed execution, and automatic pass/fail feedback against test cases.',
    problem:
      'Remote technical interviews usually juggle separate tools for video, chat and a shared editor — and someone still has to run the candidate’s code by hand to see if it works.',
    solution:
      'One session room that combines Stream video and chat with an in-browser code editor. Code runs in an isolated environment and is checked against each problem’s test cases, so both sides see the result immediately.',
    features: [
      'Clerk authentication and a dashboard with live and recent sessions.',
      '1-on-1 video rooms via Stream: mic and camera toggles, screen sharing and recording; rooms lock at two participants.',
      'Real-time session chat built on Stream Chat.',
      'Monaco (VS Code) editor with JavaScript, Python and Java support and sandboxed execution via the Piston API.',
      'Automatic success/failure feedback against test cases, with confetti on success and notifications on failure.',
      'Practice problems page for solo coding, plus Inngest background jobs and TanStack Query caching.',
    ],
    stack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'DaisyUI',
      'TanStack Query',
      'Monaco Editor',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Clerk',
      'Stream',
      'Inngest',
    ],
    contribution:
      'Built end-to-end: the React frontend, the Express REST API and MongoDB models for users and sessions, and the Clerk, Stream, Inngest and Piston integrations.',
    repo: `${GH}/Interview-Platform-`,
    featured: true,
    accent: 'violet',
    images: [
      {
        base: '/images/projects/interview-session-room',
        alt: 'Interview session room with the Two Sum problem, code editor, video tile, call controls and session chat',
        width: 1280,
        height: 570,
        caption: 'Session room: problem, editor, video and chat',
        source: 'repository',
      },
      {
        base: '/images/projects/interview-dashboard',
        alt: 'Dashboard showing active session count and a list of live interview sessions',
        width: 1280,
        height: 536,
        caption: 'Dashboard with live sessions',
        source: 'repository',
      },
      {
        base: '/images/projects/interview-problems',
        alt: 'Practice problems list including Two Sum, Reverse String, Valid Palindrome and Maximum Subarray',
        width: 1280,
        height: 765,
        caption: 'Practice problems',
        source: 'repository',
      },
    ],
  },
  {
    slug: 'linkzap',
    name: 'LinkZap',
    category: 'URL Shortener & QR Code Generator',
    tagline: 'Short links, QR codes and click analytics behind JWT-secured APIs.',
    summary:
      'A MERN URL shortener that turns long links into short ones, generates a downloadable QR code for each, and tracks link analytics from a personal dashboard.',
    problem:
      'Long URLs are hard to share in print, chat or slides, and plain shorteners give you no idea whether anyone actually used the link.',
    solution:
      'Each short link gets a QR code and its own analytics, managed from a dashboard behind authenticated, rate-limited and validated APIs — packaged with Docker Compose for consistent local setup.',
    features: [
      'Short URL generation with collision-safe IDs and safe redirect handling.',
      'Automatic QR code generation and download for every link.',
      'Link analytics and a dashboard to view, copy and manage links.',
      'JWT authentication tied to server-side sessions, bcrypt password hashing and Google sign-in.',
      'Protected API routes with Zod validation, rate limiting and Helmet security headers.',
      'Docker Compose setup for the client, server and database.',
    ],
    stack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Radix UI',
      'React Hook Form',
      'Zod',
      'Axios',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Docker',
    ],
    contribution:
      'Designed and built the full stack — React client, Express API, Mongoose models for users, sessions, URLs and analytics — and containerized it with Docker.',
    repo: `${GH}/Linnkzap`,
    live: 'https://linnkzap-yd76.vercel.app/',
    featured: true,
    accent: 'blue',
    images: [
      {
        base: '/images/projects/linkzap-landing',
        alt: 'LinkZap landing page with the heading “Shorten URLs with Superpowers” and Get Started button',
        width: 1280,
        height: 800,
        caption: 'Live deployment — landing page',
        source: 'live demo',
      },
    ],
  },
  {
    slug: 'ai-resume-analyzer',
    name: 'AI Resume Analyzer',
    category: 'AI / NLP Application',
    tagline: 'ATS simulation, skill extraction and semantic matching for resumes.',
    summary:
      'Upload a PDF or DOCX resume, pick a job profile and career level, and get a multi-dimensional score with skill gaps, ATS compatibility and AI-generated improvement suggestions.',
    problem:
      'Job seekers rarely know how an applicant-tracking system reads their resume, or which missing skills are holding them back for a given role.',
    solution:
      'An NLP pipeline parses the resume, extracts skills with spaCy, compares it to the role with TF-IDF and Sentence Transformers, simulates ATS keyword filtering and combines the results into a weighted score.',
    features: [
      'PDF and DOCX parsing with section detection.',
      'Skill extraction with spaCy and custom patterns; TF-IDF keyword-gap analysis.',
      'Semantic similarity with Sentence Transformers and an ATS compatibility check.',
      'Seven career-level job profiles, bulk resume ranking and PDF reports.',
      'Gemini-powered feedback and section rewriting.',
      'JWT auth with user and admin roles, plus an admin analytics dashboard; Docker Compose setup.',
    ],
    stack: [
      'FastAPI',
      'Python',
      'MongoDB',
      'spaCy',
      'Sentence Transformers',
      'scikit-learn',
      'Gemini API',
      'React',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'JWT',
      'Docker',
    ],
    contribution: 'Full-stack implementation: FastAPI services and NLP pipeline, MongoDB models, and the React dashboard.',
    repo: `${GH}/BTech-AI-Resume-Analyzer-AdityaTiwari`,
    featured: false,
    accent: 'violet',
    images: [],
  },
  {
    slug: 'ai-first-crm',
    name: 'AI-First HCP CRM',
    category: 'AI Agent Application',
    tagline: 'A LangGraph agent that logs field interactions from plain language.',
    summary:
      'A CRM module for pharma field representatives that combines a structured form with an AI chat assistant able to extract details, log interactions and suggest follow-ups.',
    problem:
      'Field reps log doctor visits by filling long forms after the fact, and past context rarely informs the next conversation.',
    solution:
      'A LangGraph StateGraph agent routes chat input to tools that extract structured data, update records, fetch an HCP’s history and generate context-aware follow-up suggestions with a Groq-hosted LLM.',
    features: [
      'Dual logging: structured form or natural-language chat that auto-fills the form.',
      'Entity and sentiment extraction from free-text notes.',
      'LangGraph tools for logging, editing, history lookup, follow-up suggestions and summary reports.',
      'Dashboard with interaction totals and sentiment breakdown.',
    ],
    stack: ['React 18', 'Redux Toolkit', 'Tailwind CSS', 'Axios', 'FastAPI', 'SQLAlchemy', 'LangGraph', 'Groq', 'SQLite / PostgreSQL'],
    contribution: 'Built the FastAPI backend, LangGraph agent and tools, and the React + Redux frontend.',
    repo: `${GH}/AI-First-CRM-HCP-Module`,
    featured: false,
    accent: 'indigo',
    images: [],
  },
  {
    slug: 'realtime-chat',
    name: 'ChatApp',
    category: 'Real-Time Messaging',
    tagline: 'One-to-one chat with presence, typing indicators and read receipts.',
    summary:
      'A real-time private messaging app built on Socket.io and MongoDB, with online presence, live typing indicators and sent / delivered / read status ticks.',
    problem: 'Real-time chat needs instant delivery and reliable state — who is online, who is typing, what has been read — across reconnects.',
    solution:
      'Socket.io events drive presence, typing and delivery receipts while MongoDB stores conversation history, with automatic reconnection on the client.',
    features: [
      'Passwordless username login and one-to-one private chats.',
      'Live online/offline presence and animated typing indicators.',
      'Sent → delivered → read status ticks.',
      'Persistent chat history, date separators and real-time contact search.',
      'Responsive layout with a mobile drawer.',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'Socket.io', 'MongoDB'],
    contribution: 'Built the Socket.io event model, Express API, MongoDB schemas and the React interface.',
    repo: `${GH}/Real-Time-chat-App`,
    live: 'https://real-time-chat-app-sable-kappa.vercel.app',
    featured: false,
    accent: 'cyan',
    images: [
      {
        base: '/images/projects/chatapp-login',
        alt: 'ChatApp welcome screen asking for a username to start chatting',
        width: 1280,
        height: 800,
        caption: 'Live deployment — sign-in',
        source: 'live demo',
      },
    ],
  },
  {
    slug: 'smart-inventory-erp',
    name: 'Smart Inventory ERP',
    category: 'Full-Stack Inventory Platform',
    tagline: 'Warehouse stock tracking with real-time updates and RBAC.',
    summary:
      'An inventory management platform with warehouse-level stock movements, low-stock alerts, analytics and report exports, built on an async FastAPI backend with Redis and WebSockets.',
    problem: 'Basic inventory tools lack real-time stock visibility across warehouses and proper role-based access.',
    solution:
      'Atomic stock operations, WebSocket notifications and scheduled jobs on an async FastAPI + MongoDB backend, with Redis-backed JWT revocation and RBAC on both API and routes.',
    features: [
      'Stock inward, outward and warehouse transfers with auto-generated SKU, barcode and QR codes.',
      'Real-time low-stock alerts and dashboard updates over WebSockets.',
      'JWT with refresh tokens, a Redis token blacklist and role-based access control.',
      'Trend analytics plus PDF, Excel and CSV report exports.',
      'Docker Compose with an Nginx reverse proxy; pytest test suite.',
    ],
    stack: ['FastAPI', 'Python', 'MongoDB', 'Redis', 'WebSockets', 'React 19', 'Redux Toolkit', 'Tailwind CSS', 'Docker', 'Nginx'],
    contribution: 'Built the async FastAPI modules, WebSocket notifications, reporting and the React frontend.',
    repo: `${GH}/Smart-Inventry-ERP`,
    live: 'https://smart-inventry-erp.vercel.app',
    featured: false,
    accent: 'blue',
    images: [
      {
        base: '/images/projects/inventory-login',
        alt: 'Smart Inventory ERP sign-in form',
        width: 1280,
        height: 800,
        caption: 'Live deployment — sign-in',
        source: 'live demo',
      },
    ],
    note: 'The live deployment opens on a sign-in screen; there is no public demo account.',
  },
  {
    slug: 'streakflow',
    name: 'StreakFlow',
    category: 'Full-Stack Habit Tracker',
    tagline: 'Timezone-aware habit streaks computed on the server.',
    summary:
      'A MERN habit tracker that maps every check-in to the user’s local calendar day, so streaks never break or double-count across time zones.',
    problem: 'Storing check-ins as plain UTC timestamps causes false streak breaks or duplicate completions for users outside UTC.',
    solution:
      'The server stores both the UTC instant and the local calendar day, enforces one check-in per habit per day with database constraints, and calculates streaks deterministically — the client never infers dates.',
    features: [
      'Timezone-aware local-day model and pure streak calculation.',
      'Concurrency-safe check-ins enforced by database constraints.',
      'JWT authentication with bcrypt and request validation.',
      'Swagger API docs; Jest + Supertest and Vitest + React Testing Library suites.',
      'GitHub Actions CI and Docker Compose setup.',
    ],
    stack: ['React 19', 'Vite', 'Tailwind CSS', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'Luxon', 'JWT', 'Jest', 'Vitest', 'Docker'],
    contribution: 'Designed the local-day data model and streak algorithm, and built the API, tests and React client.',
    repo: `${GH}/Habit-Tracker`,
    featured: false,
    accent: 'indigo',
    images: [],
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const otherProjects = projects.filter((p) => !p.featured)
