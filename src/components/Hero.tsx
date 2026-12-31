import { motion } from 'motion/react'
import photo from '../assets/IMG-20261231-WA0003.jpg'
import { profile } from '../data'

const ease = [0.22, 1, 0.36, 1] as const
const slide = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease } },
}

export default function Hero() {
  return (
    <section className="wrap grid items-center gap-x-12 gap-y-10 overflow-x-clip py-12 md:min-h-[min(calc(100svh-4rem),50rem)] md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.18 } } }}
        className="max-md:text-center"
      >
        <motion.h1
          variants={slide}
          className="text-[clamp(1.9rem,9.2vw,3.25rem)] font-bold uppercase leading-[1.05] tracking-tight text-[#e4e4e7] lg:text-6xl xl:text-7xl"
        >
          {profile.name}
        </motion.h1>
        <motion.p
          variants={slide}
          className="mt-4 bg-linear-to-r from-teal-300 via-blue-400 to-indigo-400 bg-clip-text pb-1 text-3xl text-transparent sm:text-4xl md:w-fit"
        >
          Data Analyst
        </motion.p>
        <motion.div variants={slide} aria-hidden className="mt-3 h-1 w-24 bg-linear-to-r from-teal-300 to-blue-500 max-md:mx-auto" />
        <motion.p variants={slide} className="mt-7 max-w-[34rem] text-lg leading-relaxed max-md:mx-auto">
          I work with SQL, Python, Power BI and Azure Data Factory. During my internship on an HR
          analytics project in Azure, I helped take data from raw files to finished reports: gathering
          requirements with stakeholders, building pipelines, writing SQL transformations, testing the
          results and creating the Power BI reports.
        </motion.p>
      </motion.div>

      <motion.div
        className="relative mx-auto aspect-square w-full max-w-[19rem] max-md:order-first sm:max-w-[22rem] lg:max-w-[25rem]"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease }}
      >
        <svg viewBox="0 0 400 400" aria-hidden className="absolute inset-0 size-full animate-ring">
          <circle cx="200" cy="200" r="196" fill="none" stroke="#3b82f6" strokeWidth="5" strokeDasharray="13 7.525" />
        </svg>
        <svg viewBox="0 0 400 400" aria-hidden className="absolute inset-0 size-full animate-ring-back">
          <circle cx="200" cy="200" r="179" fill="none" stroke="#2dd4bf" strokeWidth="5" strokeDasharray="11 7.746" />
        </svg>
        <div className="absolute inset-[11.5%] overflow-hidden rounded-full border-4 border-blue-600">
          <img
            src={photo}
            width={1085}
            height={1450}
            alt={`Portrait of ${profile.name}`}
            fetchPriority="high"
            className="size-full origin-[49%_22%] scale-[1.22] object-cover object-top"
          />
        </div>
      </motion.div>
    </section>
  )
}
