import type { ReactNode } from 'react'
import Reveal from './Reveal'

const gradients = {
  cool: 'from-teal-300 via-cyan-400 to-blue-500',
  warm: 'from-purple-400 via-pink-500 to-amber-400',
  sun: 'from-amber-300 via-orange-400 to-red-400',
}

type Props = { id: string; title: string; tone: keyof typeof gradients; children: ReactNode }

/** A page section with the centred gradient heading used across the site. */
export default function Section({ id, title, tone, children }: Props) {
  return (
    <section id={id} className="wrap border-t border-white/10 py-16 sm:py-20">
      <Reveal className="mb-10 text-center sm:mb-14">
        <h2 className={`inline-block bg-linear-to-r bg-clip-text pb-2 font-serif text-[2.75rem] leading-tight text-transparent sm:text-6xl ${gradients[tone]}`}>
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  )
}
