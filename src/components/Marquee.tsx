import { useRef } from 'react'
import { m, useScroll, useTransform } from 'motion/react'
import { PRACTICE } from '../data'

/** Infinite ribbon of practice areas that also drifts with the page scroll. */
export function Marquee() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['4%', '-12%'])
  const items = PRACTICE.map((p) => p.title)

  return (
    <div ref={ref} className="relative overflow-hidden border-y border-line bg-ink-2 py-6 sm:py-8" aria-hidden>
      <m.div style={{ x }}>
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {items.map((item) => (
                <span key={item} className="flex items-center font-display text-4xl text-ivory/85 italic sm:text-6xl">
                  <span className="px-6 sm:px-10">{item}</span>
                  <svg viewBox="0 0 24 24" className="size-4 text-brass sm:size-5" fill="currentColor">
                    <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </m.div>
    </div>
  )
}
