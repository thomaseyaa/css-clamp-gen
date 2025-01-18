import { toCssVariables } from "../src/output/css";
import { toDtcg, toDtcgDocument } from "../src/output/dtcg";
import { buildScale } from "../src/scale";
import { TAILWIND_TYPOGRAPHY } from "../src/typography";
import { getFormatter } from "../src/output";

const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY.slice(0, 4) });

describe("toCssVariables", () => {
  it("wraps in :root by default", () => {
    const out = toCssVariables(scale);
    expect(out.startsWith(":root {")).toBe(true);
    expect(out).toContain("--base:");
  });

  it("supports custom prefix", () => {
    const out = toCssVariables(scale, { prefix: "fluid-" });
    expect(out).toContain("--fluid-base:");
  });

  it("sanitizes leading-digit names by default", () => {
    const numScale = buildScale({
      steps: TAILWIND_TYPOGRAPHY.filter((s) => /^[0-9]/.test(s.name)),
    });
    const out = toCssVariables(numScale);
    expect(out).toContain("--_2xl:");
    expect(out).not.toMatch(/^\s*--2xl:/m);
  });

  it("can omit the wrapper", () => {
    const out = toCssVariables(scale, { wrap: false });
    expect(out).not.toContain(":root");
    expect(out).toContain("--base:");
  });
});

describe("toDtcg", () => {
  it("emits a DTCG group under the configured key", () => {
    const json = toDtcg(scale, { group: "fontSize" });
    const parsed = JSON.parse(json);
    expect(parsed).toHaveProperty("fontSize");
    expect(parsed.fontSize.base).toHaveProperty("$value");
    expect(parsed.fontSize.base.$type).toBe("dimension");
  });

  it("emits a $description when provided", () => {
    const json = toDtcg(scale, { description: "fluid scale" });
    const parsed = JSON.parse(json);
    expect(parsed.fontSize.base.$description).toBe("fluid scale");
  });

  it("toDtcgDocument returns the raw object", () => {
    const doc = toDtcgDocument(scale, { group: "spacing" });
    expect(doc.spacing.base.$type).toBe("dimension");
  });
});

describe("formatter registry: css + dtcg", () => {
  it("resolves css formatter", () => {
    const fmt = getFormatter("css");
    const out = fmt(scale, { options: { prefix: "fluid-" } });
    expect(out).toContain("--fluid-base:");
  });

  it("resolves dtcg formatter", () => {
    const fmt = getFormatter("dtcg");
    const out = fmt(scale, { options: { group: "fontSize" } });
    expect(JSON.parse(out)).toHaveProperty("fontSize");
  });
});
