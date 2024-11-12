import { ScaleStep } from "./scale";

// Tailwind-style text utility scale (xs → 9xl) expressed as fluid ranges in rem.
// Mins are conservative (smaller side at 320px viewport) and maxes scale up at
// 1280px viewport. Values picked to feel like a slightly-amplified tailwind
// default scale.
export const TAILWIND_TYPOGRAPHY: ScaleStep[] = [
  { name: "xs", min: 0.6875, max: 0.75 },
  { name: "sm", min: 0.8125, max: 0.875 },
  { name: "base", min: 0.9375, max: 1 },
  { name: "lg", min: 1.0625, max: 1.125 },
  { name: "xl", min: 1.1875, max: 1.25 },
  { name: "2xl", min: 1.375, max: 1.5 },
  { name: "3xl", min: 1.625, max: 1.875 },
  { name: "4xl", min: 2, max: 2.25 },
  { name: "5xl", min: 2.5, max: 3 },
  { name: "6xl", min: 3.25, max: 3.75 },
  { name: "7xl", min: 4, max: 4.5 },
  { name: "8xl", min: 5, max: 6 },
  { name: "9xl", min: 6.5, max: 8 },
];
