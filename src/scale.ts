import { generateClamp } from "./clamp";

export interface ScaleStep {
  name: string;
  min: number;
  max: number;
}

export interface ScaleOptions {
  steps: ScaleStep[];
  unit?: "rem" | "px";
  minViewport?: number;
  maxViewport?: number;
  rootFontSize?: number;
}

export type Scale = Record<string, string>;

export function buildScale(options: ScaleOptions): Scale {
  const {
    steps,
    unit = "rem",
    minViewport = 320,
    maxViewport = 1280,
    rootFontSize = 16,
  } = options;

  const scale: Scale = {};
  for (const step of steps) {
    scale[step.name] = generateClamp({
      minSize: step.min,
      maxSize: step.max,
      unit,
      minViewport,
      maxViewport,
      rootFontSize,
    });
  }
  return scale;
}
