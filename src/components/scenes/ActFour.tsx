"use client";

import { useEffect, useRef, useMemo } from "react";
import { gsap, SplitText, prefersReducedMotion } from "@/lib/gsap";
import { JOURNEY_HUE, PORTFOLIO_URL, ACT4_HEADING } from "@/lib/journey-tokens";
import { GradientField } from "@/components/scenes/shared/GradientField";
import { Shard } from "@/components/scenes/shared/Shard";
import {
  getDissolvePositions,
  getParticleBurstPositions,
  getShardConfigs,
} from "@/components/scenes/shared/shards";
import { ACT_COPY, actScrollTrigger } from "@/components/scenes/shared/actHelpers";
import { useJourneyMedia } from "@/components/scenes/shared/useJourneyMedia";
import { usePrefersReducedMotion } from "@/components/scenes/shared/usePrefersReducedMotion";

/**
 * Act Four — Dissolve.
 * The Dissolve heading breaks into particles; void reveals a CTA back to the portfolio.
 */
export function ActFour() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingInnerRef = useRef<HTMLSpanElement>(null);
  const headingWrapRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const shapeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { isMobile, pinEnd } = useJourneyMedia();
  const reducedMotion = usePrefersReducedMotion();

  const shards = useMemo(() => getShardConfigs(isMobile), [isMobile]);
  const dissolvePositions = useMemo(
    () => getDissolvePositions(shards.length, isMobile),
    [shards.length, isMobile],
  );
  const burstPositions = useMemo(
    () => getParticleBurstPositions(shards.length),
    [shards.length],
  );

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const split = SplitText.create(headingInnerRef.current, {
        type: "chars",
      });
      const charCount = split.chars.length;
      const charCenter = (charCount - 1) / 2;

      const shapes = shapeRefs.current.filter(Boolean) as HTMLDivElement[];

      gsap.set(shapes, {
        x: (i) => `${dissolvePositions[i].x}vw`,
        y: (i) => `${dissolvePositions[i].y}vh`,
        rotation: (i) => dissolvePositions[i].r,
        scale: (i) => dissolvePositions[i].scale,
        autoAlpha: 0,
        transformOrigin: "50% 50%",
      });
      gsap.set(bgRef.current, {
        "--hue": JOURNEY_HUE.act4Start,
        opacity: 1,
      } as gsap.TweenVars);
      gsap.set(headingWrapRef.current, { opacity: 0, scale: 0.96 });
      gsap.set(linkRef.current, { opacity: 0, y: 24 });
      gsap.set(labelRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: actScrollTrigger(sectionRef.current, pinEnd("act4")),
      });

      tl.to(
        headingWrapRef.current,
        { opacity: 1, scale: 1, duration: 0.25 },
        0,
      ).to({}, { duration: 0.08 }, 0.25);

      tl.to(
        split.chars,
        {
          y: (i) => (i % 2 === 0 ? -36 : 36),
          x: (i) => (i - charCenter) * 12,
          opacity: 0,
          rotation: (i) => (i % 2 === 0 ? -16 : 16),
          stagger: 0.03,
          ease: "power2.in",
          duration: 0.35,
        },
        0.33,
      ).to(
        shapes,
        {
          autoAlpha: 0.8,
          x: (i) => `${burstPositions[i].x}vw`,
          y: (i) => `${burstPositions[i].y}vh`,
          rotation: (i) => burstPositions[i].r,
          scale: (i) => burstPositions[i].scale,
          stagger: 0.018,
          ease: "power3.out",
          duration: 0.35,
        },
        0.35,
      );

      tl.to(
        shapes,
        { autoAlpha: 0, scale: 0, duration: 0.22, stagger: 0.006 },
        0.6,
      )
        .to(bgRef.current, { opacity: 0, duration: 0.28 }, 0.6)
        .to(
          ":root",
          { "--journey-hue": JOURNEY_HUE.act1Start, duration: 0.28 },
          0.6,
        )
        .to(labelRef.current, { opacity: 1, duration: 0.18 }, 0.78)
        .to(linkRef.current, { opacity: 1, y: 0, duration: 0.22 }, 0.82);

      return () => split.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, [dissolvePositions, burstPositions, pinEnd]);

  if (reducedMotion) {
    return (
      <section
        className="relative flex min-h-screen flex-col items-center justify-center bg-(--color-void) px-6 py-24"
        aria-label="Act Four - Dissolve"
      >
        <h1 className="mb-12 text-6xl font-bold tracking-[-0.04em] text-white md:text-8xl">
          {ACT4_HEADING}
        </h1>
        <p className="mb-6 text-sm text-(--color-muted)">{ACT_COPY.act4.label}</p>
        <a
          href={PORTFOLIO_URL}
          className="text-lg text-(--color-foreground) underline underline-offset-4 transition-opacity hover:opacity-80"
        >
          {ACT_COPY.act4.cta}
        </a>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-(--color-void) px-6"
      aria-label="Act Four - Dissolve"
    >
      <GradientField ref={bgRef} hue={JOURNEY_HUE.act4Start} showGrain={false} />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {shards.map((s, i) => (
          <Shard
            key={i}
            config={s}
            ref={(el) => {
              shapeRefs.current[i] = el;
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div ref={headingWrapRef} className="opacity-0">
          <h1
            aria-label={ACT4_HEADING}
            className="text-6xl font-bold tracking-[-0.04em] text-white md:text-8xl lg:text-9xl"
          >
            <span ref={headingInnerRef}>{ACT4_HEADING}</span>
          </h1>
        </div>

        <p ref={labelRef} className="mt-16 text-sm text-(--color-muted) opacity-0">
          {ACT_COPY.act4.label}
        </p>
        <a
          ref={linkRef}
          href={PORTFOLIO_URL}
          className="mt-4 text-lg text-(--color-foreground) underline underline-offset-4 opacity-0 transition-opacity hover:opacity-80"
        >
          {ACT_COPY.act4.cta}
        </a>
      </div>
    </section>
  );
}
