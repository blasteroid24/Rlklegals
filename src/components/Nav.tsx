import { useEffect, useState } from 'react'
import { AnimatePresence, m, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { FIRM, NAV } from '../data'
import { lockScroll, scrollToTarget } from '../lib/scroll'
import { EASE } from '../lib/ease'

export function Nav() {
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setSolid(y > 40)
    setHidden(y > prev && y > 400)
  })

  useEffect(() => {
    lockScroll(open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <m.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-brass-deep via-brass-light to-brass" />

      <m.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: hidden && !open ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50 pt-4 sm:pt-5"
      >
        <nav
          className={`container-x flex items-center justify-between transition-[padding] duration-500 ${solid ? 'py-0' : 'py-2'}`}
          aria-label="Primary"
        >
          <a href="#top" className="group relative z-10 flex items-baseline gap-2" onClick={() => setOpen(false)}>
            <span className="font-display text-[28px] leading-none text-ivory italic">RLK</span>
            <span className="text-[10px] font-medium tracking-[0.32em] text-ivory-dim uppercase transition-colors group-hover:text-brass">
              Legals {FIRM.suffix}
            </span>
          </a>

          <div
            className={`hidden items-center gap-1 rounded-full border px-2 py-1.5 transition-all duration-500 lg:flex ${
              solid ? 'border-line bg-ink/70 shadow-2xl shadow-black/40 backdrop-blur-xl' : 'border-transparent'
            }`}
          >
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative rounded-full px-4 py-2 text-[13px] text-ivory-dim transition-colors duration-300 hover:bg-ivory/[0.06] hover:text-ivory"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full bg-ivory py-2.5 pr-2.5 pl-5 text-[13px] font-medium text-ink transition-colors duration-300 hover:bg-brass-light sm:inline-flex"
            >
              Get in touch
              <span className="grid size-7 place-items-center rounded-full bg-ink text-ivory transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                <ArrowUpRight size={14} />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative z-10 grid size-11 place-items-center rounded-full border border-line bg-ink/60 backdrop-blur-md lg:hidden"
            >
              <span className={`absolute h-px w-4 bg-ivory transition-transform duration-500 ease-out-expo ${open ? 'rotate-45' : '-translate-y-[3px]'}`} />
              <span className={`absolute h-px w-4 bg-ivory transition-transform duration-500 ease-out-expo ${open ? '-rotate-45' : 'translate-y-[3px]'}`} />
            </button>
          </div>
        </nav>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink-2 px-5 pt-28 pb-10 sm:px-8 lg:hidden"
          >
            <ul className="space-y-1">
              {[...NAV, { label: 'Contact', href: '#contact' }].map((item, i) => (
                <li key={item.href} className="overflow-hidden">
                  <m.a
                    href={item.href}
                    onClick={(e) => {
                      // Scroll is locked while the menu is open; unlock first, then glide.
                      e.preventDefault()
                      setOpen(false)
                      requestAnimationFrame(() => scrollToTarget(item.href))
                    }}
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.05 }}
                    className="flex items-baseline gap-4 py-1 font-display text-[13vw] leading-[1.05] text-ivory sm:text-7xl"
                  >
                    <span className="font-sans text-xs text-brass tabular-nums">0{i + 1}</span>
                    {item.label}
                  </m.a>
                </li>
              ))}
            </ul>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
              className="space-y-1 border-t border-line pt-6 text-sm text-ivory-dim"
            >
              <a href={`mailto:${FIRM.email}`} className="block text-ivory">
                {FIRM.email}
              </a>
              <a href={FIRM.phones[0].href} className="block">
                {FIRM.phones[0].label}
              </a>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
