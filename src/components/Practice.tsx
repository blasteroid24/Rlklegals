import { m } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { PRACTICE } from '../data'
import { FadeUp, MaskLines } from './motion'
import { EASE } from '../lib/ease'

export function Practice() {
  return (
    <section id="practice" className="relative bg-ink py-28 sm:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <FadeUp>
              <span className="eyebrow">Areas of Practice</span>
            </FadeUp>
            <h2 className="mt-6 font-display text-5xl leading-[1.02] text-ivory sm:text-6xl xl:text-7xl">
              <MaskLines lines={['Where we', <em className="text-gold">argue.</em>]} />
            </h2>
            <FadeUp delay={0.15}>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ivory-dim">
                A formidable taskforce that regularly appears before the highest courts and tribunals in India — DRTs,
                DRATs, RERA, consumer commissions, the High Courts and the Supreme Court.
              </p>
              <a
                href="#contact"
                className="group mt-10 inline-flex items-center gap-2 border-b border-brass/50 pb-1 text-sm text-ivory transition-colors hover:border-brass hover:text-brass-light"
              >
                Talk to us about your matter
                <ArrowUpRight size={14} className="transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
              </a>
            </FadeUp>
          </div>
        </div>

        <ol className="border-t border-line lg:col-span-8">
          {PRACTICE.map((area, i) => (
            <m.li
              key={area.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, ease: EASE, delay: (i % 2) * 0.06 }}
              className="group relative overflow-hidden border-b border-line"
            >
              {/* Brass wash that rises on hover */}
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-brass transition-transform duration-700 ease-out-expo group-hover:scale-y-100" />
              <div className="relative grid gap-3 py-8 transition-[padding] duration-700 ease-out-expo group-hover:px-4 sm:grid-cols-[72px_1fr_auto] sm:items-center sm:gap-6 sm:py-10 sm:group-hover:px-6">
                <span className="text-xs text-brass tabular-nums transition-colors duration-500 group-hover:text-ink">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-4xl leading-tight text-ivory transition-colors duration-500 group-hover:text-ink sm:text-5xl">
                    {area.title}
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-ivory-dim transition-colors duration-500 group-hover:text-ink/75">
                    {area.body}
                  </p>
                </div>
                <span className="hidden size-12 place-items-center rounded-full border border-line text-ivory transition-all duration-700 ease-out-expo group-hover:rotate-45 group-hover:border-ink/30 group-hover:text-ink sm:grid">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </m.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
