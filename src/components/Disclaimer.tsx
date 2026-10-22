import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { lockScroll } from '../lib/scroll'
import { EASE } from '../lib/ease'

const KEY = 'rlk-disclaimer-accepted'

function alreadyAccepted() {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

/** Bar Council of India rules bar advocates from soliciting work, so visitors confirm they are here of their own accord. */
export function Disclaimer() {
  const [open, setOpen] = useState(() => !alreadyAccepted())

  useEffect(() => {
    lockScroll(open)
  }, [open])

  const accept = () => {
    try {
      localStorage.setItem(KEY, '1')
    } catch {
      // Storage unavailable (private mode) — show again next visit.
    }
    setOpen(false)
  }

  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.2 } }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/80 p-4 backdrop-blur-md sm:items-center"
        >
          <m.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="disclaimer-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1, transition: { duration: 0.9, ease: EASE, delay: 0.3 } }}
            exit={{ y: 24, opacity: 0, transition: { duration: 0.5, ease: EASE } }}
            className="w-full max-w-xl rounded-sm border border-line bg-ink-2 p-7 shadow-2xl shadow-black/60 sm:p-10"
          >
            <span className="eyebrow">Disclaimer</span>
            <h2 id="disclaimer-title" className="mt-5 font-display text-4xl text-ivory">
              Before you continue
            </h2>
            <div className="mt-5 space-y-3 text-[14px] leading-relaxed text-ivory-dim">
              <p>
                The Bar Council of India does not permit advocates to solicit work or advertise. By proceeding, you
                acknowledge that you are seeking information about RLK Legals LLP of your own accord and that there has
                been no solicitation, advertisement or inducement by the firm or its members.
              </p>
              <p>
                The content of this website is for information only and should not be treated as legal advice. Visiting
                this website does not create an advocate–client relationship.
              </p>
            </div>
            <button
              type="button"
              autoFocus
              onClick={accept}
              className="mt-8 w-full rounded-full bg-brass py-3.5 text-sm font-medium text-ink transition-colors hover:bg-brass-light sm:w-auto sm:px-10"
            >
              I agree, continue
            </button>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
