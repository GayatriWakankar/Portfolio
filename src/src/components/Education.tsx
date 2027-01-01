import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { education } from '../data'
import Reveal from './Reveal'
import Section from './Section'

export default function Education() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <Section id="education" title="Education" tone="warm">
      <div className="mx-auto max-w-[54rem] space-y-6">
        {education.map((e, i) => (
          <Reveal key={e.school} delay={i * 0.1}>
            <div className="panel overflow-hidden">
              <h3>
                <button
                  type="button"
                  id={`edu-${i}`}
                  aria-expanded={open === i}
                  aria-controls={`edu-panel-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex min-h-[4.5rem] w-full items-center justify-between gap-4 px-5 py-4 text-left font-mono text-lg text-emerald-300 transition-colors hover:bg-white/5 focus-visible:-outline-offset-4 sm:px-7 sm:text-xl"
                >
                  {e.title}
                  <ChevronDown aria-hidden className={`shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    id={`edu-panel-${i}`}
                    role="region"
                    aria-labelledby={`edu-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <dl className="grid gap-x-8 gap-y-5 px-5 pb-6 pt-1 sm:grid-cols-2 sm:px-7">
                      {[
                        [e.degreeLabel ?? 'Degree', e.degree],
                        [e.schoolLabel ?? 'College', `${e.school}, ${e.place}`],
                        [e.dates.includes('–') ? 'Duration' : 'Passing year', e.dates],
                        [e.scoreLabel, e.score],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <dt className="text-sm font-semibold text-peach">{k}</dt>
                          <dd className="mt-1 text-lg leading-snug text-white">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
