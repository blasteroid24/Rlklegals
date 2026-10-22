import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { FIRM, PRACTICE } from '../data'
import { FadeUp, MaskLines } from './motion'

const field =
  'peer w-full border-b border-ivory/20 bg-transparent pt-6 pb-3 text-[15px] text-ivory placeholder-transparent transition-colors focus:border-brass focus:outline-none'
const label =
  'pointer-events-none absolute top-0 left-0 text-[11px] tracking-[0.2em] text-ivory-faint uppercase transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-[15px] peer-placeholder-shown:tracking-normal peer-placeholder-shown:normal-case peer-focus:top-0 peer-focus:text-[11px] peer-focus:tracking-[0.2em] peer-focus:text-brass peer-focus:uppercase'

export function Contact() {
  const [sent, setSent] = useState(false)

  // No backend yet: hand the enquiry to the visitor's mail client, pre-filled.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const subject = `Enquiry${get('area') ? ` — ${get('area')}` : ''} from ${get('name')}`
    const body = [get('message'), '', `Name: ${get('name')}`, `Phone: ${get('phone')}`, `Email: ${get('email')}`].join('\n')
    window.location.href = `mailto:${FIRM.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-2 py-28 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute -right-40 -bottom-40 size-[720px] rounded-full bg-brass/[0.08] blur-[140px]" />

      <div className="container-x relative">
        <FadeUp>
          <span className="eyebrow">Contact</span>
        </FadeUp>
        <h2 className="mt-6 font-display text-[13vw] leading-[0.95] text-ivory sm:text-8xl lg:text-[128px]">
          <MaskLines lines={['Let’s discuss', <em className="text-gold">your matter.</em>]} />
        </h2>

        <div className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-12">
          <FadeUp className="space-y-10 lg:col-span-4">
            <div className="flex gap-4">
              <Phone size={18} className="mt-1 shrink-0 text-brass" />
              <div>
                <div className="text-[11px] tracking-[0.22em] text-ivory-faint uppercase">Call</div>
                {FIRM.phones.map((p) => (
                  <a key={p.href} href={p.href} className="mt-2 block text-lg text-ivory transition-colors hover:text-brass-light">
                    {p.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex gap-4">
              <Mail size={18} className="mt-1 shrink-0 text-brass" />
              <div>
                <div className="text-[11px] tracking-[0.22em] text-ivory-faint uppercase">Write</div>
                <a href={`mailto:${FIRM.email}`} className="mt-2 block text-lg text-ivory transition-colors hover:text-brass-light">
                  {FIRM.email}
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin size={18} className="mt-1 shrink-0 text-brass" />
              <div>
                <div className="text-[11px] tracking-[0.22em] text-ivory-faint uppercase">Head office</div>
                <address className="mt-2 text-[15px] leading-relaxed text-ivory-dim not-italic">
                  {FIRM.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={FIRM.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm text-brass-light hover:text-brass"
                >
                  Open in Maps <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <form onSubmit={onSubmit} className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              <div className="relative">
                <input id="name" name="name" required autoComplete="name" placeholder="Full name" className={field} />
                <label htmlFor="name" className={label}>
                  Full name
                </label>
              </div>
              <div className="relative">
                <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone" className={field} />
                <label htmlFor="phone" className={label}>
                  Phone
                </label>
              </div>
              <div className="relative">
                <input id="email" name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
                <label htmlFor="email" className={label}>
                  Email
                </label>
              </div>
              <div className="relative">
                <select id="area" name="area" defaultValue="" className={`${field} appearance-none [&:invalid]:text-ivory-faint`}>
                  <option value="" className="bg-ink-2">
                    Select an area (optional)
                  </option>
                  {PRACTICE.map((p) => (
                    <option key={p.title} value={p.title} className="bg-ink-2">
                      {p.title}
                    </option>
                  ))}
                </select>
                <label htmlFor="area" className="pointer-events-none absolute top-0 left-0 text-[11px] tracking-[0.2em] text-ivory-faint uppercase">
                  Area of law
                </label>
              </div>
              <div className="relative sm:col-span-2">
                <textarea id="message" name="message" required rows={4} placeholder="Message" className={`${field} resize-none`} />
                <label htmlFor="message" className={label}>
                  Briefly describe your matter
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 rounded-full bg-ivory py-3 pr-3 pl-7 text-sm font-medium text-ink transition-colors duration-300 hover:bg-brass-light"
                >
                  Send enquiry
                  <span className="grid size-9 place-items-center rounded-full bg-ink text-ivory transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                    <ArrowUpRight size={16} />
                  </span>
                </button>
                <p className="text-[13px] text-ivory-faint" aria-live="polite">
                  {sent ? 'Your email app should now be open with the enquiry ready to send.' : 'Opens your email app with the details filled in.'}
                </p>
              </div>
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
