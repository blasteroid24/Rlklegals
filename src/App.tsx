import { useEffect } from 'react'
import { LazyMotion, MotionConfig } from 'motion/react'
import { initSmoothScroll } from './lib/scroll'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Firm } from './components/Firm'
import { Legacy } from './components/Legacy'
import { Practice } from './components/Practice'
import { Founder, Forums } from './components/Founder'
import { Gallery } from './components/Gallery'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Disclaimer } from './components/Disclaimer'

const loadMotionFeatures = () => import('./lib/motion-features').then((mod) => mod.default)

export default function App() {
  useEffect(() => initSmoothScroll(), [])

  return (
    // LazyMotion + `m` components keep the animation runtime small.
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div className="grain">
          <Nav />
          <main>
            <Hero />
            <Marquee />
            <Firm />
            <Legacy />
            <Practice />
            <Forums />
            <Founder />
            <Gallery />
            <Contact />
          </main>
          <Footer />
          <Disclaimer />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
