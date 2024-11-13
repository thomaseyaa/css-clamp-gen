import { TAILWIND_TYPOGRAPHY } from "../src/typography";
import { buildScale } from "../src/scale";
import { buildModularScale, SCALE_RATIOS } from "../src/presets";

describe("TAILWIND_TYPOGRAPHY", () => {
  it("covers xs through 9xl", () => {
    const names = TAILWIND_TYPOGRAPHY.map((s) => s.name);
    expect(names).toContain("xs");
    expect(names).toContain("base");
    expect(names).toContain("9xl");
  });

  it("each step has min < max", () => {
    for (const step of TAILWIND_TYPOGRAPHY) {
      expect(step.min).toBeLessThan(step.max);
    }
  });

  it("produces a valid fluid scale", () => {
    const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY });
    expect(Object.keys(scale).length).toBe(TAILWIND_TYPOGRAPHY.length);
    expect(scale["base"]).toMatch(/^clamp\(/);
  });
});

describe("buildModularScale", () => {
  it("respects step count", () => {
    const steps = buildModularScale({
      base: 1,
      ratio: "minor-third",
      steps: 4,
    });
    expect(steps.length).toBe(5); // base + 4 above
  });

  it("supports steps below base", () => {
    const steps = buildModularScale({
      base: 1,
      ratio: "perfect-fourth",
      steps: 2,
      belowBase: 2,
    });
    expect(steps.length).toBe(5);
    expect(steps.find((s) => s.name === "xs")).toBeDefined();
  });

  it("accepts numeric ratio", () => {
    const steps = buildModularScale({
      base: 1,
      ratio: 1.2,
      steps: 2,
    });
    expect(steps.length).toBe(3);
    expect(steps[1].min).toBeCloseTo(1.2, 3);
  });

  it("named ratios match SCALE_RATIOS table", () => {
    expect(SCALE_RATIOS["golden"]).toBeCloseTo(1.618, 3);
  });
});
