# RLK Legals LLP — website

Single-page site for RLK Legals LLP, built with React 19, Vite 8, Tailwind CSS 4, Motion and Lenis.

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
npm run lint
```

## Where things live

- `src/data.ts` — all copy, contact details, practice areas, timeline and gallery captions.
- `src/components/` — one file per section (Hero, Firm, Legacy, Practice, Founder/Forums, Gallery, Contact, Footer), plus the Bar Council disclaimer.
- `src/components/motion.tsx` — the shared reveal animations (masked lines, fade-up, clip-path wipe, counters).
- `src/index.css` — design tokens (ink & brass palette, fonts).
- `public/images/` — WebP images at `<name>-<width>.webp`. Their widths and sizes are listed in `IMAGES` in `src/data.ts`.

## Adding a photo

Export WebP files at 640, 1280 and 1920px wide (only widths smaller than the original), name them `<name>-<width>.webp`, put them in `public/images/`, then add the entry to `IMAGES` (and to `GALLERY` if it belongs in the gallery).

## Notes

- The contact form has no backend. It opens the visitor's email app with the enquiry already filled in, addressed to `info@rlklegals.com`. To send it from the site instead, swap `onSubmit` in `Contact.tsx` for a form service (Formspree, EmailJS browser SDK, etc.).
- Animations respect `prefers-reduced-motion`, which also turns off smooth scrolling.
