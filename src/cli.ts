#!/usr/bin/env node

import { generateClamp } from "./index";

const args = process.argv.slice(2);

if (args.length < 2 || args.includes("--help") || args.includes("-h")) {
  console.log(`
  css-clamp-gen - Generate CSS clamp() for fluid typography/spacing

  Usage:
    css-clamp-gen <min> <max> [options]

  Options:
    --px              Input values are in px (default: rem)
    --min-vp <value>  Min viewport in px (default: 320)
    --max-vp <value>  Max viewport in px (default: 1280)
    --root <value>    Root font size in px (default: 16)

  Examples:
    css-clamp-gen 1 2
    css-clamp-gen 16 32 --px
    css-clamp-gen 1 3 --min-vp 375 --max-vp 1440
  `);
  process.exit(args.includes("--help") || args.includes("-h") ? 0 : 1);
}

const minSize = parseFloat(args[0]);
const maxSize = parseFloat(args[1]);
const unit = args.includes("--px") ? "px" as const : "rem" as const;

const minVpIdx = args.indexOf("--min-vp");
const maxVpIdx = args.indexOf("--max-vp");
const rootIdx = args.indexOf("--root");

const minViewport = minVpIdx !== -1 ? parseInt(args[minVpIdx + 1]) : 320;
const maxViewport = maxVpIdx !== -1 ? parseInt(args[maxVpIdx + 1]) : 1280;
const rootFontSize = rootIdx !== -1 ? parseInt(args[rootIdx + 1]) : 16;

try {
  const result = generateClamp({ minSize, maxSize, minViewport, maxViewport, unit, rootFontSize });
  console.log(`\n  ${result}\n`);
} catch (err: any) {
  console.error(`  Error: ${err.message}`);
  process.exit(1);
}
