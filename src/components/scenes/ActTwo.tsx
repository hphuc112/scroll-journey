"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, SplitText, prefersReducedMotion } from "@/lib/gsap";

/**
 * Act Two — proof-of-concept scene.
 *
 * Scroll-scrubbed SplitText reveal: the character stagger you already use
 * in Motion on the portfolio, done here as a scrub instead of an on-mount
 * entrance, so it's tied to scroll position rather than a fixed timeline.
 */
export function ActTwo() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const split = SplitText.create(headingRef.current, { type: "chars" });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=100%",
            scrub: 1,
            pin: true,
          },
        })
        .from(split.chars, {
          opacity: 0,
          yPercent: 100,
          stagger: 0.05,
          ease: "none",
        });

      return () => split.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen items-center justify-center px-6"
    >
      <h2
        ref={headingRef}
        className="max-w-3xl text-center text-4xl font-semibold md:text-6xl"
      >
        Replace this with your act two line
      </h2>
    </section>
  );
}
