"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * Act One — proof-of-concept scene.
 *
 * Scrubs --journey-hue on :root and rotates/scales a shape, both tied to
 * scroll position via a pinned ScrollTrigger. Replace the actual visuals;
 * keep the wiring pattern (context + cleanup + scrub timeline).
 */
export function ActOne() {
  const sectionRef = useRef<HTMLElement>(null);
  const shapeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=150%",
            scrub: 1,
            pin: true,
            // markers: true, // uncomment while tuning locally
          },
          defaults: { ease: "none" },
        })
        .to(":root", { "--journey-hue": 320 })
        .to(shapeRef.current, { rotate: 180, scale: 1.6 }, "<");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen items-center justify-center overflow-hidden"
    >
      <div
        ref={shapeRef}
        className="h-40 w-40 rounded-full"
        style={{ background: "var(--journey-accent)" }}
      />
    </section>
  );
}
