import photo from '../assets/IMG-20261231-WA0003.jpg'
import { about, certifications, profile } from '../data'
import Reveal from './Reveal'
import Section from './Section'

const heading = 'mt-7 text-lg font-bold text-teal'

export default function About() {
  return (
    <Section id="about" title="About Me" tone="warm">
      <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
        <Reveal className="md:self-start md:sticky md:top-24">
          <img
            src={photo}
            width={1085}
            height={1450}
            loading="lazy"
            alt={`${profile.name} in a black blazer, smiling`}
            className="mx-auto aspect-[4/5] w-full max-w-md rounded-2xl object-cover object-top shadow-[0_0_44px_-6px_rgba(168,85,247,0.55)]"
          />
        </Reveal>
        <Reveal delay={0.1} className="panel p-5 sm:p-7">
          {about.paragraphs.map((p) => (
            <p key={p} className="mb-4 text-lg leading-relaxed text-peach last-of-type:mb-0">{p}</p>
          ))}
          <h3 className={heading}>Key skills</h3>
          <ul className="mt-3 space-y-2.5">
            {about.keySkills.map((s) => (
              <li key={s} className="leading-relaxed">{s}</li>
            ))}
          </ul>
          <h3 className={heading}>Certifications</h3>
          <ul className="mt-3 space-y-2.5">
            {certifications.map((c) => (
              <li key={c.name}>
                {c.name}, {c.issuer}
              </li>
            ))}
          </ul>
          <h3 className={heading}>Achievement</h3>
          <p className="mt-3 leading-relaxed">
            Organized and led the “Quick Quiz” coding competition, coordinating{' '}
            <strong className="text-white">150+ Computer Science students</strong>, and managed
            registration, result analysis and reporting in Microsoft Excel.
          </p>
        </Reveal>
      </div>
    </Section>
  )
}
