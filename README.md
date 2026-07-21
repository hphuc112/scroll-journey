# scroll-journey

An abstract, scroll-driven visual/motion piece — no plot, just color, shape,
and typography evolving as you scroll. Separate repo/deploy from the main
portfolio; the portfolio just links here.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4 (CSS-first config via `@theme`, no `tailwind.config.js`)
- **Lenis** — smooth-scroll base layer
- **GSAP + ScrollTrigger + SplitText** — the scroll-scrubbed timeline engine
  (100% free as of April 2025, including these plugins, per GreenSock's
  standard license)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## How the wiring fits together

- `src/lib/gsap.ts` — registers GSAP plugins **once**. Always import
  `gsap`/`ScrollTrigger`/`SplitText` from here, not from `"gsap"` directly,
  or you risk double-registration.
- `src/lib/journey-tokens.ts` — shared hue keyframes and pin durations so
  acts hand off without visual jumps.
- `src/components/providers/SmoothScroll.tsx` — creates the Lenis instance
  and drives it from GSAP's ticker (rather than Lenis's own rAF), so Lenis
  and ScrollTrigger always agree on scroll position on the same frame. Bails
  out entirely if the user has `prefers-reduced-motion` set.
- `src/components/scenes/*` — one component per "act". Each act is a pinned
  section with a `scrub`-linked GSAP timeline.

## The storyboard

Hue arc across the journey: **260 → 320 → 285 → 200 → 260**

1. **Act 1 — Genesis:** A single point of light expands into a full-screen gradient field.
2. **Act 2 — Fracture:** The gradient field cracks into geometric shapes that scatter.
3. **Act 3 — Convergence:** Shapes assemble into the **Convergence** heading.
4. **Act 4 — Dissolve:** The **Dissolve** heading breaks into particles; a CTA back to the portfolio reveals.

## Accessibility

- `prefers-reduced-motion`: animations are skipped; each act renders a static
  final-state layout with all copy visible and the portfolio link available.

## Deploy

Preview at [journey.tranhoangphucttb.dev](https://journey.tranhoangphucttb.dev/) (in progress).
