import Lenis from 'lenis'

let lenis: Lenis | null = null
let locked = false

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Starts smooth scrolling unless the visitor prefers reduced motion. */
export function initSmoothScroll() {
  if (prefersReducedMotion()) return () => {}
  lenis = new Lenis({ autoRaf: true, lerp: 0.09, anchors: { offset: -24 } })
  // An overlay may have locked scrolling before Lenis started.
  if (locked) lenis.stop()
  return () => {
    lenis?.destroy()
    lenis = null
  }
}

/** Locks page scroll while an overlay (menu, lightbox, notice) is open. */
export function lockScroll(lock: boolean) {
  locked = lock
  document.documentElement.style.overflow = lock ? 'hidden' : ''
  if (lock) lenis?.stop()
  else lenis?.start()
}

export function scrollToTarget(target: string) {
  if (lenis) lenis.scrollTo(target, { offset: -24 })
  else document.querySelector(target)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}
