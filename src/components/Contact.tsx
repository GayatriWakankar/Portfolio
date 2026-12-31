import { Download, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data'
import Reveal from './Reveal'
import Section from './Section'
import SocialLinks from './SocialLinks'

const row = 'inline-flex min-h-11 max-w-full items-center gap-3 text-[clamp(0.9375rem,4.2vw,1.125rem)]'

export default function Contact() {
  return (
    <>
      <Reveal className="pb-16 text-center">
        <a
          href={profile.resume}
          download
          className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-blue-700 px-7 font-bold text-white transition hover:scale-105 hover:bg-blue-600"
        >
          <Download aria-hidden size={20} />
          Download CV
        </a>
      </Reveal>
      <Section id="contact" title="Get in Touch" tone="sun">
        <Reveal className="flex flex-col items-center gap-1.5">
          <p className={row}>
            <MapPin aria-hidden size={20} className="shrink-0 text-peach" />
            {profile.location}
          </p>
          <a href={profile.phoneHref} className={`${row} text-blue-300 hover:underline`}>
            <Phone aria-hidden size={20} className="shrink-0" />
            {profile.phone}
          </a>
          <a href={`mailto:${profile.email}`} className={`${row} text-purple-300 hover:underline`}>
            <Mail aria-hidden size={20} className="shrink-0" />
            {profile.email}
          </a>
          <div className="mt-5">
            <SocialLinks size={30} />
          </div>
        </Reveal>
        <footer className="mt-6 pb-8 text-center text-muted">© 2026 {profile.name}. All rights reserved.</footer>
      </Section>
    </>
  )
}
