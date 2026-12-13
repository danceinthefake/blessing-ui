// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
const compDir = resolve(import.meta.dirname, "components");
function svelteFiles() {
    return readdirSync(compDir)
        .filter((f) => f.endsWith(".svelte"))
        .sort();
}
describe("Svelte 5 structural rules (C4)", () => {
    it("puts <script module> first, <script> second, markup third, and <style> last", () => {
        const bad = [];
        for (const f of svelteFiles()) {
            const src = readFileSync(resolve(compDir, f), "utf8");
            const moduleIdx = src.indexOf("<script module");
            const scriptIdx = src.search(/<script(?:\s+lang="ts"|\s+generics=|\s*>)/);
            const styleIdx = src.indexOf("<style");
            if (moduleIdx >= 0 && scriptIdx >= 0 && moduleIdx > scriptIdx)
                bad.push(`${f}: module after script`);
            if (styleIdx >= 0 && scriptIdx >= 0 && styleIdx < scriptIdx)
                bad.push(`${f}: style before script`);
        }
        expect(bad).toEqual([]);
    });
    it("forbids legacy Svelte 4 syntax in packages/svelte components", () => {
        const legacy = /\bexport\s+let\b|\bcreateEventDispatcher\b|<svelte:component\b|<slot\b|^\s*\$:/m;
        const bad = svelteFiles().filter((f) => legacy.test(readFileSync(resolve(compDir, f), "utf8")));
        expect(bad).toEqual([]);
    });
});
