import { useRef } from 'react'
import { m, useScroll, useTransform, type MotionValue } from 'motion/react'
import { MANIFESTO, STATS } from '../data'
import { Img } from './Img'
import { ClipReveal, Counter, FadeUp } from './motion'

const HIGHLIGHT = new Set(['1967', 'Meerut', 'debt', 'recovery'])

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const accent = HIGHLIGHT.has(children.replace(/[.,]/g, ''))
  return (
    <m.span style={{ opacity }} className={`inline-block ${accent ? 'text-brass-light italic' : ''}`}>
      {children}&nbsp;
    </m.span>
  )
}

/** Manifesto paragraph whose words light up one by one as the reader scrolls. */
function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = MANIFESTO.split(' ')

  return (
    <p ref={ref} className="font-display text-[8.4vw] leading-[1.08] tracking-[-0.01em] sm:text-5xl lg:text-[64px]">
      <span className="sr-only">{MANIFESTO}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {word}
          </Word>
        ))}
      </span>
    </p>
  )
}

export function Firm() {
  const imagesRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: imagesRef, offset: ['start end', 'end start'] })
  const slowY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  const fastY = useTransform(scrollYProgress, [0, 1], ['30%', '-30%'])

  return (
    <section id="firm" className="relative bg-ink py-28 sm:py-40">
      <div className="container-x">
        <FadeUp className="mb-10 sm:mb-14">
          <span className="eyebrow">The Firm</span>
        </FadeUp>
        <div className="max-w-[1100px]">
          <Manifesto />
        </div>

        {/* Stats */}
        <div className="mt-24 grid grid-cols-2 gap-px border-y border-line bg-line sm:mt-32 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="bg-ink px-4 py-8 sm:px-8 sm:py-10">
              <FadeUp delay={i * 0.08}>
                <div className="font-display text-6xl leading-none text-ivory sm:text-7xl lg:text-8xl">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-4 text-[11px] tracking-[0.22em] text-ivory-faint uppercase">{stat.label}</div>
              </FadeUp>
            </div>
          ))}
        </div>

        {/* Story + layered images */}
        <div className="mt-24 grid items-center gap-16 sm:mt-36 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="eyebrow mb-6">Our practice</span>
              <h2 className="mt-6 font-display text-5xl leading-[1.02] text-ivory sm:text-6xl">
                Six decades in court, <em className="text-gold">and counting.</em>
              </h2>
            </FadeUp>
            <FadeUp delay={0.1} className="mt-8 space-y-5 text-[15px] leading-relaxed text-ivory-dim">
              <p>
                Originally established as Kumar & Kumar Advocates, the firm became RL Kumar Advocates & Co. in 2010 and is
                today known as RLK Legals LLP.
              </p>
              <p>
                We practise at a pan-India level through our associate offices and our head office in Meerut, Uttar
                Pradesh — and are best known for our depth in debt recovery matters, which has earned the firm a strong
                reputation across the country.
              </p>
            </FadeUp>
          </div>

          <div ref={imagesRef} className="relative h-[520px] sm:h-[640px] lg:col-span-6 lg:col-start-7">
            <m.div style={{ y: slowY }} className="absolute top-0 right-0 h-[78%] w-[78%]">
              <ClipReveal className="size-full overflow-hidden rounded-sm">
                <Img name="chambers" alt="The firm's chambers in Meerut, lined with law reports" sizes="(min-width: 1024px) 40vw, 80vw" className="size-full scale-110 object-cover" />
              </ClipReveal>
            </m.div>
            <m.div style={{ y: fastY }} className="absolute bottom-0 left-0 h-[46%] w-[48%] shadow-2xl shadow-black/60">
              <ClipReveal delay={0.2} className="size-full overflow-hidden rounded-sm ring-1 ring-line">
                <Img name="team" alt="Members of the RLK Legals team" sizes="(min-width: 1024px) 25vw, 50vw" className="size-full object-cover" />
              </ClipReveal>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  )
}
