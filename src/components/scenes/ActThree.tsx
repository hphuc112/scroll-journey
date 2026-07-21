"use client";

import { useEffect, useRef, useMemo } from "react";
import { gsap, SplitText, prefersReducedMotion } from "@/lib/gsap";
import { JOURNEY_HUE, ACT3_HEADING } from "@/lib/journey-tokens";
import { GradientField } from "@/components/scenes/shared/GradientField";
import { Shard } from "@/components/scenes/shared/Shard";
import {
  getConvergencePositions,
  getScatteredPositions,
  getShardConfigs,
} from "@/components/scenes/shared/shards";
import { ACT_COPY, actScrollTrigger } from "@/components/scenes/shared/actHelpers";
import { SceneCaption } from "@/components/scenes/shared/SceneCaption";
import { useJourneyMedia } from "@/components/scenes/shared/useJourneyMedia";
import { usePrefersReducedMotion } from "@/components/scenes/shared/usePrefersReducedMotion";

/**
 * Act Three — Convergence.
 * Scattered shapes assemble into the Convergence heading.
 */
export function ActThree() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const shapeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { isMobile, pinEnd } = useJourneyMedia();
  const reducedMotion = usePrefersReducedMotion();

  const shards = useMemo(() => getShardConfigs(isMobile), [isMobile]);
  const scattered = useMemo(() => getScatteredPositions(shards), [shards]);
  const convergencePositions = useMemo(
    () => getConvergencePositions(shards.length, isMobile),
    [shards.length, isMobile],
  );

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const split = SplitText.create(headingRef.current, {
        type: "chars,words",
        mask: "words",
      });

      const shapes = shapeRefs.current.filter(Boolean) as HTMLDivElement[];

      gsap.set(shapes, {
        x: (i) => `${scattered[i].x}vw`,
        y: (i) => `${scattered[i].y}vh`,
        rotation: (i) => scattered[i].r,
        scale: (i) => scattered[i].scale,
        autoAlpha: 0.9,
        transformOrigin: "50% 50%",
      });
      gsap.set(bgRef.current, {
        "--hue": JOURNEY_HUE.act3Start,
        opacity: 1,
      } as gsap.TweenVars);
      gsap.set(captionRef.current, { opacity: 0, scale: 0.94 });
      gsap.set(subRef.current, { opacity: 0, y: 12 });

      const tl = gsap.timeline({
        scrollTrigger: actScrollTrigger(sectionRef.current, pinEnd("act3")),
      });

      tl.to(
        shapes,
        {
          x: (i) => `${convergencePositions[i].x}vw`,
          y: (i) => `${convergencePositions[i].y}vh`,
          rotation: (i) => convergencePositions[i].r,
          scale: (i) => convergencePositions[i].scale,
          ease: "power2.inOut",
          duration: 0.5,
          stagger: 0.01,
        },
        0,
      ).to(
        bgRef.current,
        { "--hue": JOURNEY_HUE.act3End, duration: 0.4 } as gsap.TweenVars,
        0.15,
      );

      tl.to(
        shapes,
        {
          autoAlpha: 0,
          scale: (i) => convergencePositions[i].scale * 0.35,
          duration: 0.25,
          stagger: 0.006,
        },
        0.5,
      )
        .to(captionRef.current, { opacity: 1, scale: 1, duration: 0.25 }, 0.55)
        .from(
          split.chars,
          { yPercent: 100, opacity: 0, stagger: 0.025, duration: 0.2 },
          0.55,
        )
        .to(subRef.current, { opacity: 1, y: 0, duration: 0.2 }, 0.62);

      tl.to({}, { duration: 0.12 }, 0.75)
        .to(captionRef.current, { opacity: 0, scale: 0.96, duration: 0.13 }, 0.87)
        .to(
          bgRef.current,
          { "--hue": JOURNEY_HUE.act4Start, duration: 0.13 } as gsap.TweenVars,
          0.87,
        );

      return () => split.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, [scattered, convergencePositions, pinEnd]);

  if (reducedMotion) {
    return (
      <section
        className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-(--color-void) px-6"
        aria-label="Act Three - Convergence"
      >
        <GradientField hue={JOURNEY_HUE.act3End} />
        <SceneCaption
          heading={ACT3_HEADING}
          sub={ACT_COPY.act3.sub}
          size="lg"
        />
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-(--color-void) px-6"
      aria-label="Act Three - Convergence"
    >
      <GradientField ref={bgRef} hue={JOURNEY_HUE.act3Start} />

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

      <div
        ref={captionRef}
        className="absolute inset-0 flex items-center justify-center opacity-0"
      >
        <SceneCaption
          heading={ACT3_HEADING}
          sub={ACT_COPY.act3.sub}
          headingRef={headingRef}
          subRef={subRef}
          size="lg"
        />
      </div>
    </section>
  );
}
