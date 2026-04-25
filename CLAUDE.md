# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # install deps
npm run dev       # Next dev server at http://localhost:3000
npm run build     # production build
npm run start     # serve production build
```

No lint or test scripts are configured; type-checking happens via `next build` (strict TS).

## Architecture

Minimalist agency/studio site (Next.js App Router + TS + Tailwind) that mirrors Makemore's design. The content model is intentionally tiny — the whole site is driven by two data files.

### Content is data-driven, not CMS-driven
- `data/agency.ts` — single object with agency name, email, phone, address, booking/maps URLs. Consumed by `app/layout.tsx` (metadata title) and the contact page.
- `data/cases.ts` — array of `Case` objects (`slug`, `client`, `tagline`, `cover`). Every case **must** have a `cover` URL: the card IS the image, so a missing cover breaks the visual grid.
- To rebrand for a new client: edit these two files + swap the SVG in `components/LogoM.tsx` + change `colors.accent` in `tailwind.config.ts`.

### Routing
- `/` → `redirect("/work")` — portfolio is the landing page (Makemore convention).
- `/work` — 2-col grid of `CaseCard`s (aspect-ratio locked: `4/3` mobile, `3/2` desktop). Keep the grid uniform; resist variations in card size.
- `/work/[slug]` — individual case page.
- `/contact` — 5 centered info cards, heavy whitespace.

### CaseCard hover/touch behavior (critical detail)
`components/CaseCard.tsx` is a client component specifically to handle mobile. CSS in `app/globals.css` applies the overlay on `:hover`, `:focus-visible`, `:active`, **and** `.is-touched`. On `onTouchStart` the component sets `is-touched` for 2.2s before the link navigates, so mobile users see the client name/tagline once before follow-through. Don't convert this to a server component or remove the touch timer — hover-only reveals disappear on mobile.

### Design system constraints (from README)
- Pure black background (`#000`), white text, single accent color (`#1F5BFF`) for active nav state only.
- One font family: Inter (loaded from Google Fonts in `globals.css`).
- No grain, marquees, large CTAs, or heavy footer. Text appears on image hover/touch — not statically under cards.
- `NavPill` is a fixed floating pill (top-center, z-50). Active-link logic: `/work` is also active when `pathname === "/"` (because `/` redirects there).

### Tailwind tokens
Custom colors in `tailwind.config.ts`: `bg`, `surface`, `line`, `ink`, `muted`, `accent`. Prefer these over raw hex values to keep the palette centralized.

### Images
`next.config.mjs` allows `images.unsplash.com` and `res.cloudinary.com` as remote patterns. New image hosts must be added there or `next/image` will reject them.

### Path alias
`@/*` maps to project root (see `tsconfig.json`). Use `@/data/...`, `@/components/...` — no relative imports across top-level folders.
