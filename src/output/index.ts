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

// Eagerly register built-in formatters. Keeping them in a dedicated module
// makes it easy to add new ones without touching the registry plumbing.
import { registerBuiltins } from "./builtins";
registerBuiltins(registerFormatter);
