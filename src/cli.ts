#!/usr/bin/env node

import { writeFileSync } from "node:fs";
import { generateClamp } from "./index";
import { buildScale } from "./scale";
import { TAILWIND_TYPOGRAPHY } from "./typography";
import { listFormatters } from "./output";
import { format } from "./format";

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
    --format <fmt>     Output format: ${listFormatters().join(" | ")}
    --theme <key>      Tailwind theme key (default: fontSize)
    --prefix <value>   Variable / utility prefix
    --group <key>      DTCG token group (default: fontSize)
    --output <path>    Write the formatted result to a file (default: stdout)

  Examples:
    css-clamp-gen 1 2
    css-clamp-gen 16 32 --px
    css-clamp-gen --scale tailwind
    css-clamp-gen --scale tailwind --format tailwind --theme spacing
    css-clamp-gen --scale tailwind --format css --prefix fluid-
    css-clamp-gen --scale tailwind --format dtcg --group fontSize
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

const formatName = getFlag("--format") ?? "clamp";

const formatterOptions: Record<string, string> = {};
for (const key of ["theme", "prefix", "group", "selector", "type", "full", "wrap"]) {
  const value = getFlag(`--${key}`);
  if (value !== undefined) {
    formatterOptions[key] = value;
  }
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

  try {
    const out = format(formatName, scale, { options: formatterOptions });
    const outputPath = getFlag("--output");
    if (outputPath) {
      writeFileSync(outputPath, out.endsWith("\n") ? out : `${out}\n`);
    } else {
      console.log(out);
    }
    process.exit(0);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`  Error: ${message}`);
    process.exit(1);
  }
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
