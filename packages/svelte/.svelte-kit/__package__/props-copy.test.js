// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, it } from "vitest";
const compDir = resolve(import.meta.dirname, "components");
/**
 * State initialized directly from a prop in Svelte 5 does not update when the prop changes.
 * Any component that intentionally snapshots an initial prop into `$state(...)` must be listed here.
 */
const ALLOWED_PROP_COPIES = {};
it("every Svelte $state initialized from a prop has a documented reason", () => {
    const found = [];
    for (const f of readdirSync(compDir).filter((x) => x.endsWith(".svelte"))) {
        const src = readFileSync(resolve(compDir, f), "utf8");
        const propsMatch = src.match(/let\s*\{([\s\S]*?)\}(?:\s*:\s*[^=]+)?\s*=\s*\$props\(/);
        if (!propsMatch)
            continue;
        const propNames = [...propsMatch[1].matchAll(/(?:^|,)\s*(?:\w+\s*:\s*)?(\w+)/g)]
            .map((m) => m[1])
            .filter((n) => n !== "rest");
        if (!propNames.length)
            continue;
        const propRe = new RegExp(`\\b(${propNames.join("|")})\\b`);
        for (const m of src.matchAll(/\blet\s+(\w+)\s*=\s*\$state(?:<[^>]*>)?\(([^)]+)\)/g)) {
            if (propRe.test(m[2]))
                found.push(`${f.replace(".svelte", "")}:${m[1]}`);
        }
    }
    expect(found.filter((k) => !ALLOWED_PROP_COPIES[k])).toEqual([]);
    expect(Object.keys(ALLOWED_PROP_COPIES).filter((k) => !found.includes(k))).toEqual([]);
});
