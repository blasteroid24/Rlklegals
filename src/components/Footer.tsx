import { useRef } from 'react'
import { m, useScroll, useTransform } from 'motion/react'
import { FIRM, NAV, PRACTICE } from '../data'

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['45%', '0%'])
  const opacity = useTransform(scrollYProgress, [0.2, 1], [0, 1])

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line bg-ink pt-20">
      <div className="container-x grid gap-12 border-b border-line pb-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="max-w-sm font-display text-3xl leading-tight text-ivory">
            An exclusive litigation firm, practising across India since {FIRM.founded}.
          </p>
        </div>
        <div className="lg:col-span-2 lg:col-start-7">
          <h3 className="text-[11px] tracking-[0.22em] text-ivory-faint uppercase">Explore</h3>
          <ul className="mt-5 space-y-3 text-[14px] text-ivory-dim">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-brass-light">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <h3 className="text-[11px] tracking-[0.22em] text-ivory-faint uppercase">Practice</h3>
          <ul className="mt-5 space-y-3 text-[14px] text-ivory-dim">
            {PRACTICE.slice(0, 5).map((p) => (
              <li key={p.title}>
                <a href="#practice" className="transition-colors hover:text-brass-light">
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <h3 className="text-[11px] tracking-[0.22em] text-ivory-faint uppercase">Reach us</h3>
          <ul className="mt-5 space-y-3 text-[14px] text-ivory-dim">
            {FIRM.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="transition-colors hover:text-brass-light">
                  {p.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${FIRM.email}`} className="transition-colors hover:text-brass-light">
                {FIRM.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x flex flex-col gap-3 py-6 text-[11px] tracking-[0.18em] text-ivory-faint uppercase sm:flex-row sm:justify-between">
        <span>
          © {new Date().getFullYear()} {FIRM.name} {FIRM.suffix}
        </span>
        <span>This website is for information only and does not constitute legal advice.</span>
      </div>

      <m.div aria-hidden style={{ y, opacity }} className="pointer-events-none pb-[3vw] select-none">
        <div className="text-center font-display text-[23vw] leading-[0.78] tracking-[-0.03em] whitespace-nowrap">
          <span className="text-gold">RLK</span> <em className="text-ivory/90">Legals</em>
        </div>
      </m.div>
    </footer>
  )
}
