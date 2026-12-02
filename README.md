# portfolio-o

My portfolio: **[portfolio-o-eight.vercel.app](https://portfolio-o-eight.vercel.app)**

![Link preview: 3,027 commits, 700,000 people, built from Accra](docs/preview.png)

Most portfolios tell you someone works hard. This one shows it. The hero is a **commit field**: one dot for every day since January 2023, sized and shaded by how many commits I made that day. It's drawn from my real git history across work and side projects.

## The commit field

- **Canvas 2D, no libraries.** About 1,400 dots drawn with `requestAnimationFrame`, scaled for high-DPI screens.
- **A lens follows your cursor.** Dots near the pointer push outward and grow, with a Gaussian falloff. Clicking sends a ripple across the field.
- **The intro plays in date order,** so you watch the four years fill in from left to right.
- **Phones get their own layout.** Below 640px, each year becomes a tall column instead of a wide strip, which roughly doubles the dot size. Tapping a dot shows its date, because phones have no hover.
- **It stays light.** Animation pauses when the field scrolls out of view (IntersectionObserver), it re-lays itself out on resize (ResizeObserver), and it respects `prefers-reduced-motion`.

The data lives in `data/commits.json` as dates and counts only. No code, messages or repo names leave my machine.

## Also

- **Link preview image** rendered at build time with `next/og` from the same commit data, so it never goes stale
- **Mobile-first details:** full-screen menu, safe-area padding for notched phones, and large tap targets
- **Performance:** about 93 kB of JavaScript on first load, every page prerendered, and only three runtime dependencies (Next, React, React DOM)

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Canvas 2D · next/og · Vercel

## Run it

```bash
nvm use        # Node 22
npm install
npm run dev    # http://localhost:3000
```

## Structure

```
app/
  page.tsx               # page composition
  opengraph-image.tsx    # link preview, built from data/commits.json
  icon.svg
components/field/
  CommitField.tsx        # the canvas: layout, lens, ripples, intro, touch
  Header.tsx  Hero.tsx  Work.tsx  About.tsx  Contact.tsx
data/commits.json        # { "YYYY-MM-DD": count }
```

---

Designed and built by Joel Cyril Odoom in Accra.
