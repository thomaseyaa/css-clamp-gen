import { ScaleStep } from "./scale";

// Modular scale ratios — see https://en.wikipedia.org/wiki/Modular_scale
export const SCALE_RATIOS = {
  "minor-second": 1.067,
  "major-second": 1.125,
  "minor-third": 1.2,
  "major-third": 1.25,
  "perfect-fourth": 1.333,
  "augmented-fourth": 1.414,
  "perfect-fifth": 1.5,
  golden: 1.618,
} as const;

export type ScaleRatio = keyof typeof SCALE_RATIOS;

export interface ModularScaleOptions {
  base: number; // base size in rem at min viewport
  ratio: ScaleRatio | number;
  steps: number; // how many steps above base (e.g. 8)
  belowBase?: number; // optional steps below (e.g. 2)
  fluidFactor?: number; // max viewport size = base * (ratio ** step) * fluidFactor
  fluidRatio?: ScaleRatio | number; // overrides fluidFactor with a second ratio applied at max viewport
}

const DEFAULT_FLUID_FACTOR = 1.25;

// Build a modular scale (e.g. minor-third or golden ratio) where each step is
// fluid between a min size (using `ratio`) and a max size (using `ratio` * `fluidFactor`,
// or a second `fluidRatio` if provided).
export function buildModularScale(options: ModularScaleOptions): ScaleStep[] {
  const {
    base,
    ratio,
    steps,
    belowBase = 0,
    fluidFactor = DEFAULT_FLUID_FACTOR,
    fluidRatio,
  } = options;

  const r = resolveRatio(ratio);
  const fr = fluidRatio !== undefined ? resolveRatio(fluidRatio) : undefined;
  const result: ScaleStep[] = [];

  for (let i = -belowBase; i <= steps; i++) {
    const min = base * Math.pow(r, i);
    const max =
      fr !== undefined ? base * Math.pow(fr, i) : min * fluidFactor;
    result.push({
      name: nameForStep(i),
      min: roundRem(min),
      max: roundRem(max),
    });
  }

  return result;
}

function resolveRatio(r: ScaleRatio | number): number {
  return typeof r === "number" ? r : SCALE_RATIOS[r];
}

function roundRem(v: number): number {
  return Math.round(v * 10000) / 10000;
}

// Names map roughly to Tailwind text utilities for steps -2..10.
const STEP_NAMES: Record<number, string> = {
  [-2]: "xs",
  [-1]: "sm",
  0: "base",
  1: "lg",
  2: "xl",
  3: "2xl",
  4: "3xl",
  5: "4xl",
  6: "5xl",
  7: "6xl",
  8: "7xl",
  9: "8xl",
  10: "9xl",
};

function nameForStep(i: number): string {
  if (i in STEP_NAMES) {
    return STEP_NAMES[i];
  }
  return i >= 0 ? `step+${i}` : `step${i}`;
}
