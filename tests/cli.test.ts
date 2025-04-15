import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const CLI = path.resolve(__dirname, "..", "dist", "cli.js");

function run(args: string[]): { stdout: string; status: number } {
  try {
    const stdout = execFileSync("node", [CLI, ...args], {
      encoding: "utf-8",
    });
    return { stdout, status: 0 };
  } catch (err) {
    const e = err as { status?: number; stdout?: string };
    return { stdout: e.stdout ?? "", status: e.status ?? 1 };
  }
}

describe("cli end-to-end", () => {
  it("prints a clamp() for two args", () => {
    const { stdout, status } = run(["1", "2"]);
    expect(status).toBe(0);
    expect(stdout).toMatch(/clamp\(/);
  });

  it("emits the tailwind scale as a clamp list by default", () => {
    const { stdout, status } = run(["--scale", "tailwind"]);
    expect(status).toBe(0);
    expect(stdout).toMatch(/xs\s+clamp\(/);
    expect(stdout).toMatch(/9xl\s+clamp\(/);
  });

  it("emits a tailwind config when --format tailwind", () => {
    const { stdout, status } = run([
      "--scale",
      "tailwind",
      "--format",
      "tailwind",
      "--theme",
      "fontSize",
    ]);
    expect(status).toBe(0);
    expect(stdout).toContain("module.exports");
    expect(stdout).toContain("fontSize:");
  });

  it("emits CSS variables when --format css", () => {
    const { stdout, status } = run([
      "--scale",
      "tailwind",
      "--format",
      "css",
      "--prefix",
      "fluid-",
    ]);
    expect(status).toBe(0);
    expect(stdout).toContain(":root {");
    expect(stdout).toContain("--fluid-base:");
  });

  it("emits JSON when --format dtcg", () => {
    const { stdout, status } = run([
      "--scale",
      "tailwind",
      "--format",
      "dtcg",
    ]);
    expect(status).toBe(0);
    const parsed = JSON.parse(stdout);
    expect(parsed.fontSize).toBeDefined();
  });

  it("writes to --output path", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "css-clamp-gen-"));
    const out = path.join(dir, "tokens.css");
    try {
      const { status } = run([
        "--scale",
        "tailwind",
        "--format",
        "css",
        "--output",
        out,
      ]);
      expect(status).toBe(0);
      const contents = readFileSync(out, "utf-8");
      expect(contents).toContain(":root {");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
