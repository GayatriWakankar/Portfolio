import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'

export type Point = { month: string; headcount: number; joined: number; left: number }

const H = 250
const M = { top: 26, right: 20, bottom: 30, left: 38 }

/** Four or so round tick values that contain the data. */
function scaleTicks(values: number[]) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const step = [1, 2, 5, 10, 20, 50].find((s) => (max - min) / s <= 3) ?? 100
  const lo = Math.max(0, Math.floor(min / step) * step - step)
  const hi = Math.ceil(max / step) * step + (max % step === 0 ? step : 0)
  return Array.from({ length: Math.round((hi - lo) / step) + 1 }, (_, i) => lo + i * step)
}

export default function HeadcountChart({ points, scope }: { points: Point[]; scope: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(600)
  const [hover, setHover] = useState<number | null>(null)
  const still = useReducedMotion()

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    if (box.current) ro.observe(box.current)
    return () => ro.disconnect()
  }, [])

  const last = points.length - 1
  const ticks = scaleTicks(points.map((p) => p.headcount))
  const lo = ticks[0]
  const hi = ticks[ticks.length - 1]
  const x = (i: number) => M.left + 8 + (i / last) * (width - M.left - M.right - 8)
  const y = (v: number) => H - M.bottom - ((v - lo) / (hi - lo)) * (H - M.top - M.bottom)

  const line = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.headcount).toFixed(1)}`).join('')
  const area = `${line}L${x(last)} ${H - M.bottom}L${x(0)} ${H - M.bottom}Z`
  // Remount on resize so geometry snaps to the new width; only data changes animate.
  const size = `${last}-${Math.round(width)}`
  const transition = { duration: still ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] as const }

  const active = hover === null ? null : Math.min(hover, last)
  const shown = active === null ? null : points[active]
  const every = width < 420 && points.length > 6 ? 2 : 1

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const px = e.clientX - e.currentTarget.getBoundingClientRect().left
    const i = Math.round(((px - x(0)) / (x(last) - x(0))) * last)
    setHover(Math.max(0, Math.min(last, i)))
  }
  const onKey = (e: KeyboardEvent) => {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
    if (!move) return
    e.preventDefault()
    setHover(Math.max(0, Math.min(last, (active ?? last) + move)))
  }

  return (
    <div ref={box} className="relative">
      <svg
        width={width}
        height={H}
        role="img"
        tabIndex={0}
        aria-label={`Line chart of month-end headcount, ${scope}: ${points[0].headcount} in ${points[0].month}, ${points[last].headcount} in ${points[last].month}. Use the left and right arrow keys to read each month.`}
        className="block max-w-full touch-pan-y"
        onPointerMove={onMove}
        onPointerDown={onMove}
        onPointerLeave={() => setHover(null)}
        onFocus={(e) => e.currentTarget.matches(':focus-visible') && setHover(last)}
        onBlur={() => setHover(null)}
        onKeyDown={onKey}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={M.left} x2={width - M.right + 6} y1={y(t)} y2={y(t)} className="stroke-white/15" />
            <text x={M.left - 8} y={y(t) + 4.5} textAnchor="end" className="fill-muted text-[13px]">{t}</text>
          </g>
        ))}
        {points.map((p, i) =>
          i % every ? null : (
            <text key={p.month} x={x(i)} y={H - 8} textAnchor="middle" className="fill-muted text-[13px]">{p.month}</text>
          ),
        )}
        {shown && active !== null && (
          <line x1={x(active)} x2={x(active)} y1={M.top - 8} y2={H - M.bottom} className="stroke-muted" />
        )}
        <motion.path key={`area-${size}`} initial={false} animate={{ d: area }} transition={transition} className="fill-mark/15" />
        <motion.path
          key={`line-${size}`}
          initial={false}
          animate={{ d: line }}
          transition={transition}
          fill="none"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          className="stroke-mark"
        />
        <motion.circle
          key={`dot-${size}`}
          initial={false}
          animate={{ cx: x(active ?? last), cy: y(points[active ?? last].headcount) }}
          transition={hover === null ? transition : { duration: 0 }}
          r="5"
          strokeWidth="2"
          className="fill-mark stroke-panel"
        />
        {!shown && (
          <text x={x(last) + 6} y={y(points[last].headcount) - 13} textAnchor="end" className="fill-white text-[15px] font-bold">
            {points[last].headcount}
          </text>
        )}
      </svg>

      {shown && active !== null && (
        <div
          className="pointer-events-none absolute top-0 z-10 w-36 rounded-md bg-night px-3 py-2 text-sm leading-snug text-white"
          style={{ left: x(active) > width / 2 ? x(active) - 144 - 12 : x(active) + 12 }}
        >
          <p className="text-white/80">{shown.month} 2025</p>
          <p className="text-lg font-bold">{shown.headcount} people</p>
          <p>{shown.joined} joined, {shown.left} left</p>
        </div>
      )}
    </div>
  )
}
