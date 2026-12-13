// @vitest-environment node
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const srcDir = resolve(import.meta.dirname);
const forbidden = /\bfrom\s+["'](vue|svelte|svelte\/[^"']+|@nuxt\/kit|@nuxt\/schema|vitepress)["']/;

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (full.endsWith(".ts") && !full.endsWith(".test.ts")) out.push(full);
  }
  return out;
}

describe("packages/core purity contract (C2)", () => {
  it("imports zero framework runtimes across all core source files", () => {
    const files = walk(srcDir);
    expect(files.length).toBeGreaterThanOrEqual(50);
    const bad = files.filter((f) => forbidden.test(readFileSync(f, "utf8")));
    expect(bad).toEqual([]);
  });

  it("extracts component BEM stylesheets alongside shared plain styles", () => {
    const compCss = readdirSync(join(srcDir, "styles/components")).filter((f) =>
      f.endsWith(".css"),
    );
    expect(compCss.length).toBeGreaterThanOrEqual(420);
    expect(readdirSync(join(srcDir, "styles"))).toEqual(
      expect.arrayContaining(["sr.css", "chart.css"]),
    );
  });
});
