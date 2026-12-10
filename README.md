# La Afffair Cafe & Lounge — concept site

An unofficial redesign concept for La Afffair Cafe & Lounge, Preet Vihar, New Delhi, built by
Sarvia AI. Not affiliated with or endorsed by La Afffair.

- Vite + React 18 + TypeScript + Tailwind 4 + three.js (React Three Fiber) + Framer Motion
- Five pages, routed in the URL hash (`#/menu`) so deep links work on static hosting
- Menu scans, prices and photographs are La Afffair's own, as published on laafffair.com and Zomato
- Statistics and testimonials on the live site are unconfirmed and hidden behind the
  `unverifiedContent` flag in `src/shared/laafffair/business.ts`
- Reservation form is an enquiry only; it never claims a table is booked

## Local

```
npm install
npm run dev
```

## Deploy

Pushing to `main` builds the site and publishes it to GitHub Pages under `/<repo>/`.
Set `BASE_PATH` when building for a subpath (`BASE_PATH=/la-afffair-3d/ npm run build`).
