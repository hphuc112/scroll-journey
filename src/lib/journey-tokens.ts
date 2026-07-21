/** Hue keyframes — acts read start/end from here to stay in sync. */
export const JOURNEY_HUE = {
  act1Start: 260,
  act1End: 320,
  act2Start: 320,
  act2End: 285,
  act3Start: 285,
  act3End: 200,
  act4Start: 200,
  act4End: 260,
} as const;

export const PIN_DURATION = {
  act1: { desktop: "+=150%", mobile: "+=120%" },
  act2: { desktop: "+=180%", mobile: "+=140%" },
  act3: { desktop: "+=180%", mobile: "+=130%" },
  act4: { desktop: "+=200%", mobile: "+=150%" },
} as const;

export const PORTFOLIO_URL = "https://tranhoangphucttb.dev";

/** Act 3 & 4 headings — same evocative single-word style as Genesis / Fracture. */
export const ACT3_HEADING = "Convergence";
export const ACT4_HEADING = "Dissolve";

export const GRADIENT_FIELD_STYLE = {
  background:
    "radial-gradient(120% 120% at 50% 50%, hsl(var(--hue) 90% 72%) 0%, hsl(calc(var(--hue) + 18) 85% 58%) 38%, hsl(calc(var(--hue) - 18) 70% 18%) 100%)",
} as const;

export const GRAIN_BG =
  "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIi8+PC9zdmc+')";
