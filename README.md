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
- `src/components/providers/SmoothScroll.tsx` — creates the Lenis instance
  and drives it from GSAP's ticker (rather than Lenis's own rAF), so Lenis
  and ScrollTrigger always agree on scroll position on the same frame. Bails
  out entirely if the user has `prefers-reduced-motion` set.
- `src/components/scenes/*` — one component per "act". Each act is a pinned
  section with a `scrub`-linked GSAP timeline. `ActOne` shows tweening the
  global `--journey-*` CSS custom properties (color) + a shape transform.
  `ActTwo` shows a scrubbed `SplitText` reveal — the ScrollTrigger version
  of the per-character stagger already used on the portfolio.

## The storyboard (fill this in before building more acts)

Don't start Act 3 until Act 1–2 feel right end-to-end (including on mobile).
For each new act, write one line here first:

1. Act 1 — single point of light → expands into a color field.
2. Act 2 — heading reveals, scrubbed character-by-character.
3. Act 3 — _TBD_
4. Act 4 — _TBD_
5. Closing — dissolve → link back to portfolio.

## Still placeholder / not yet handled

- [ ] Real visual design for Act 1/2 (currently a plain circle + heading)
- [ ] Mobile behavior — scroll-scrubbing can feel worse on touch; consider
      simpler discrete reveals on small viewports instead of forcing the
      same scrub mechanism everywhere
- [ ] `prefers-reduced-motion` fallback currently just **skips** animation
      entirely (native scroll, static state) — decide if you want a lighter
      animated fallback instead of nothing
- [ ] OG image + `metadataBase` once the subdomain is live
- [ ] Its own type/color identity — don't reuse the portfolio's
      cream/sand/taupe/camel tokens; this project's palette is defined in
      `src/app/globals.css` and is meant to be redesigned, not inherited
