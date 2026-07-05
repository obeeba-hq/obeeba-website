# obeeba Marketing Site — Plan

A multi-route marketing site that explains obeeba (AI room-scanning + shoppable furniture), showcases the app, shares traction, and captures demo signups.

## Design direction

- **Palette**: Brand orange `#E35336` as primary accent on warm off-white `#FBF7F2` with deep charcoal `#1A1613` text. Secondary warm sand `#F0E6DA` for section contrast. Subtle orange glow gradient for hero.
- **Typography**: "Rounded gothic" — Bricolage Grotesque or Rubik for display (rounded, geometric), Nunito for body. Loaded via `@fontsource` packages.
- **Feel**: Warm, physical, confident — furniture-showroom-meets-AI-lab. Generous whitespace, oversized display type, soft radii (rounded-2xl/3xl), subtle motion.
- **Layout**: Full-width stacked sections, single-column reading rhythm, edge-to-edge imagery.

## Routes

```
src/routes/
  __root.tsx        header (logo + nav) + footer + shared meta
  index.tsx         landing (hero, what we do, app preview, traction, demo CTA)
  about.tsx         mission, story, team placeholder
  app.tsx           app walkthrough + TestFlight CTA
  partners.tsx      manufacturer partners / 15 LOIs traction page
  demo.tsx          demo signup form
```

Each route sets its own `head()` title/description/og.

## Sections on `/` (full-width, stacked)

1. **Hero** — Oversized headline "Design the room. Buy the room." Sub: bridge between consumers and furniture manufacturers. Two CTAs: "Try on TestFlight" (→ https://testflight.apple.com/join/yzxSMST4) + "Request a demo".
2. **What obeeba does** — 3-step visual: Scan room → Edit & AI-generate designs → Shop real furniture.
3. **App preview** — Phone mockup + feature bullets (3D scan, free-form edit, generative suggestions, shoppable items).
4. **Traction** — Big stat block: "15 LOIs from partner manufacturers," "Live on TestFlight," "Early access open." Plus stage/milestone list.
5. **For manufacturers** — Short pitch + link to /partners.
6. **Demo signup** — Inline email + name form (posts to a server function that stores in-memory / logs; or mailto fallback to irene.tang@obeeba.com). Zod-validated.
7. **Footer** — Contact `irene.tang@obeeba.com`, TestFlight link, nav.

## Demo signup handling

Simple `createServerFn` that validates with Zod and, without Lovable Cloud, logs the submission server-side and returns success. Note in plan: without backend, submissions aren't persisted — if the user wants storage, we enable Lovable Cloud in a follow-up. For now, form also sends a `mailto:irene.tang@obeeba.com` prefilled fallback so no lead is lost.

## Assets

Generate 3 images with `imagegen`:
- Hero: warm modern living room with subtle AR scan overlay (orange accent).
- App screen mockup: phone showing 3D room model.
- Manufacturer/partners collage or warm workshop shot.

## Tech notes

- Tailwind v4 tokens in `src/styles.css` under `@theme` (`--color-brand: #E35336`, etc.).
- Fonts via `@fontsource/bricolage-grotesque` + `@fontsource/nunito`, imported in `src/start.ts` (client entry).
- Update `__root.tsx` meta to real obeeba title/description/OG.
- Semantic HTML, single H1 per route, alt text, responsive.

## Out of scope (ask before adding)

- Persistent lead storage (needs Lovable Cloud).
- Actual manufacturer logos (need user to provide; use tasteful text list for now).
- Analytics, blog, auth.
