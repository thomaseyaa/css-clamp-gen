#!/usr/bin/env node

import { generateClamp } from "./index";
import { buildScale } from "./scale";
import { TAILWIND_TYPOGRAPHY } from "./typography";
import { toTailwindConfig } from "./output/tailwind";

const args = process.argv.slice(2);

function help(): void {
  console.log(`
  css-clamp-gen - Generate CSS clamp() for fluid typography/spacing

  Usage:
    css-clamp-gen <min> <max> [options]
    css-clamp-gen --scale <preset> [options]

  Options:
    --px               Input values are in px (default: rem)
    --min-vp <value>   Min viewport in px (default: 320)
    --max-vp <value>   Max viewport in px (default: 1280)
    --root <value>     Root font size in px (default: 16)
    --scale <preset>   Generate a full scale ("tailwind")
    --format <fmt>     Output format: clamp | tailwind (default: clamp)
    --theme <key>      Tailwind theme key (default: fontSize)

  Examples:
    css-clamp-gen 1 2
    css-clamp-gen 16 32 --px
    css-clamp-gen --scale tailwind
    css-clamp-gen --scale tailwind --format tailwind
    css-clamp-gen --scale tailwind --format tailwind --theme spacing
  `);
}

function getFlag(name: string): string | undefined {
  const idx = args.indexOf(name);
  if (idx === -1 || idx === args.length - 1) return undefined;
  return args[idx + 1];
}

if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
  help();
  process.exit(args.includes("--help") || args.includes("-h") ? 0 : 1);
}

const format = (getFlag("--format") ?? "clamp") as "clamp" | "tailwind";
if (format !== "clamp" && format !== "tailwind") {
  console.error(`  Error: unknown format "${format}"`);
  process.exit(1);
}

const scaleArg = getFlag("--scale");
const minViewport = parseInt(getFlag("--min-vp") ?? "320");
const maxViewport = parseInt(getFlag("--max-vp") ?? "1280");

if (scaleArg) {
  if (scaleArg !== "tailwind") {
    console.error(`  Error: unknown scale preset "${scaleArg}"`);
    process.exit(1);
  }

  const scale = buildScale({
    steps: TAILWIND_TYPOGRAPHY,
    minViewport,
    maxViewport,
  });

  if (format === "tailwind") {
    const theme = getFlag("--theme") ?? "fontSize";
    console.log(toTailwindConfig(scale, { theme, fullConfig: true }));
    process.exit(0);
  }

  for (const [name, value] of Object.entries(scale)) {
    console.log(`${name.padEnd(6)} ${value}`);
  }
  process.exit(0);
}

if (args.length < 2) {
  help();
  process.exit(1);
}

const minSize = parseFloat(args[0]);
const maxSize = parseFloat(args[1]);
const unit = args.includes("--px") ? ("px" as const) : ("rem" as const);
const rootFontSize = parseInt(getFlag("--root") ?? "16");

try {
  const result = generateClamp({
    minSize,
    maxSize,
    minViewport,
    maxViewport,
    unit,
    rootFontSize,
  });
  console.log(`\n  ${result}\n`);
} catch (err: unknown) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`  Error: ${message}`);
  process.exit(1);
}
