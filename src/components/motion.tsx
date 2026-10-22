import { useEffect, useRef, type ReactNode } from 'react'
import { m, useInView, useReducedMotion, type Variants } from 'motion/react'
import { EASE } from '../lib/ease'

const lineVariants: Variants = {
  hidden: { y: '108%' },
  visible: (i: number) => ({ y: '0%', transition: { duration: 1.1, ease: EASE, delay: i * 0.09 } }),
}

type MaskLinesProps = {
  lines: ReactNode[]
  className?: string
  lineClassName?: string
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean
  delay?: number
}

/** Each line slides up from behind a mask — the signature headline reveal. */
export function MaskLines({ lines, className, lineClassName, immediate, delay = 0 }: MaskLinesProps) {
  const trigger = immediate ? { animate: 'visible' } : { whileInView: 'visible', viewport: { once: true, amount: 0.6 } }
  return (
    <m.span initial="hidden" {...trigger} className={className}>
      {lines.map((line, i) => (
        // Bottom padding keeps descenders and italic overhangs inside the mask.
        <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <m.span custom={i + delay / 0.09} variants={lineVariants} className={`block will-change-transform ${lineClassName ?? ''}`}>
            {line}
          </m.span>
        </span>
      ))}
    </m.span>
  )
}

type FadeUpProps = { children: ReactNode; className?: string; delay?: number; y?: number }

export function FadeUp({ children, className, delay = 0, y = 32 }: FadeUpProps) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: EASE, delay }}
      className={className}
    >
      {children}
    </m.div>
  )
}

const clipVariants: Variants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  visible: (delay: number) => ({ clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.4, ease: EASE, delay } }),
}

/**
 * Image wrapper that wipes open with a clip-path as it enters the viewport.
 * The in-view trigger sits on an unclipped outer box — a fully clipped element
 * never reports as intersecting.
 */
export function ClipReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className={className}>
      <m.div custom={delay} variants={clipVariants} className="size-full">
        {children}
      </m.div>
    </m.div>
  )
}

export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })
  const reduced = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!inView || !node) return
    const duration = reduced ? 0 : 2200
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = duration ? Math.min(1, (now - start) / duration) : 1
      node.textContent = `${Math.round(to * (1 - Math.pow(2, -10 * t)) / (1 - Math.pow(2, -10)))}${suffix}`
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, to, suffix, reduced])

  return (
    <span ref={ref} className="tabular-nums" aria-label={`${to}${suffix}`}>
      0{suffix}
    </span>
  )
}
