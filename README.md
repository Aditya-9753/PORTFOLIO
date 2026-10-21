# Aditya Tiwari — Portfolio

Personal portfolio for **Aditya Tiwari**, Full-Stack Developer and Front-End AI Engineering Intern.
Single-page React app: hero, about, skills, projects (with detail views), experience timeline, education,
certifications, GitHub/LinkedIn, resume download/preview and a contact form.

**Stack:** React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · Motion · Lucide icons · self-hosted variable fonts (Inter, Sora, JetBrains Mono).
There is no backend.

## Quick start

Requires Node.js 20.19+ (built and tested with Node 24).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ at http://localhost:4173
npm run lint       # ESLint
npm run typecheck  # TypeScript only
```

## Where to edit content

All content lives in `src/data/`. Components only render it, so you shouldn't need to touch JSX to update the site.

| File | What it controls |
|---|---|
| `src/data/profile.ts` | Name, title, hero text, about paragraphs, email, phone, socials, resume path, photo, nav items |
| `src/data/experience.ts` | Work timeline (reverse-chronological) |
| `src/data/projects.ts` | Projects: problem/solution, features, stack, contribution, links, screenshots |
| `src/data/skills.ts` | Skill groups and icons |
| `src/data/education.ts` | Degree, institution, dates, CGPA |
| `src/data/certifications.ts` | Certifications (add `credentialUrl` to show a "View credential" link) |
| `src/types.ts` | TypeScript interfaces for all of the above |

### Common changes

- **Hide the phone number:** in `profile.ts`, set `showPhone: false`.
- **Add your photo:** put a portrait (about 800×1000, WebP or JPG) at `public/images/profile.webp`, then set
  `photo: { src: '/images/profile.webp', alt: 'Portrait of Aditya Tiwari' }` in `profile.ts`. Until then the hero shows an "AT" monogram.
- **Replace the resume:** overwrite `public/resume/aditya-tiwari-resume.pdf` and update `resume.updated` in `profile.ts`.
- **Add a project screenshot:** export two WebP files, `public/images/projects/<name>-640.webp` and `<name>-1280.webp`,
  and add an entry to that project's `images` array with `base: '/images/projects/<name>'` and the 1280 file's width and height.
  Projects with no images show a generated monogram cover.
- **Open a project directly:** `https://<your-site>/?project=ai-queryhub` opens that project's details (use any project `slug`).

## Environment variables

Both are optional and **public**: they end up in the browser bundle, so never put secrets in a `VITE_*` variable.
Copy `.env.example` to `.env.local` for local use.

| Variable | Purpose |
|---|---|
| `VITE_SITE_URL` | Absolute site URL for canonical/Open Graph tags, `sitemap.xml` and `robots.txt`. On Vercel it defaults to the project's production domain, so you only need it for a custom domain. |
| `VITE_CONTACT_FORM_ENDPOINT` | Form endpoint that receives contact messages, e.g. `https://formspree.io/f/abcdwxyz`. |

### Contact form behaviour

- **With `VITE_CONTACT_FORM_ENDPOINT` set:** the form POSTs JSON to the endpoint. It shows "delivered" only after the service returns a success response. Otherwise it shows the error along with your email address.
- **Without it (the default):** the button reads **"Open in email app"** and opens the visitor's email client with the message pre-filled. The page says plainly that nothing has been sent yet.

To enable direct delivery with Formspree (free tier):
1. Sign up at <https://formspree.io>, create a form and set its recipient to `adityatiwari2044@gmail.com`.
2. Copy the form endpoint (`https://formspree.io/f/xxxxxxx`).
3. In Vercel, add it as `VITE_CONTACT_FORM_ENDPOINT`, then redeploy.
4. Send a test message and confirm the address with Formspree when it emails you.

## Deploying to Vercel

1. Push this folder to a GitHub repository:
   ```bash
   git init && git add -A && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/Aditya-9753/<repo-name>.git
   git push -u origin main
   ```
2. On <https://vercel.com/new>, import the repository. Vercel picks up the Vite preset; `vercel.json` already sets
   `npm run build` and output directory `dist`.
3. (Optional) Under **Settings → Environment Variables**, add `VITE_CONTACT_FORM_ENDPOINT` and, for a custom domain, `VITE_SITE_URL`.
4. Click **Deploy**. Each push to `main` redeploys.
5. After the first deploy, check that `https://<domain>/sitemap.xml` shows the right domain. If you later add a custom domain,
   set `VITE_SITE_URL` to it and redeploy.

`vercel.json` also sets long-lived caching for hashed assets and a few security headers. Unknown paths are served by `public/404.html`.

## Project structure

```
public/
  404.html, favicon.svg, apple-touch-icon.png, og-image.png
  images/projects/        WebP screenshots (640w + 1280w)
  resume/aditya-tiwari-resume.pdf
src/
  data/                   all site content (see table above)
  components/
    layout/               Footer
    navigation/           Navbar + mobile menu
    sections/             Hero, Portrait, About, Skills, Projects, Experience, Education (+ Certifications), Profiles, Resume, Contact
    projects/             ProjectCard, ProjectModal, ProjectCover
    ui/                   Button, Reveal, SectionHeading, Tag, ResponsiveImage, BrandIcons
  hooks/                  useActiveSection, useDialog (focus trap/scroll lock), useScrolled, useGithubProfile
  lib/                    contact form logic, utilities
  styles/index.css        Tailwind v4 theme tokens + base styles
  App.tsx, main.tsx, types.ts
index.html                meta, Open Graph, JSON-LD
vite.config.ts            build + sitemap/robots generation
```

## Sources and accuracy

- Experience, education, skills and certifications come from the resume (October 2026 version) and the brief.
- Each project's features and stack were checked against its GitHub README and source (`package.json`, `requirements.txt`, routes, models).
- Screenshots come either from the project's repository or from its live deployment. The modal caption says which.
- The GitHub repository count is fetched live from the GitHub API, with loading and error states.

### Content to confirm

- **July 2026 overlap:** Karvision Technologies runs January–July 2026 and FlyRank AI starts July 2026. Both are shown exactly as supplied.
- **Karvision employment type:** not stated in the resume or brief, so it is left blank. Add `type` in `experience.ts` if you want one shown.
- **"LinkApp" vs "LinkZap":** the resume says *LinkApp*, but the repository and live app are named **LinkZap**. The site uses LinkZap so it matches what recruiters see when they open the link.
- **FlyRank AI and AI QueryHub:** the FlyRank role isn't on the current resume PDF yet. The site describes AI QueryHub as "associated with" the internship, per the brief.
