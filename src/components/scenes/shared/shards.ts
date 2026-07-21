export type ShardType = "circle" | "square" | "tri" | "diamond";

export type ShardConfig = {
  type: ShardType;
  x: number;
  y: number;
  r: number;
  size: number;
  hue: number;
};

const BASE_SHARDS: ShardConfig[] = [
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
];

/** Act 2 end positions (with drift multiplier applied). */
export function getScatteredPositions(shards: ShardConfig[]) {
  return shards.map((s, i) => ({
    x: s.x * 1.08,
    y: s.y * 1.08,
    r: s.r * 1.4,
    scale: i % 3 === 0 ? 1.08 : 0.96,
  }));
}

/** Shard targets clustered around the "Convergence" heading. */
const CONVERGENCE_TARGETS = [
  { x: -16, y: -2.5, r: -12 },
  { x: -14.5, y: 2.8, r: 18 },
  { x: -13, y: 0, r: 0 },
  { x: -10.5, y: -2, r: 10 },
  { x: -8.5, y: 2.2, r: -8 },
  { x: -6, y: 0, r: 14 },
  { x: -3.5, y: -2.2, r: -14 },
  { x: -1, y: 2, r: 12 },
  { x: 1.5, y: 0, r: -6 },
  { x: 4, y: -2.8, r: 22 },
  { x: 6.5, y: 2.5, r: -16 },
  { x: 9, y: 0, r: 8 },
  { x: 12, y: -4, r: -20 },
  { x: 14.5, y: 4, r: 20 },
];

/** Shard targets clustered around the "Dissolve" heading. */
const DISSOLVE_TARGETS = [
  { x: -12, y: -2.5, r: -12 },
  { x: -10.5, y: 2.8, r: 18 },
  { x: -9, y: 0, r: 0 },
  { x: -6.5, y: -2, r: 10 },
  { x: -4.5, y: 2.2, r: -8 },
  { x: -2.5, y: 0, r: 14 },
  { x: 0.5, y: -2.2, r: -14 },
  { x: 3, y: 2, r: 12 },
  { x: 5.5, y: 0, r: -6 },
  { x: 7.5, y: -2.8, r: 22 },
  { x: 9, y: 2.5, r: -16 },
  { x: 11, y: 0, r: 8 },
  { x: -1, y: -4.5, r: -20 },
  { x: 1, y: 4.5, r: 20 },
];

function mapTargets(
  targets: typeof CONVERGENCE_TARGETS,
  count: number,
  isMobile: boolean,
) {
  const scale = isMobile ? 0.62 : 1;

  return targets.slice(0, count).map((t, i) => ({
    x: t.x * scale,
    y: t.y * scale,
    r: t.r,
    scale: i % 4 === 0 ? 0.72 : 0.58,
  }));
}

export function getConvergencePositions(count: number, isMobile: boolean) {
  return mapTargets(CONVERGENCE_TARGETS, count, isMobile);
}

export function getDissolvePositions(count: number, isMobile: boolean) {
  return mapTargets(DISSOLVE_TARGETS, count, isMobile);
}

/** Particle burst directions for Act 4 dissolve. */
export function getParticleBurstPositions(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + 0.3;
    const dist = 28 + (i % 5) * 8;
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      r: (angle * 180) / Math.PI + (i % 2 === 0 ? 45 : -45),
      scale: 0.2 + (i % 3) * 0.08,
    };
  });
}

export function getShardConfigs(isMobile: boolean): ShardConfig[] {
  if (!isMobile) return BASE_SHARDS;

  return BASE_SHARDS.map((s) => ({
    ...s,
    x: s.x * 0.75,
    y: s.y * 0.75,
    size: Math.round(s.size * 0.72),
  }));
}
