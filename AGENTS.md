# AGENTS.md

This file provides guidance to coding agents working in this repository.

## Development

- `npm ci` — install dependencies from the lockfile.
- `npm run dev` — start the Vite development server.
- `npm run lint` — run Oxlint.
- `npm run build` — type-check with `tsc -b` and generate the static site in `dist/`.
- `npm run preview` — serve the production build locally after building.

There is no configured test runner. Use lint, the production build, and browser checks for verification. Use the `/verify-site` skill for the project checklist. `vite preview` listens on `localhost` (IPv6 `::1`), so use `http://localhost:<port>` rather than `127.0.0.1`.

## Architecture

DevHoppers is the single-page website for a software services company, built with React, TypeScript, Vite, and Tailwind CSS 3. Deploy the `dist/` output to a static host; the site has no backend or client-side router.

- `src/App.tsx` composes the page sections: Hero, Services, Process, Products, About, and Contact, plus the fixed CSS backdrop. Header and footer live in `src/components/SiteChrome.tsx`. Section IDs (`home`, `services`, `process`, `products`, `about`, `contact`) must stay in sync with `navigation` in `src/content/company.ts`.
- `Header` shows the inline nav from the `md` breakpoint up and a hamburger button with a slide-down panel below it. The panel closes on link tap, Escape, outside tap, and when the viewport reaches `md`; it sets `aria-expanded`/`aria-controls` and locks body scroll while open. Keep its markup and styles in sync with `--header-h`.
- `src/content/company.ts` is the source of truth for company facts, services, process, products, team, and contact details, including each section's eyebrow, title, serif accent, and description. Content must come from devhoppers.com. Do not invent clients, metrics, testimonials, or product claims. Real team and product imagery lives in `public/team/` and `public/products/`.
- Contact uses `support@devhoppers.com` and a mailto-backed form that opens a prefilled email draft. Do not add a form backend without a confirmed endpoint.

### Theme and layout

- The site is dark by default. Palette tokens live in `tailwind.config.js` (`canvas`, `surface`, `ink`, `muted`, `cobalt`, `brand`, `line`); global styles and component CSS live in `src/index.css`. Keep body copy near-white for contrast on the dark canvas.
- Typography keeps three voices: Georgia (`font-display`) for serif accent phrases, system sans for UI and body, and mono for card/step numbers. Do not add webfonts.
- Sections use `.section-shell`, which fills `calc(100svh - var(--header-h))` and centers content on desktop. `--header-h` is defined in `src/index.css` and changes at the `md` breakpoint (`4.3125rem` on phones, `5.0625rem` from `md` up); keep it in sync with the header's real height and with `scroll-padding-top`. Desktop sections must fit one screen at 1024×768, 1280×800, and 1440×900; on phones content flows naturally and must never clip or overflow horizontally.
- Hero copy is centered below `lg` (title, description, and CTA row) and left-aligned from `lg` up. The hero visual has no frame or background: the 3D scene and its poster float directly on the page backdrop. The hero section uses `overflow-x-clip` so the scene can bleed off-screen without producing horizontal scroll; keep decorative bleed inside sections that clip rather than widening the page.
- The page backdrop is CSS-only (gradients, grid, floating shapes). Do not add a page-wide WebGL canvas.
- Services use a compact 3×2 card grid on desktop. Keep card copy short so the section continues to fit one screen.

### Motion and performance

- `src/components/Reveal.tsx` handles scroll reveals with `up`, `left`, `right`, and `scale` variants and supports `delay` and `className`. It uses the shared IntersectionObserver in `src/lib/inView.ts`; do not create one observer per element. `src/hooks/usePointerTilt.ts` powers card tilt, and `src/lib/motion.ts` exposes `prefersReducedMotion()` and `supportsWebGL()`. Below `768px` the `left`/`right` variants animate vertically instead of sideways so translated content cannot widen the page.
- Respect `prefers-reduced-motion` and keep animations to `opacity`/`transform`. Reveals must stay visible when JavaScript motion is disabled.
- `src/main.tsx` adds the `js` class that gates reveal animations, keeping content visible without JavaScript.
- Keep the site light: avoid new heavy dependencies, avoid large `filter: blur()` surfaces (use radial gradients), lazy-load below-the-fold images, and do not add a second WebGL context.
- The hero 3D scene (`src/sections/hero/HeroScene.tsx`) is the only WebGL usage. It is lazy-loaded with `three` and `@react-three/fiber` and deferred roughly 1.2s after mount. `Hero.tsx` mounts it at every screen size with WebGL, no reduced-motion preference, and no Data Saver; the CSS poster (a small brand mark) renders first and remains the fallback. Keep the poster, the reduced-motion path, and the off-screen/tab pause (`active` prop) working.
