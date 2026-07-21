"use client";

import { forwardRef } from "react";
import type { ShardConfig } from "./shards";

type ShardProps = {
  config: ShardConfig;
  className?: string;
  style?: React.CSSProperties;
};

export const Shard = forwardRef<HTMLDivElement, ShardProps>(
  function Shard({ config, className = "", style }, ref) {
    const { type, size, hue } = config;

    return (
      <div
        ref={ref}
        className={`absolute will-change-transform [-webkit-backface-visibility:hidden] ${className}`}
        style={{
          ...style,
          width: size,
          height: size,
          background: `hsl(calc(var(--hue) + ${hue}) 88% 66%)`,
          borderRadius:
            type === "circle"
              ? "9999px"
              : type === "square" || type === "diamond"
                ? "12px"
                : "0",
          clipPath:
            type === "tri"
              ? "polygon(50% 0%, 0% 100%, 100% 100%)"
              : undefined,
          transform: type === "diamond" ? "rotate(45deg)" : undefined,
          boxShadow: "0 12px 40px hsla(var(--hue), 80%, 10%, 0.25)",
        }}
      />
    );
  },
);
