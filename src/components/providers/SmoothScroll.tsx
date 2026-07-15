"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Respect the OS-level setting: skip Lenis entirely and fall back to
    // native scroll. Scenes should also check prefersReducedMotion() before
    // registering any ScrollTrigger-scrubbed timeline.
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      autoRaf: false, // we drive the raf loop ourselves, from GSAP's ticker
    });

    // Every time Lenis moves the virtual scroll position, tell ScrollTrigger
    // to recompute so pinned/scrubbed timelines stay in sync.
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis from GSAP's ticker (instead of Lenis's own rAF) so both
    // update on the exact same frame — this is the part that avoids the
    // "smooth scroll and animation feel slightly out of sync" bug.
    const update = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
