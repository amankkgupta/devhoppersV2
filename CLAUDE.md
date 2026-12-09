# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development

- `npm ci` — install dependencies from the lockfile.
- `npm run dev` — start the Vite development server.
- `npm run lint` — run Oxlint.
- `npm run build` — type-check with `tsc -b` and generate the static site in `dist/`.
- `npm run preview` — serve the production build locally after building.

There is no configured test runner. Use lint, the production build, and browser checks for verification. Use `/verify-site` for the project checklist.

## Architecture

DevHoppers is a single-page marketing site built with React, TypeScript, Vite, and Tailwind CSS 3. Deploy the `dist/` output to a static host; the site has no backend or client-side router.

- `src/App.tsx` composes the page sections under `src/sections/`, with header and footer in `src/components/SiteChrome.tsx`. Navigation uses section anchors; keep the IDs in sync with `navigation` in `src/content/company.ts`.
- `src/content/company.ts` holds service copy and contact configuration. The contact section shows its email link only when `company.email` is set to a confirmed public address. Use devhoppers.com as the source for company facts, not as a design reference. Do not add unverified client or performance claims.
- Shared colors and fonts live in `tailwind.config.js`; `src/index.css` contains the Tailwind entry directives, common layout classes, and global focus styles.
