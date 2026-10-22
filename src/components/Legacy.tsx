import { useLayoutEffect, useRef, useState } from 'react'
import { m, useScroll, useSpring, useTransform } from 'motion/react'
import { LEGACY } from '../data'
import { useMediaQuery } from '../lib/useMediaQuery'
import { Img } from './Img'
import { FadeUp, MaskLines } from './motion'

function Intro() {
  return (
    <div className="max-w-md">
      <span className="eyebrow">Legacy</span>
      <h2 className="mt-6 font-display text-5xl leading-[1.02] text-ivory sm:text-6xl xl:text-7xl">
        <MaskLines lines={['A practice', <em className="text-gold">built to last.</em>]} />
      </h2>
      <p className="mt-6 text-[15px] leading-relaxed text-ivory-dim">
        From a single chamber in Meerut to a pan-India litigation firm — four chapters, one name.
      </p>
    </div>
  )
}

function Chapter({ item, index }: { item: (typeof LEGACY)[number]; index: number }) {
  return (
    <article className="group">
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-ink-3">
        <Img
          name={item.image}
          alt={item.title}
          sizes="(min-width: 1024px) 560px, 90vw"
          className="size-full object-cover grayscale-[35%] transition-[transform,filter] duration-[1.6s] ease-out-expo group-hover:scale-105 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 text-[11px] tracking-[0.25em] text-ivory/80 uppercase tabular-nums">
          Chapter 0{index + 1}
        </span>
      </div>
      <div className="mt-6 flex items-baseline gap-5">
        <span className="font-display text-5xl text-brass-light italic sm:text-6xl">{item.year}</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <h3 className="mt-4 text-xl font-medium text-ivory">{item.title}</h3>
      <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-ivory-dim">{item.body}</p>
    </article>
  )
}

/** Desktop: the section pins and the chapters glide sideways as you scroll down. */
function HorizontalLegacy() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.0005 })
  const x = useTransform(smooth, [0, 1], [0, -distance])
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="legacy" ref={sectionRef} className="relative bg-ink-2" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <m.div ref={trackRef} style={{ x }} className="flex w-max items-center gap-[6vw] pr-[8vw] pl-[max(3rem,calc((100vw-1360px)/2+3rem))]">
          <div className="w-[34vw] max-w-[460px] shrink-0">
            <Intro />
          </div>
          {LEGACY.map((item, i) => (
            <div key={item.title} className="w-[38vw] max-w-[560px] shrink-0 even:translate-y-[6vh]">
              <Chapter item={item} index={i} />
            </div>
          ))}
        </m.div>

        <div className="container-x absolute inset-x-0 bottom-10">
          <div className="h-px w-full bg-line">
            <m.div style={{ scaleX: bar }} className="h-px origin-left bg-brass" />
          </div>
        </div>
      </div>
    </section>
  )
}

function StackedLegacy() {
  return (
    <section id="legacy" className="bg-ink-2 py-28">
      <div className="container-x">
        <Intro />
        <div className="mt-16 space-y-20">
          {LEGACY.map((item, i) => (
            <FadeUp key={item.title}>
              <Chapter item={item} index={i} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Legacy() {
  const desktop = useMediaQuery('(min-width: 1024px)')
  return desktop ? <HorizontalLegacy /> : <StackedLegacy />
}
