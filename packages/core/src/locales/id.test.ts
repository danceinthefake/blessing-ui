// @vitest-environment node
import { globSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, expectTypeOf, test } from "vitest";
import { labelsId, type BlessLabelsFull } from "./id";

test("labelsId covers exactly the packs used by Svelte components", () => {
  const cwd = resolve(import.meta.dirname, "../../../svelte/src/components");
  const names = new Set<string>();
  for (const file of globSync("Bless*.svelte", { cwd })) {
    const source = readFileSync(resolve(cwd, file), "utf8");
    for (const match of source.matchAll(/\buseLabelPack\(\s*["'](\w+)["']/g)) names.add(match[1]);
  }
  expect(Object.keys(labelsId).sort()).toEqual([...names].sort());
});

test("every word is set: no empty text and no missing function", () => {
  for (const [component, words] of Object.entries(labelsId))
    for (const [key, word] of Object.entries(words))
      expect(
        typeof word === "function" || (typeof word === "string" && word.length > 0),
        `${component}.${key}`,
      ).toBe(true);
});

// a component whose `labels` type the helper could not read would come out as {} and accept anything
type Empty = {
  [K in keyof BlessLabelsFull]: {} extends BlessLabelsFull[K] ? K : never;
}[keyof BlessLabelsFull];
expectTypeOf<Empty>().toEqualTypeOf<never>();
