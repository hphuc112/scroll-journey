"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText, prefersReducedMotion } from "@/lib/gsap";
import { JOURNEY_HUE } from "@/lib/journey-tokens";
import { GradientField } from "@/components/scenes/shared/GradientField";
import { ACT_COPY, actScrollTrigger } from "@/components/scenes/shared/actHelpers";
import { SceneCaption } from "@/components/scenes/shared/SceneCaption";
import { useJourneyMedia } from "@/components/scenes/shared/useJourneyMedia";
import { usePrefersReducedMotion } from "@/components/scenes/shared/usePrefersReducedMotion";

/**
 * Act One — Genesis.
 * A single point of light expands into a full-screen gradient field.
 */
export function ActOne() {
  const sectionRef = useRef<HTMLElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const { pinEnd } = useJourneyMedia();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const split = SplitText.create(headingRef.current, {
        type: "chars,words",
        mask: "words",
      });

      gsap.set(fieldRef.current, {
        clipPath: "circle(0% at 50% 50%)",
        opacity: 1,
        "--hue": JOURNEY_HUE.act1Start,
      } as gsap.TweenVars);
      gsap.set(glowRef.current, { opacity: 1, filter: "blur(0px)" });
      gsap.set(captionRef.current, { opacity: 0, y: 16 });
      gsap.set(":root", { "--journey-hue": JOURNEY_HUE.act1Start });

      gsap
        .timeline({
          scrollTrigger: actScrollTrigger(
            sectionRef.current,
            pinEnd("act1"),
          ),
          defaults: { ease: "none" },
        })
        .to(
          glowRef.current,
          { opacity: 0, filter: "blur(24px)", duration: 0.4 },
          0.05,
        )
        .to(
          fieldRef.current,
          { clipPath: "circle(150% at 50% 50%)", duration: 0.8 },
          0,
        )
        .to(
          ":root",
          { "--journey-hue": JOURNEY_HUE.act1End, duration: 1 },
          0,
        )
        .to(
          fieldRef.current,
          { "--hue": JOURNEY_HUE.act1End, duration: 1 } as gsap.TweenVars,
          0,
        )
        .from(
          split.chars,
          { yPercent: 100, opacity: 0, stagger: 0.04, duration: 0.35 },
          0.35,
        )
        .to(
          captionRef.current,
          { opacity: 1, y: 0, duration: 0.3 },
          0.45,
        )
        .from(subRef.current, { opacity: 0, y: 12, duration: 0.25 }, 0.5)
        // Fade caption before handoff to Act 2
        .to(captionRef.current, { opacity: 0, y: -12, duration: 0.2 }, 0.88);

      return () => split.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, [pinEnd]);

  if (reducedMotion) {
    return (
      <section
        className="relative flex h-screen items-center justify-center overflow-hidden bg-(--color-void)"
        aria-label="Act One - Genesis"
      >
        <GradientField hue={JOURNEY_HUE.act1End} />
        <SceneCaption
          heading={ACT_COPY.act1.heading}
          sub={ACT_COPY.act1.sub}
        />
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen items-center justify-center overflow-hidden bg-(--color-void)"
      aria-label="Act One - Genesis"
    >
      <GradientField ref={fieldRef} hue={JOURNEY_HUE.act1Start} showGrain={false} />

      <div
        ref={glowRef}
        className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: 1,
          height: 1,
          borderRadius: "50%",
          background: "hsl(280 100% 98%)",
          boxShadow:
            "0 0 20px 8px hsl(280 100% 85% / 0.95), 0 0 48px 16px hsl(280 90% 70% / 0.55), 0 0 80px 28px hsl(280 80% 60% / 0.25)",
        }}
      />

      <div ref={captionRef} className="absolute inset-0 flex items-center justify-center opacity-0">
        <SceneCaption
          heading={ACT_COPY.act1.heading}
          sub={ACT_COPY.act1.sub}
          headingRef={headingRef}
          subRef={subRef}
        />
      </div>
    </section>
  );
}
