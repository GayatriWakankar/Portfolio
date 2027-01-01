import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { nav } from '../data'
import SocialLinks from './SocialLinks'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 48rem)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className="gutter sticky top-0 z-40 border-b border-white/10 bg-[#14131f]">
      <div className="wrap flex h-16 items-center justify-between">
        <nav aria-label="Main" className="-ml-3 hidden md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="px-3 py-2.5 font-medium transition-colors hover:text-teal">
              {n.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="-ml-2.5 grid size-11 place-items-center text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        <div className="-mr-2.5">
          <SocialLinks />
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="gutter absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b-2 border-edge bg-[#1c1a45] pb-4 pt-2 md:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block border-b border-white/15 py-3.5 text-lg font-semibold text-white last:border-0"
              >
                {n.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r from-teal-300 to-blue-500"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  )
}
