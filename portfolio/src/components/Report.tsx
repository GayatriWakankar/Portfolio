import { ChevronDown, RotateCcw } from 'lucide-react'
import { animate, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { departments, measures, months } from '../data'
import HeadcountChart, { type Point } from './HeadcountChart'
import Reveal from './Reveal'

const periods = [
  { label: 'All 2025', from: 0, to: 12 },
  { label: 'Jan–Jun', from: 0, to: 6 },
  { label: 'Jul–Dec', from: 6, to: 12 },
]
type Period = (typeof periods)[number]
type Department = (typeof departments)[number]
type MeasureId = keyof typeof measures

const ALL = 'All departments'
const sum = (n: number[]) => n.reduce((a, b) => a + b, 0)

function headcountAfter(d: Department, monthCount: number) {
  return d.opening + sum(d.joined.slice(0, monthCount)) - sum(d.left.slice(0, monthCount))
}

function summarise(scope: Department[], { from, to }: Period) {
  const points: Point[] = months.slice(from, to).map((month, i) => ({
    month,
    headcount: sum(scope.map((d) => headcountAfter(d, from + i + 1))),
    joined: sum(scope.map((d) => d.joined[from + i])),
    left: sum(scope.map((d) => d.left[from + i])),
  }))
  const leavers = sum(points.map((p) => p.left))
  return {
    points,
    start: sum(scope.map((d) => headcountAfter(d, from))),
    headcount: points[points.length - 1].headcount,
    joiners: sum(points.map((p) => p.joined)),
    leavers,
    attrition: (leavers / (sum(points.map((p) => p.headcount)) / points.length)) * 100,
  }
}

function describe(name: string, start: number, end: number) {
  if (end === start) return `${name} ended the period where it started, at ${end} people.`
  return `${name} ${end > start ? 'grew' : 'shrank'} from ${start} to ${end} people.`
}

/** Counts from the previous value to the new one whenever a filter changes. */
function Count({ value, digits = 0, suffix = '' }: { value: number; digits?: number; suffix?: string }) {
  const el = useRef<HTMLSpanElement>(null)
  const shown = useRef(value)
  const still = useReducedMotion()

  useEffect(() => {
    const controls = animate(shown.current, value, {
      duration: still ? 0 : 0.5,
      onUpdate: (v) => {
        shown.current = v
        if (el.current) el.current.textContent = v.toFixed(digits) + suffix
      },
    })
    return () => controls.stop()
  }, [value, digits, suffix, still])

  return <span ref={el} />
}

export default function Report() {
  const [period, setPeriod] = useState(periods[0])
  const [dept, setDept] = useState(ALL)
  const [measure, setMeasure] = useState<MeasureId>('headcount')

  const scope = dept === ALL ? departments : departments.filter((d) => d.name === dept)
  const data = summarise(scope, period)
  const byDept = departments.map((d) => ({ name: d.name, value: headcountAfter(d, period.to) }))
  const widest = Math.max(...byDept.map((d) => d.value))
  const filtered = dept !== ALL || period !== periods[0]

  const tiles: { id: MeasureId; label: string; value: number; digits?: number; suffix?: string }[] = [
    { id: 'headcount', label: 'Headcount', value: data.headcount },
    { id: 'joiners', label: 'Joiners', value: data.joiners },
    { id: 'leavers', label: 'Leavers', value: data.leavers },
    { id: 'attrition', label: 'Attrition rate', value: data.attrition, digits: 1, suffix: '%' },
  ]

  return (
    <div id="report" className="mt-20">
      <div>
        <Reveal>
          <h3 className="text-2xl font-bold text-white sm:text-3xl">Try a sample HR report</h3>
          <p className="mt-3 max-w-[62ch] text-lg leading-relaxed">
            A small working example in the style of a Power BI report. Change the period or click a
            department and every number follows. The data is made up for this page.
          </p>
        </Reveal>

        <Reveal className="mt-7">
          <div className="flex flex-wrap items-center gap-3">
            <div role="group" aria-label="Period" className="grid grid-cols-3 gap-1 rounded-lg border-2 border-edge bg-[#17143a] p-1 max-sm:w-full">
              {periods.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  aria-pressed={p === period}
                  onClick={() => setPeriod(p)}
                  className={`relative min-h-11 whitespace-nowrap rounded-md px-3 font-bold transition-colors sm:px-4 ${
                    p === period ? 'text-white' : 'hover:bg-white/10'
                  }`}
                >
                  {p === period && (
                    <motion.span
                      layoutId="period-pill"
                      className="absolute inset-0 rounded-md bg-linear-to-r from-[#0f766e] to-[#1d4ed8]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{p.label}</span>
                </button>
              ))}
            </div>
            <div className="relative max-sm:w-full">
            <select
              id="report-department"
              aria-label="Department"
              value={dept}
              onChange={(e) => setDept(e.target.value)}
              className="min-h-[3.25rem] cursor-pointer appearance-none rounded-lg border-2 border-edge bg-[#17143a] text-white pl-4 pr-11 font-bold max-sm:w-full"
            >
              {[ALL, ...departments.map((d) => d.name)].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
            <ChevronDown aria-hidden size={20} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
            {filtered && (
              <button
                type="button"
                onClick={() => {
                  setPeriod(periods[0])
                  setDept(ALL)
                }}
                className="inline-flex min-h-11 items-center gap-2 px-2 font-bold hover:underline"
              >
                <RotateCcw aria-hidden size={18} />
                Reset
              </button>
            )}
          </div>

          <div className="panel mt-4 p-5 sm:p-8">
            <p aria-live="polite" className="text-xl font-bold leading-snug text-white sm:text-2xl">
              {describe(dept === ALL ? 'The company' : dept, data.start, data.headcount)}
            </p>

            <div className="mt-8 grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <div className="min-w-0">
                <h4 className="mb-3 font-bold text-white">Headcount at month end</h4>
                <HeadcountChart points={data.points} scope={dept} />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-white">Headcount by department, {months[period.to - 1]} 2025</h4>
                <ul className="mt-3">
                  {byDept.map((d) => {
                    const dim = dept !== ALL && dept !== d.name
                    return (
                      <li key={d.name}>
                        <button
                          type="button"
                          aria-pressed={dept === d.name}
                          onClick={() => setDept(dept === d.name ? ALL : d.name)}
                          className="block w-full rounded-md py-1.5 text-left transition-colors hover:bg-white/10"
                        >
                          <span className={dept === d.name ? 'font-bold text-white' : ''}>{d.name}</span>
                          <span className="mt-0.5 flex items-center gap-2">
                            <motion.span
                              aria-hidden
                              className={`h-3.5 rounded-r transition-colors ${dim ? 'bg-[#4d4584]' : 'bg-mark'}`}
                              initial={false}
                              animate={{ width: `${(d.value / widest) * 86}%` }}
                              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            />
                            <span className="font-bold leading-none text-white">{d.value}</span>
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>

            <div className="mt-10 grid gap-x-12 gap-y-6 border-t border-white/15 pt-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <div className="min-w-0">
                <h4 className="font-bold text-white">Pick a number to see the DAX behind it</h4>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                  {tiles.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={measure === t.id}
                      aria-label={`${t.label}: ${t.value.toFixed(t.digits ?? 0)}${t.suffix ?? ''}`}
                      onClick={() => setMeasure(t.id)}
                      className={`rounded-md p-3.5 text-left transition-colors ${
                        measure === t.id ? 'bg-[#0f766e] text-white' : 'bg-white/8 text-white hover:bg-white/15'
                      }`}
                    >
                      <span className="block text-[0.9375rem]">{t.label}</span>
                      <span className="mt-1 block text-[2rem] font-extrabold leading-none tracking-[-0.03em]">
                        <Count value={t.value} digits={t.digits} suffix={t.suffix} />
                      </span>
                    </button>
                  ))}
                </div>
                <details className="mt-5">
                  <summary className="w-fit cursor-pointer py-2 font-bold hover:underline">Show the data as a table</summary>
                  <table className="mt-2 w-full max-w-lg text-[0.9375rem]">
                    <caption className="sr-only">Monthly headcount, joiners and leavers, {dept}</caption>
                    <thead>
                      <tr className="border-b-2 border-white/60 text-white">
                        <th scope="col" className="py-2 text-left">Month</th>
                        <th scope="col" className="py-2 text-right">Headcount</th>
                        <th scope="col" className="py-2 text-right">Joined</th>
                        <th scope="col" className="py-2 text-right">Left</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.points.map((p) => (
                        <tr key={p.month} className="border-b border-white/15 text-right">
                          <th scope="row" className="py-2 text-left font-normal">{p.month}</th>
                          <td>{p.headcount}</td>
                          <td>{p.joined}</td>
                          <td>{p.left}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </details>
              </div>
              <pre
                tabIndex={0}
                aria-label="DAX measure"
                className="min-w-0 self-start overflow-x-auto rounded-md bg-night p-4 text-sm leading-relaxed text-white lg:min-h-[15.5rem]"
              >
                <motion.code key={measure} className="block w-max" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                  {measures[measure]}
                </motion.code>
              </pre>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
