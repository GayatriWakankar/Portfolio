import { useState } from 'react'
import attrition from '../assets/hr-attrition.png'
import overview from '../assets/hr-overview.png'
import salary from '../assets/hr-salary.png'
import { dashboardProject } from '../data'
import Reveal from './Reveal'

const pages = [
  { label: 'Overview', src: overview, alt: 'HR overview page with KPI cards and attrition charts' },
  { label: 'Attrition analysis', src: attrition, alt: 'Attrition rate by job role, age group, overtime and job satisfaction' },
  { label: 'Salary and experience', src: salary, alt: 'Attrition by years at company and income by department and job role' },
]

export default function HrDashboard() {
  const [active, setActive] = useState(0)
  const page = pages[active]

  return (
    <Reveal>
      <article className="panel mb-8 grid overflow-hidden lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <figure className="flex flex-col justify-center bg-[#0b2636] p-4 sm:p-6">
          <a href={page.src} target="_blank" rel="noreferrer" title="Open full size">
            <img src={page.src} alt={page.alt} className="aspect-video w-full rounded-lg object-contain" />
          </a>
          <figcaption className="mt-4 flex flex-wrap justify-center gap-2">
            {pages.map((p, i) => (
              <button
                key={p.label}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={`rounded-full border border-teal px-3 py-1 text-sm font-semibold transition-colors ${
                  i === active ? 'bg-teal text-night' : 'text-teal hover:bg-white/10'
                }`}
              >
                {p.label}
              </button>
            ))}
          </figcaption>
        </figure>
        <div className="p-6 sm:p-9">
          <h3 className="text-2xl font-bold leading-tight text-white">{dashboardProject.title}</h3>
          <ul className="mt-5 space-y-3">
            {dashboardProject.points.map((p) => (
              <li key={p} className="leading-relaxed">{p}</li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2">
            {dashboardProject.stack.map((s) => (
              <li key={s} className="tag">{s}</li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  )
}
