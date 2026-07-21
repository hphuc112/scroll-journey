"use client";

import { forwardRef } from "react";
import { GRADIENT_FIELD_STYLE, GRAIN_BG } from "@/lib/journey-tokens";

type GradientFieldProps = {
  hue: number;
  className?: string;
  showGrain?: boolean;
};

export const GradientField = forwardRef<HTMLDivElement, GradientFieldProps>(
  function GradientField(
    { hue, className = "", showGrain = true },
    ref,
  ) {
    return (
      <>
        <div
          ref={ref}
          className={`absolute inset-0 ${className}`}
          style={
            {
              ["--hue" as string]: hue,
              ...GRADIENT_FIELD_STYLE,
            } as React.CSSProperties
          }
        />
        {showGrain && (
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-soft-light"
            style={{ backgroundImage: GRAIN_BG }}
          />
        )}
      </>
    );
  },
);
