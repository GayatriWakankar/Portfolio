import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { profile } from '../data'

const links = [
  { label: 'LinkedIn', href: profile.linkedin, Icon: FaLinkedin },
  { label: 'GitHub', href: profile.github, Icon: FaGithub },
]

export default function SocialLinks({ size = 22 }: { size?: number }) {
  return (
    <ul className="flex">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="grid size-11 place-items-center text-white transition hover:-translate-y-0.5 hover:text-teal"
          >
            <Icon aria-hidden size={size} />
          </a>
        </li>
      ))}
    </ul>
  )
}
