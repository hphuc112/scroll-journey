"use client";

import { useEffect, useRef, useMemo } from "react";
import { gsap, SplitText, prefersReducedMotion } from "@/lib/gsap";
import { JOURNEY_HUE } from "@/lib/journey-tokens";
import { GradientField } from "@/components/scenes/shared/GradientField";
import { Shard } from "@/components/scenes/shared/Shard";
import {
  getScatteredPositions,
  getShardConfigs,
} from "@/components/scenes/shared/shards";
import { ACT_COPY, actScrollTrigger } from "@/components/scenes/shared/actHelpers";
import { SceneCaption } from "@/components/scenes/shared/SceneCaption";
import { useJourneyMedia } from "@/components/scenes/shared/useJourneyMedia";
import { usePrefersReducedMotion } from "@/components/scenes/shared/usePrefersReducedMotion";

/**
 * Act Two — Fracture.
 * The gradient field cracks into geometric shapes that scatter on scroll.
 */
export function ActTwo() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const shapeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { isMobile, pinEnd } = useJourneyMedia();
  const reducedMotion = usePrefersReducedMotion();

  const shards = useMemo(() => getShardConfigs(isMobile), [isMobile]);
  const scattered = useMemo(() => getScatteredPositions(shards), [shards]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const split = SplitText.create(headingRef.current, {
        type: "chars,words",
        mask: "words",
      });

      const shapes = shapeRefs.current.filter(Boolean) as HTMLDivElement[];

      gsap.set(shapes, {
        x: "0vw",
        y: "0vh",
        scale: 0.3,
        rotation: 0,
        autoAlpha: 0,
        transformOrigin: "50% 50%",
      });
      gsap.set(bgRef.current, {
        "--hue": JOURNEY_HUE.act2Start,
        opacity: 1,
      } as gsap.TweenVars);
      gsap.set(captionRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: actScrollTrigger(sectionRef.current, pinEnd("act2")),
      });

      // 0–20%: hold field (matches Act 1 end hue)
      tl.to({}, { duration: 0.2 }, 0);

      // 20–35%: caption reveals
      tl.from(
        split.chars,
        { yPercent: 110, opacity: 0, stagger: 0.03, duration: 0.2 },
        0.2,
      )
        .to(captionRef.current, { opacity: 1, duration: 0.15 }, 0.2)
        .from(subRef.current, { opacity: 0, y: 16, duration: 0.15 }, 0.28);

      // 35–80%: fracture
      tl.to(
        bgRef.current,
        { "--hue": JOURNEY_HUE.act2End, duration: 0.45 } as gsap.TweenVars,
        0.35,
      ).to(
        shapes,
        {
          autoAlpha: 1,
          scale: 1,
          x: (i) => `${shards[i].x}vw`,
          y: (i) => `${shards[i].y}vh`,
          rotation: (i) => shards[i].r,
          stagger: { amount: 0.4, from: "center", grid: "auto" },
          ease: "power3.out",
          duration: 0.45,
        },
        0.35,
      );

      // 80–100%: settle + fade caption for Act 3 handoff
      tl.to(
        shapes,
        {
          x: (i) => `${scattered[i].x}vw`,
          y: (i) => `${scattered[i].y}vh`,
          rotation: (i) => scattered[i].r,
          scale: (i) => scattered[i].scale,
          duration: 0.2,
          stagger: 0.012,
        },
        0.8,
      )
        .to(captionRef.current, { opacity: 0, duration: 0.15 }, 0.85)
        .to(
          bgRef.current,
          { "--hue": JOURNEY_HUE.act3Start, duration: 0.15 } as gsap.TweenVars,
          0.88,
        );

      return () => split.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, [shards, scattered, pinEnd]);

  if (reducedMotion) {
    return (
      <section
        className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-(--color-void)"
        aria-label="Act Two - Fracture"
      >
        <GradientField hue={JOURNEY_HUE.act2End} />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {shards.map((s, i) => (
            <Shard
              key={i}
              config={s}
              style={{
                transform: `translate(${scattered[i].x}vw, ${scattered[i].y}vh) rotate(${scattered[i].r}deg) scale(${scattered[i].scale})`,
              }}
            />
          ))}
        </div>
        <SceneCaption
          heading={ACT_COPY.act2.heading}
          sub={ACT_COPY.act2.sub}
        />
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-(--color-void)"
      aria-label="Act Two - Fracture"
    >
      <GradientField ref={bgRef} hue={JOURNEY_HUE.act2Start} />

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
          heading={ACT_COPY.act2.heading}
          sub={ACT_COPY.act2.sub}
          headingRef={headingRef}
          subRef={subRef}
        />
      </div>
    </section>
  );
}
