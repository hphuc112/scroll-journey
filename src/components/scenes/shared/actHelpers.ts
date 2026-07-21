export const SCRUB = 1;

/** Contextual copy per act — scrubbed in via SplitText. */
export const ACT_COPY = {
  act1: {
    heading: "Genesis",
    sub: "A single point of light waits in the void.",
  },
  act2: {
    heading: "Fracture",
    sub: "The gradient field cracks into shape.",
  },
  act3: {
    heading: "Convergence",
    sub: "Scattered pieces drift back into form.",
  },
  act4: {
    label: "End of journey",
    cta: "Back to portfolio",
  },
} as const;

/** Default ScrollTrigger options shared across acts. */
export function actScrollTrigger(
  trigger: Element | null,
  end: string,
  scrub = SCRUB,
) {
  return {
    trigger,
    start: "top top",
    end,
    scrub,
    pin: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
  };
}
