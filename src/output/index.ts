import { Scale } from "../scale";

export interface FormatterContext {
  // Options string passed through from CLI (e.g. "theme=fontSize").
  options?: Record<string, string>;
}

export type Formatter = (scale: Scale, ctx: FormatterContext) => string;

const registry: Map<string, Formatter> = new Map();

export function registerFormatter(name: string, formatter: Formatter): void {
  registry.set(name, formatter);
}

export function getFormatter(name: string): Formatter {
  const fmt = registry.get(name);
  if (!fmt) {
    throw new Error(
      `Unknown output format "${name}". Available: ${[...registry.keys()].join(", ")}`,
    );
  }
  return fmt;
}

export function listFormatters(): string[] {
  return [...registry.keys()];
}

// Default formatters get registered eagerly so importing this module is enough
// to pull them in.
import { toTailwindConfig } from "./tailwind";
import { toCssVariables } from "./css";
import { toDtcg, DtcgType } from "./dtcg";

registerFormatter("clamp", (scale) =>
  Object.entries(scale)
    .map(([name, value]) => `${name.padEnd(6)} ${value}`)
    .join("\n"),
);

registerFormatter("tailwind", (scale, ctx) =>
  toTailwindConfig(scale, {
    theme: ctx.options?.theme ?? "fontSize",
    fullConfig: ctx.options?.full !== "false",
    prefix: ctx.options?.prefix ?? "",
  }),
);

registerFormatter("css", (scale, ctx) =>
  toCssVariables(scale, {
    prefix: ctx.options?.prefix ?? "--",
    wrap: ctx.options?.wrap !== "false",
    selector: ctx.options?.selector ?? ":root",
  }),
);

registerFormatter("dtcg", (scale, ctx) =>
  toDtcg(scale, {
    group: ctx.options?.group ?? "fontSize",
    type: (ctx.options?.type as DtcgType) ?? "dimension",
  }),
);
