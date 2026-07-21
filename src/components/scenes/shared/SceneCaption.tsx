"use client";

type SceneCaptionProps = {
  heading?: string;
  sub?: string;
  headingRef?: React.RefObject<HTMLHeadingElement | null>;
  subRef?: React.RefObject<HTMLParagraphElement | null>;
  className?: string;
  size?: "md" | "lg";
};

export function SceneCaption({
  heading,
  sub,
  headingRef,
  subRef,
  className = "",
  size = "md",
}: SceneCaptionProps) {
  const headingSize =
    size === "lg"
      ? "text-5xl md:text-7xl lg:text-8xl"
      : "text-4xl md:text-6xl lg:text-7xl";

  return (
    <div
      className={`pointer-events-none relative z-10 max-w-3xl px-6 text-center ${className}`}
    >
      {heading && (
        <h2
          ref={headingRef}
          className={`text-balance font-semibold leading-[0.95] tracking-[-0.03em] text-white ${headingSize}`}
        >
          {heading}
        </h2>
      )}
      {sub && (
        <p
          ref={subRef}
          className={`mx-auto text-pretty text-sm leading-6 text-white/70 md:text-base ${heading ? "mt-6 max-w-xl" : "max-w-lg"}`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
