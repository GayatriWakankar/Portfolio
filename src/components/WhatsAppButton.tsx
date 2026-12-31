import { FaWhatsapp } from 'react-icons/fa6'
import { profile } from '../data'

export default function WhatsAppButton() {
  return (
    <a
      href={profile.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 z-30 grid size-14 place-items-center rounded-full bg-[#22c55e] text-white transition-transform hover:scale-110"
    >
      <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#22c55e]/40 [animation-duration:2.5s] motion-reduce:hidden" />
      <FaWhatsapp aria-hidden size={30} />
    </a>
  )
}
