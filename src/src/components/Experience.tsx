import { motion } from 'motion/react'
import { internship } from '../data'
import Section from './Section'

const ease = [0.22, 1, 0.36, 1] as const

export default function Experience() {
  return (
    <Section id="experience" title="Experience" tone="cool">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <motion.div
          className="self-start lg:sticky lg:top-24"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease }}
        >
          <p className="font-mono text-teal">{internship.dates}</p>
          <h3 className="mt-3 text-2xl font-bold text-peach">{internship.role}</h3>
          <p className="mt-1 text-lg text-white">
            {internship.company}, {internship.place}
          </p>
          <p className="mt-4 leading-relaxed">{internship.project}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {internship.stack.map((s) => (
              <li key={s} className="tag">{s}</li>
            ))}
          </ul>
        </motion.div>

        <ol className="min-w-0 space-y-6 overflow-x-clip">
          {internship.phases.map((phase) => (
            <motion.li
              key={phase.title}
              className="panel p-5 sm:p-7"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, ease }}
            >
              <h4 className="text-xl font-bold text-peach">{phase.title}</h4>
              <ul className="mt-4 space-y-3.5">
                {phase.points.map((p) => (
                  <li key={p} className="relative pl-5 leading-relaxed before:absolute before:left-0 before:top-[0.6em] before:size-2 before:rounded-full before:bg-teal">
                    {p}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
