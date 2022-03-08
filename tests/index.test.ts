import { generateClamp, generateFluidScale } from "../src/index";

describe("generateClamp", () => {
  it("generates valid clamp() with rem", () => {
    const result = generateClamp({ minSize: 1, maxSize: 2 });
    expect(result).toMatch(/^clamp\(/);
    expect(result).toContain("rem");
    expect(result).toContain("vw");
  });

  it("generates valid clamp() with px input", () => {
    const result = generateClamp({ minSize: 16, maxSize: 32, unit: "px" });
    expect(result).toContain("1rem");
    expect(result).toContain("2rem");
  });

  it("respects custom viewports", () => {
    const a = generateClamp({ minSize: 1, maxSize: 2, minViewport: 320, maxViewport: 1280 });
    const b = generateClamp({ minSize: 1, maxSize: 2, minViewport: 375, maxViewport: 1440 });
    expect(a).not.toEqual(b);
  });

  it("throws when minSize >= maxSize", () => {
    expect(() => generateClamp({ minSize: 2, maxSize: 1 })).toThrow("minSize must be less than maxSize");
  });

  it("throws when minViewport >= maxViewport", () => {
    expect(() => generateClamp({ minSize: 1, maxSize: 2, minViewport: 1280, maxViewport: 320 })).toThrow("minViewport must be less than maxViewport");
  });
});

describe("generateFluidScale", () => {
  it("generates scale with multiple steps", () => {
    const scale = generateFluidScale([
      { name: "sm", min: 0.875, max: 1 },
      { name: "base", min: 1, max: 1.25 },
      { name: "lg", min: 1.25, max: 2 },
    ]);
    expect(Object.keys(scale)).toEqual(["sm", "base", "lg"]);
    expect(scale["base"]).toMatch(/^clamp\(/);
  });
});
