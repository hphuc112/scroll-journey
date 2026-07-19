"use client";

import { useEffect, useRef, useMemo } from "react";
import {
  gsap,
  ScrollTrigger,
  SplitText,
  prefersReducedMotion,
} from "@/lib/gsap";

/**
 * Act Two — The gradient fractures.
 * Story: Act One ends on a full gradient field.
 * Act Two: that field holds for a beat, then cracks into
 * independent geometric shards that scatter as you scrub.
 */
export function ActTwo() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const shapeRefs = useRef<(HTMLDivElement | null)[]>([]);

  // fixed layout - deterministic so SSR matches
  const shards = useMemo(
    () => [
      { type: "circle", x: -32, y: -22, r: -18, size: 88, hue: 0 },
      { type: "square", x: 28, y: -28, r: 14, size: 72, hue: 18 },
      { type: "tri", x: -18, y: 26, r: -8, size: 84, hue: -14 },
      { type: "square", x: 35, y: 18, r: 22, size: 56, hue: 28 },
      { type: "circle", x: -8, y: -35, r: -12, size: 44, hue: 8 },
      { type: "diamond", x: 12, y: 32, r: 35, size: 64, hue: -22 },
      { type: "circle", x: -42, y: 8, r: -25, size: 52, hue: 12 },
      { type: "tri", x: 42, y: -6, r: 16, size: 68, hue: 32 },
      { type: "square", x: -22, y: 6, r: -6, size: 36, hue: -8 },
      { type: "circle", x: 6, y: -8, r: 6, size: 28, hue: 20 },
      { type: "diamond", x: -35, y: 32, r: -30, size: 48, hue: -18 },
      { type: "tri", x: 22, y: 6, r: 8, size: 40, hue: 24 },
      { type: "square", x: 0, y: 38, r: 12, size: 32, hue: 5 },
      { type: "circle", x: 38, y: 34, r: -14, size: 36, hue: -5 },
    ],
    [],
  );

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const split = SplitText.create(headingRef.current, {
        type: "chars, words",
        mask: "words",
      });

      const shapes = shapeRefs.current.filter(Boolean) as HTMLDivElement[];

      // initial - stacked in center, invisible
      gsap.set(shapes, {
        x: "0vw",
        y: "0vh",
        scale: 0.3,
        rotation: 0,
        autoAlpha: 0,
        transformOrigin: "50% 50%",
      });
      gsap.set(bgRef.current, { "--hue": 228 } as any);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      // 0% - 35% : text reveals (your portfolio stagger, but scrubbed)
      tl.from(
        split.chars,
        {
          yPercent: 120,
          opacity: 0,
          stagger: 0.025,
          ease: "none",
        },
        0,
      ).from(
        subRef.current,
        {
          y: 24,
          opacity: 0,
          ease: "none",
        },
        0.15,
      );

      // 15% - 70% : gradient fractures - hue shift + shards burst out
      tl.to(
        bgRef.current,
        {
          // @ts-ignore
          "--hue": 285,
          ease: "none",
          duration: 1,
        },
        0.15,
      ).to(
        shapes,
        {
          autoAlpha: 1,
          scale: 1,
          x: (i) => `${shards[i].x}vw`,
          y: (i) => `${shards[i].y}vh`,
          rotation: (i) => shards[i].r,
          stagger: {
            amount: 0.5,
            from: "center",
            grid: "auto",
          },
          ease: "power3.out",
          duration: 1,
        },
        0.15,
      );

      // 70% - 100% : settle + subtle drift
      tl.to(
        shapes,
        {
          x: (i) => `${shards[i].x * 1.08}vw`,
          y: (i) => `${shards[i].y * 1.08}vh`,
          rotation: (i) => shards[i].r * 1.4,
          scale: (i) => (i % 3 === 0 ? 1.08 : 0.96),
          ease: "none",
          duration: 0.8,
          stagger: 0.02,
        },
        0.7,
      ).to(
        bgRef.current,
        {
          opacity: 0.9,
          ease: "none",
          duration: 0.5,
        },
        0.7,
      );

      return () => split.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, [shards]);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#0a0a0f] px-6"
      aria-label="Act Two - Fracture"
    >
      {/* generative gradient field - inherits from Act One */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={
          {
            ["--hue" as any]: 228,
            background:
              "radial-gradient(120% 120% at 50% 50%, hsl(var(--hue) 90% 72%) 0%, hsl(calc(var(--hue) + 18) 85% 58%) 38%, hsl(calc(var(--hue) - 18) 70% 18%) 100%)",
          } as React.CSSProperties
        }
      />

      {/* grain */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-soft-light [background-image:url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIi8+PC9zdmc+')] " />

      {/* shards */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {shards.map((s, i) => (
          <div
            key={i}
            ref={(el) => {
              shapeRefs.current[i] = el;
            }}
            className="absolute will-change-transform"
            style={{
              width: s.size,
              height: s.size,
              background: `hsl(calc(var(--hue) + ${s.hue}) 88% 66%)`,
              borderRadius:
                s.type === "circle"
                  ? "9999px"
                  : s.type === "square"
                    ? "12px"
                    : s.type === "diamond"
                      ? "12px"
                      : "0",
              clipPath:
                s.type === "tri"
                  ? "polygon(50% 0%, 0% 100%, 100% 100%)"
                  : undefined,
              transform: s.type === "diamond" ? "rotate(45deg)" : undefined,
              boxShadow: "0 12px 40px hsla(var(--hue), 80%, 10%, 0.25)",
            }}
          />
        ))}
      </div>

      {/* copy - pinned in center */}
      <div className="relative z-10 max-w-3xl text-center">
        <h2
          ref={headingRef}
          className="text-balance text-center text-4xl font-semibold leading-[0.95] tracking-[-0.03em] text-white md:text-6xl lg:text-"
        >
          The gradient fractures.
        </h2>
        <p
          ref={subRef}
          className="mx-auto mt-6 max-w-xl text-pretty text-sm leading-6 text-white/70 md:text-base"
        >
          In progress
        </p>
      </div>
    </section>
  );
}
