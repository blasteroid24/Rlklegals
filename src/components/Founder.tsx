import { useRef } from 'react'
import { m, useScroll, useTransform } from 'motion/react'
import { Img } from './Img'
import { ClipReveal, FadeUp, MaskLines } from './motion'
import { EASE } from '../lib/ease'

export function Founder() {
  return (
    <section id="founder" className="relative overflow-hidden bg-ink-2 py-28 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[640px] rounded-full bg-brass/[0.07] blur-[120px]" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <ClipReveal className="relative overflow-hidden rounded-sm">
            <Img name="archive" alt="An archival photograph from the firm's early years" sizes="(min-width: 1024px) 40vw, 90vw" className="aspect-[4/5] w-full object-cover sepia-[0.35]" />
            <div className="absolute inset-0 ring-1 ring-ivory/10 ring-inset" />
          </ClipReveal>
          <FadeUp delay={0.2} className="mt-4 flex justify-between text-[11px] tracking-[0.22em] text-ivory-faint uppercase">
            <span>From the archives</span>
            <span>Meerut</span>
          </FadeUp>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <FadeUp>
            <span className="eyebrow">The Founder</span>
          </FadeUp>
          <h2 className="mt-6 font-display text-5xl leading-[1.02] text-ivory sm:text-6xl xl:text-7xl">
            <MaskLines lines={['Late Prof.', <em className="text-gold">Ramji Lal Kumar</em>]} />
          </h2>
          <FadeUp delay={0.1}>
            <p className="mt-4 text-[11px] tracking-[0.22em] text-brass uppercase">Doctor of Civil Laws · Founder, 1967</p>
            <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-ivory-dim">
              <p>
                Holding a Doctorate in Civil Laws, Late Professor Ramji Lal Kumar founded the firm in 1967 — the first
                proper law firm to be set up in Meerut.
              </p>
              <p>
                His vision and legal acumen laid the foundation for RLK Legals, pioneering a formal law firm culture that
                puts integrity and client success above all else.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.15} className="mt-14 grid gap-6 border-t border-line pt-10 sm:grid-cols-[180px_1fr] sm:items-center">
            <div className="overflow-hidden rounded-sm">
              <Img name="address" alt="An advocate of the firm addressing a gathering" sizes="180px" className="aspect-[3/4] w-full object-cover sm:w-[180px]" />
            </div>
            <div>
              <h3 className="font-display text-3xl text-ivory">Our team</h3>
              <p className="mt-1 text-[11px] tracking-[0.22em] text-brass uppercase">A formidable taskforce</p>
              <p className="mt-4 text-[15px] leading-relaxed text-ivory-dim">
                Skilled advocates who regularly appear before the highest courts and tribunals in India, combining decades
                of experience with sharp, modern legal strategy for corporate and individual clients alike.
              </p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

const FORUMS = ['Supreme Court of India', 'High Courts', 'DRT & DRAT', 'RERA', 'Consumer Commissions', 'TDSAT']

/** Full-bleed photograph that zooms out as it passes, listing the forums we appear before. */
export function Forums() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.3, 1])
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  const inset = useTransform(scrollYProgress, [0, 0.35], ['inset(12% 8% 12% 8% round 6px)', 'inset(0% 0% 0% 0% round 0px)'])

  return (
    <section ref={ref} className="relative bg-ink-2">
      <m.div style={{ clipPath: inset }} className="relative h-[110svh] min-h-[640px] overflow-hidden">
        <m.div style={{ scale, y }} className="absolute inset-0">
          <Img name="gavel" alt="" className="size-full object-cover" />
        </m.div>
        <div className="absolute inset-0 bg-ink/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-2/80 via-transparent to-ink" />

        <div className="container-x relative flex h-full flex-col justify-center">
          <FadeUp>
            <span className="eyebrow">Before the bench</span>
          </FadeUp>
          <h2 className="mt-6 max-w-4xl font-display text-[11vw] leading-[0.98] text-ivory sm:text-7xl lg:text-8xl">
            <MaskLines lines={['Heard before the', <em className="text-gold">highest forums</em>, 'in the land.']} />
          </h2>
          <ul className="mt-12 flex max-w-3xl flex-wrap gap-2.5">
            {FORUMS.map((forum, i) => (
              <m.li
                key={forum}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.06 }}
                className="rounded-full border border-ivory/20 bg-ink/40 px-4 py-2 text-[13px] text-ivory backdrop-blur-md"
              >
                {forum}
              </m.li>
            ))}
          </ul>
        </div>
      </m.div>
    </section>
  )
}
