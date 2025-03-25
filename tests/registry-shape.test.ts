import { getFormatter, listFormatters, buildScale } from "../src/index";
import { TAILWIND_TYPOGRAPHY } from "../src/typography";

// These tests guard the contract the playground depends on: the formatter
// registry must expose at least clamp/tailwind/css/dtcg, and each formatter
// must accept an empty options bag without crashing.

describe("formatter registry contract (consumed by playground)", () => {
  const required = ["clamp", "tailwind", "css", "dtcg"];

  it("exposes all required formatters", () => {
    const formats = listFormatters();
    for (const name of required) {
      expect(formats).toContain(name);
    }
  });

  it.each(required)(
    "%s formatter accepts an empty options bag",
    (name) => {
      const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY.slice(0, 3) });
      const fmt = getFormatter(name);
      const out = fmt(scale, {});
      expect(typeof out).toBe("string");
      expect(out.length).toBeGreaterThan(0);
    },
  );

  it("dtcg formatter produces valid JSON", () => {
    const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY.slice(0, 3) });
    const fmt = getFormatter("dtcg");
    const out = fmt(scale, { options: { group: "fontSize" } });
    const parsed = JSON.parse(out);
    expect(parsed.fontSize).toBeDefined();
  });
});
