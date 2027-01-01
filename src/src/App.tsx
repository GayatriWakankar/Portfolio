import { MotionConfig } from 'motion/react'
import About from './components/About'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div
        aria-hidden
        className="fixed inset-0 -z-10 bg-night bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),transparent)]"
      />
      <a
        href="#main"
        className="fixed left-4 top-3 z-50 -translate-y-20 rounded-md bg-teal px-4 py-2 font-semibold text-night focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="gutter">
        <Hero />
        <Experience />
        <Education />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <WhatsAppButton />
    </MotionConfig>
  )
}
