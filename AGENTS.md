# AGENTS.md

This file provides guidance to coding agents working in this repository.

## Development

- `npm ci` — install dependencies from the lockfile.
- `npm run dev` — start the Vite development server.
- `npm run lint` — run Oxlint.
- `npm run build` — type-check with `tsc -b` and generate the static site in `dist/`.
- `npm run preview` — serve the production build locally after building.

### Verification checklist

There is no configured test runner. Use `/verify-site` when available and follow this checklist for site changes.

1. Run `npm run lint` and `npm run build` from the project root.
2. Use `npm run preview` to check the production build. Vite preview listens on `localhost` (IPv6 `::1`). Open `http://localhost:<port>`. Check the affected sections at mobile and desktop widths. Verify section navigation and keyboard focus when those areas change.
3. For a release check, confirm that the contact link opens a `mailto:` URL for the public address in `company.email`. Treat an unset address as a release blocker.
4. Report which checks passed, failed, or were skipped. Keep deployment separate from verification.

## Architecture

DevHoppers is the single-page website for a software services company, built with React, TypeScript, Vite, and Tailwind CSS 3. Deploy the `dist/` output to a static host; the site has no backend or client-side router.

- `src/App.tsx` renders the fixed CSS backdrop and the page sections in this order: Hero → Services → About → How we work → Products → Contact. The corresponding IDs are `home`, `services`, `about`, `process`, `products`, and `contact`. Keep `#process` as the anchor for How we work.
- Header and footer live in `src/components/SiteChrome.tsx`. The shared `navigation` array in `src/content/company.ts` controls the desktop menu, mobile menu, and footer links. Their order is Home → Services → How we work → Products → Contact → About. Keep every menu link pointed at an existing section ID.
- `Header` shows the inline nav from the `md` breakpoint up and a hamburger button with a slide-down panel below it. The panel closes on link tap, Escape, outside tap, and when the viewport reaches `md`; it sets `aria-expanded`/`aria-controls` and locks body scroll while open. Keep its markup and styles in sync with `--header-h`.
- `src/content/company.ts` is the source of truth for company facts, services, process, products, team, and contact details, including each section's eyebrow, title, serif accent, and description. Content must come from devhoppers.com. Do not invent clients, metrics, testimonials, or product claims. Real team and product imagery lives in `public/team/` and `public/products/`.
- Keep the email address, WhatsApp number and URL, and social profiles under `company` in `src/content/company.ts`. Keep the structured-data email in `index.html` in sync with `company.email`. The Contact form opens a prefilled email draft through `mailto:`. Do not add a form backend without a confirmed endpoint.
- Contact and the footer share `src/components/SocialLinks.tsx`. LinkedIn and Instagram are links. Facebook and X are static icons.

### Theme and layout

- The site is dark by default. Palette tokens live in `tailwind.config.js` (`canvas`, `surface`, `ink`, `muted`, `cobalt`, `brand`, `line`); global styles and component CSS live in `src/index.css`. Keep body copy near-white for contrast on the dark canvas.
- Typography keeps three voices: Georgia (`font-display`) for serif accent phrases, system sans for UI and body, and mono for card/step numbers. Do not add webfonts.
- Sections use `.section-shell`, which fills `calc(100svh - var(--header-h))` and centers content on desktop. `--header-h` is defined in `src/index.css` and changes at the `md` breakpoint (`4.3125rem` on phones, `5.0625rem` from `md` up); keep it in sync with the header's real height and with `scroll-padding-top`. Desktop sections must fit one screen at 1024×768, 1280×800, and 1440×900; on phones content flows naturally and must never clip or overflow horizontally.
- Center the hero heading, description, and CTA row at every width. Below `md`, keep balanced vertical spacing above the copy, between the copy and artwork, and below the artwork. Let the artwork flow below the fold on shorter phones. The 3D scene and poster sit directly on the page backdrop. Keep decorative bleed inside sections that use `overflow-x-clip`.
- The page backdrop is CSS-only (gradients, grid, floating shapes). Do not add a page-wide WebGL canvas.
- Services use a compact 3×2 card grid on desktop. Keep card copy short so the section continues to fit one screen.
- The How we work roadmap follows one vertical path below `lg` and a horizontal row from `lg` up. Connect adjacent markers edge to edge and keep the markers and connectors aligned during the step-label reveal.

### Motion and performance

- `src/components/Reveal.tsx` handles scroll reveals with `up`, `left`, `right`, and `scale` variants and supports `delay` and `className`. It uses the shared IntersectionObserver in `src/lib/inView.ts`; do not create one observer per element. `src/hooks/usePointerTilt.ts` powers card tilt, and `src/lib/motion.ts` exposes `prefersReducedMotion()` and `supportsWebGL()`. Below `768px` the `left`/`right` variants animate vertically instead of sideways so translated content cannot widen the page.
- Respect `prefers-reduced-motion` and keep animations to `opacity`/`transform`. Reveals must stay visible when JavaScript motion is disabled.
- `src/main.tsx` adds the `js` class that gates reveal animations. Keep the default styles visible so content is readable when reveal animations are disabled.
- Reuse the shared `.card-rock` animation in `src/index.css` for floating cards after their scroll reveal. Use `--rock-delay` for staggered timing. The animation pauses on hover where supported or when focus is inside the card, and runs only when reduced motion is off. The hero CTA shares the rocking keyframes, and the hero accent types in a loop with a complete phrase available to screen readers.
- Keep the site light: avoid new heavy dependencies, avoid large `filter: blur()` surfaces (use radial gradients), lazy-load below-the-fold images, and do not add a second WebGL context.
- The hero 3D scene (`src/sections/hero/HeroScene.tsx`) is the only WebGL usage. It is lazy-loaded with `three` and `@react-three/fiber` and deferred roughly 1.2s after mount. `Hero.tsx` mounts it at every screen size with WebGL, no reduced-motion preference, and no Data Saver; the CSS poster (a small brand mark) renders first and remains the fallback. Keep the poster, the reduced-motion path, and the off-screen/tab pause (`active` prop) working.
