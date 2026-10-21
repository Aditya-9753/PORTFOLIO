import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { BackToTop, CursorGlow, ScrollProgress } from './components/layout/Ambient'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/navigation/Navbar'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Certifications, Education } from './components/sections/Education'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Profiles } from './components/sections/Profiles'
import { Projects } from './components/sections/Projects'
import { Resume } from './components/sections/Resume'
import { Skills } from './components/sections/Skills'

export default function App() {
  return (
    // `strict` keeps the full `motion` component out of the bundle; reducedMotion="user" disables
    // transform animations for visitors who prefer reduced motion.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <CursorGlow />
        <ScrollProgress />
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Certifications />
          <Profiles />
          <Resume />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </MotionConfig>
    </LazyMotion>
  )
}
