# Kala Electrical Store — Next.js

This is the original single-file `kala-electrical-store.html` site rebuilt as a proper
Next.js 14 (App Router) project, componentised, with Tailwind CSS reproducing the
original design tokens.

## What changed from the HTML version

- **Structure**: split into `Nav`, `Hero`, `Marquee`, `About`, `Showcase`, `ProductScrub`,
  `Categories`, `Why`, `Visit`, `Footer` components under `/components`.
- **Images**: the base64 images baked into the HTML were extracted to real files and
  upscaled (Lanczos resampling):
  - `public/images/hero.jpg` — storefront hero photo, upscaled 1.5×.
  - `public/images/frames/frame-01.jpg` … `frame-40.jpg` — the 40-frame product
    scroll‑scrub animation, upscaled 2× (now 720×1280 each) for a sharper canvas
    render at large screen sizes.
- **Video**: `public/videos/storefront.mp4` — the storefront clip you uploaded is now
  wired into a new "Take A Look Inside" section (`components/Showcase.jsx`) between
  the About and Featured‑Product sections.
- **Fonts**: Archivo Black / Inter / IBM Plex Mono are loaded via `next/font/google`
  instead of a Google Fonts `<link>` tag.
- **Behaviour** (nav-solid-on-scroll, mobile menu, scroll-reveal, and the canvas
  scroll-scrub for the featured product) is reimplemented in React with hooks,
  matching the original vanilla-JS logic 1:1.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Before you ship it

The address, phone number and hours in `components/Visit.jsx` and `Nav.jsx`
(`tel:+911234567890`) are still the original placeholders — swap in the real ones.
The map panel is a styled placeholder; drop in a Google Maps embed or a static map
image if you want a real map there.
