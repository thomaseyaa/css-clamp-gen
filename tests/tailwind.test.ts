import {
  toTailwindConfig,
  toTailwindConfigMulti,
} from "../src/output/tailwind";
import { buildScale } from "../src/scale";
import { TAILWIND_TYPOGRAPHY } from "../src/typography";
import { getFormatter, listFormatters } from "../src/output";

describe("toTailwindConfig", () => {
  const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY.slice(0, 3) });

  it("emits an inner object by default", () => {
    const out = toTailwindConfig(scale);
    expect(out.startsWith("{")).toBe(true);
    expect(out).toContain('"xs":');
    expect(out).toContain("clamp(");
  });

  it("emits a full config when requested", () => {
    const out = toTailwindConfig(scale, { fullConfig: true });
    expect(out).toContain("module.exports");
    expect(out).toContain("theme:");
    expect(out).toContain("extend:");
  });

  it("supports a custom theme key", () => {
    const out = toTailwindConfig(scale, { theme: "spacing", fullConfig: true });
    expect(out).toContain("spacing:");
  });

  it("prefixes utility names", () => {
    const out = toTailwindConfig(scale, { prefix: "fluid-" });
    expect(out).toContain('"fluid-xs":');
    expect(out).toContain('"fluid-base":');
  });
});

describe("toTailwindConfigMulti", () => {
  it("emits multiple theme keys", () => {
    const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY.slice(0, 2) });
    const out = toTailwindConfigMulti({ fontSize: scale, spacing: scale });
    expect(out).toContain("fontSize:");
    expect(out).toContain("spacing:");
  });
});

describe("formatter registry", () => {
  it("registers built-in formatters", () => {
    expect(listFormatters()).toContain("clamp");
    expect(listFormatters()).toContain("tailwind");
  });

  it("resolves and calls the tailwind formatter", () => {
    const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY.slice(0, 2) });
    const fmt = getFormatter("tailwind");
    const out = fmt(scale, { options: { theme: "fontSize" } });
    expect(out).toContain("fontSize:");
  });

  it("throws on unknown format", () => {
    expect(() => getFormatter("nope")).toThrow(/Unknown output format/);
  });
});
