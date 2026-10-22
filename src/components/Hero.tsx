import { useRef } from 'react'
import { m, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Img } from './Img'
import { MaskLines } from './motion'
import { EASE } from '../lib/ease'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const veil = useTransform(scrollYProgress, [0, 1], [0.35, 0.85])

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
      {/* Background photograph with slow parallax */}
      <m.div style={{ y: imageY }} className="absolute inset-0">
        <m.div
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.4, ease: EASE }}
          className="absolute inset-0"
        >
          <m.div style={{ scale: imageScale }} className="absolute inset-0">
            <Img name="library-wall" alt="" priority className="size-full object-cover object-[50%_35%]" />
          </m.div>
        </m.div>
      </m.div>

      {/* Tonal grading so the type always reads */}
      <m.div style={{ opacity: veil }} className="absolute inset-0 bg-ink" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,transparent_0%,rgb(11_14_19/0.55)_55%,var(--color-ink)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent" />

      <m.div style={{ y: contentY, opacity: contentOpacity }} className="container-x relative flex h-full flex-col justify-end pb-12 sm:pb-16">
        <m.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          className="eyebrow mb-6 sm:mb-8"
        >
          Est. 1967 · Meerut · Pan India
        </m.p>

        <h1 className="font-display text-[15vw] leading-[0.92] tracking-[-0.02em] text-ivory sm:text-[11vw] lg:text-[9.2vw] xl:text-[148px]">
          <MaskLines
            immediate
            delay={0.25}
            lines={[
              'Counsel with',
              <>
                <em className="text-gold">conviction</em>,
              </>,
              <span className="text-ivory/90">since 1967.</span>,
            ]}
          />
        </h1>

        <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:mt-14 md:grid-cols-[1fr_auto] md:items-end">
          <m.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.9 }}
            className="max-w-md text-[15px] leading-relaxed text-ivory-dim sm:text-base"
          >
            An exclusive litigation firm, appearing before courts and tribunals across India — from debt recovery and
            insolvency to corporate and consumer disputes.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.05 }}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-brass py-3 pr-3 pl-6 text-sm font-medium text-ink transition-colors duration-300 hover:bg-brass-light"
            >
              Discuss your matter
              <span className="grid size-8 place-items-center rounded-full bg-ink text-brass-light transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </span>
            </a>
            <a
              href="#practice"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-6 py-[18px] text-sm text-ivory transition-colors duration-300 hover:border-ivory/50 hover:bg-ivory/5"
            >
              Areas of practice
            </a>
          </m.div>
        </div>
      </m.div>

      <m.a
        href="#firm"
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute top-[38%] right-5 hidden flex-col items-center gap-3 text-ivory-faint transition-colors hover:text-brass sm:right-8 md:flex lg:right-12"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-ivory/15">
          <m.span
            className="absolute inset-x-0 top-0 h-1/2 bg-brass"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <ArrowDown size={14} />
      </m.a>
    </section>
  )
}
