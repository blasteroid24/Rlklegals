import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useScroll, useTransform, type MotionValue } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { GALLERY } from '../data'
import { lockScroll } from '../lib/scroll'
import { useMediaQuery } from '../lib/useMediaQuery'
import { Img } from './Img'
import { FadeUp, MaskLines } from './motion'
import { EASE } from '../lib/ease'

type Item = (typeof GALLERY)[number] & { index: number }

function Column({ items, y, onOpen }: { items: Item[]; y: MotionValue<string>; onOpen: (i: number) => void }) {
  return (
    <m.div style={{ y }} className="flex flex-col gap-3 sm:gap-5">
      {items.map((item) => (
        <button
          key={item.name}
          type="button"
          onClick={() => onOpen(item.index)}
          className="group relative block w-full cursor-zoom-in overflow-hidden rounded-sm bg-ink-3 text-left"
          aria-label={`Open photo: ${item.caption}`}
        >
          <Img
            name={item.name}
            alt={item.caption}
            sizes="(min-width: 768px) 33vw, 50vw"
            className="h-auto w-full transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-ink/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute right-4 bottom-4 left-4 translate-y-3 text-[12px] tracking-wide text-ivory opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
            {item.caption}
          </span>
        </button>
      ))}
    </m.div>
  )
}

function Lightbox({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (dir: 1 | -1) => void }) {
  const item = GALLERY[index]

  useEffect(() => {
    lockScroll(true)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, onStep])

  return (
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[70] flex flex-col bg-ink/95 backdrop-blur-xl"
      onClick={onClose}
    >
      <div className="container-x flex items-center justify-between py-5 text-sm text-ivory-dim">
        <span className="tabular-nums">
          {String(index + 1).padStart(2, '0')} / {String(GALLERY.length).padStart(2, '0')}
        </span>
        <button type="button" onClick={onClose} aria-label="Close" className="grid size-11 place-items-center rounded-full border border-line text-ivory hover:bg-ivory/10" autoFocus>
          <X size={18} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-5 sm:px-20">
        <AnimatePresence mode="wait">
          <m.div
            key={item.name}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Img name={item.name} alt={item.caption} priority sizes="90vw" className="max-h-[78svh] w-auto rounded-sm object-contain" />
          </m.div>
        </AnimatePresence>

        {([-1, 1] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            aria-label={dir === -1 ? 'Previous photo' : 'Next photo'}
            onClick={(e) => {
              e.stopPropagation()
              onStep(dir)
            }}
            className={`absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/60 text-ivory hover:bg-ivory/10 ${dir === -1 ? 'left-3 sm:left-6' : 'right-3 sm:right-6'}`}
          >
            {dir === -1 ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        ))}
      </div>

      <p className="py-6 text-center font-display text-2xl text-ivory italic">{item.caption}</p>
    </m.div>
  )
}

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<number | null>(null)
  const wide = useMediaQuery('(min-width: 768px)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  const y1 = useTransform(scrollYProgress, [0, 1], ['3%', '-5%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['10%', '-12%'])
  const y3 = useTransform(scrollYProgress, [0, 1], ['0%', '-3%'])

  const cols = wide ? 3 : 2
  const items: Item[] = GALLERY.map((g, index) => ({ ...g, index }))
  const columns = Array.from({ length: cols }, (_, c) => items.filter((_, i) => i % cols === c))
  const ys = [y1, y2, y3]

  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + GALLERY.length) % GALLERY.length)), [])

  return (
    <section id="gallery" className="relative overflow-hidden bg-ink py-28 sm:py-40">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-8 sm:mb-24 md:flex-row md:items-end">
          <div>
            <FadeUp>
              <span className="eyebrow">Gallery</span>
            </FadeUp>
            <h2 className="mt-6 font-display text-5xl leading-[1.02] text-ivory sm:text-6xl xl:text-7xl">
              <MaskLines lines={['A legacy,', <em className="text-gold">in pictures.</em>]} />
            </h2>
          </div>
          <FadeUp delay={0.1} className="max-w-sm text-[15px] leading-relaxed text-ivory-dim">
            The chambers, the library, and moments from conferences and gatherings across the years.
          </FadeUp>
        </div>

        <div ref={ref} className={`grid gap-3 sm:gap-5 ${wide ? 'grid-cols-3' : 'grid-cols-2'}`}>
          {columns.map((col, c) => (
            <Column key={c} items={col} y={ys[c]} onOpen={setOpen} />
          ))}
        </div>
      </div>

      <AnimatePresence>{open !== null && <Lightbox index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </section>
  )
}
