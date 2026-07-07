---
tags:
  - frontend
  - product-design
  - gsap
  - image-generation
created: 2026-07-06
updated: 2026-07-06
---

# FIELD NOTES STUDIO Implementation Note

FIELD NOTES STUDIO is a full-theme rebuild of the previous agency prototype. The visual direction is documentary, editorial, and real-life lifestyle: restaurants, local streets, markets, maker hands, paper notes, coffee, and tactile materials.

The project intentionally removes the previous technology direction: no phone mockups, futuristic UI, neon effects, floating interface panels, or abstract dashboard imagery.

## Current Structure

```text
src/components/Header.tsx
src/components/Hero.tsx
src/components/ProofSection.tsx
src/components/CasesSection.tsx
src/components/ApproachSection.tsx
src/components/ServicesSection.tsx
src/components/FieldNotesSection.tsx
src/components/FinalCTASection.tsx
src/components/Footer.tsx
src/components/Preloader.tsx
src/components/SmoothScroll.tsx
src/hooks/useSiteAnimations.ts
src/data.ts
src/styles.css
scripts/generate-assets.mjs
prompts/image-prompts.md
```

## Asset Notes

The main image assets were generated with the built-in Codex `image_gen` tool as editorial contact sheets, cropped into individual WebP files, and optimized with `sharp`.

Generated assets:

- `hero-table.webp`
- `hero-street.webp`
- `hero-notes.webp`
- `hero-hands.webp`
- `case-restaurant-01.webp` through `case-restaurant-03.webp`
- `case-route-01.webp` through `case-route-03.webp`
- `case-maker-01.webp` through `case-maker-03.webp`
- `note-menu.webp`, `note-market.webp`, `note-table.webp`, `note-corner.webp`, `note-coffee.webp`, `note-hands.webp`
- `paper-grain.png`

No source-site images, logos, client materials, or copied brand assets are used.

## Motion

GSAP is kept restrained:

- Hero title lines reveal upward.
- Hero photo collage staggers in.
- Sections fade upward when entering the viewport.
- Metrics count up once.
- Approach rows get a very small horizontal correction on desktop.

Lenis is enabled only for desktop, non-touch, non-reduced-motion environments.

## Verification

Run:

```bash
npm run build
npm run generate:assets
npm run dev
```

Browser QA should check:

- No horizontal overflow on desktop and mobile.
- Hero title remains readable on mobile.
- Mobile menu opens and closes.
- Contact form submits and shows the success message.
- All generated images load.
