import { motion } from 'motion/react'
import { project } from '../data'
import HrDashboard from './HrDashboard'
import Report from './Report'
import Reveal from './Reveal'
import Section from './Section'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
// Weekday-by-week absence levels, 0 (none) to 3 (peak). Illustrative only.
const levels = [
  [1, 0, 1, 2, 3, 1, 0],
  [0, 0, 1, 2, 2, 1, 0],
  [0, 1, 0, 1, 2, 0, 1],
  [0, 0, 1, 1, 3, 1, 0],
  [1, 1, 2, 3, 3, 2, 1],
]
const tone = ['bg-[#0f3f52]', 'bg-[#0d7a80]', 'bg-[#5fd0c5]', 'bg-[#fdba74]']

export default function Projects() {
  return (
    <Section id="projects" title="Projects" tone="cool">
      <HrDashboard />
      <Reveal>
        <article className="panel grid overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <figure className="flex flex-col justify-center bg-[#0b2636] p-6 sm:p-9">
            <div className="mx-auto grid w-full max-w-md grid-cols-[2.5rem_repeat(7,minmax(0,1fr))] gap-1.5" aria-hidden>
              {levels.flatMap((row, d) => [
                <span key={days[d]} className="self-center text-sm">{days[d]}</span>,
                ...row.map((v, w) => (
                  <motion.span
                    key={`${d}-${w}`}
                    className={`aspect-square rounded ${tone[v]}`}
                    initial={{ opacity: 0, scale: 0.4 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + (w + d) * 0.05 }}
                  />
                )),
              ])}
            </div>
            <figcaption className="mx-auto mt-4 w-full max-w-md text-sm leading-relaxed">
              Absences by weekday and week, peaks in orange. Illustrative pattern, not project data.
            </figcaption>
          </figure>
          <div className="p-6 sm:p-9">
            <h3 className="text-2xl font-bold leading-tight text-white">{project.title}</h3>
            <p className="mt-2 font-mono text-teal">{project.year}</p>
            <ul className="mt-5 space-y-3">
              {project.points.map((p) => (
                <li key={p} className="leading-relaxed">{p}</li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li key={s} className="tag">{s}</li>
              ))}
            </ul>
          </div>
        </article>
      </Reveal>
      <Report />
    </Section>
  )
}
