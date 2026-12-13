// @vitest-environment node
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, expect, it } from "vitest";
import { add, blockNames, defaultDir } from "../bin/blessing-ui.mjs";

const from = resolve(fileURLToPath(new URL("../../../apps/docs/src/blocks", import.meta.url)));
const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs) rmSync(d, { recursive: true, force: true });
  dirs.length = 0;
});
const fresh = () => {
  const d = mkdtempSync(join(tmpdir(), "bless-add-"));
  dirs.push(d);
  return d;
};

it("lists 48 blocks", () => {
  expect(blockNames(from)).toHaveLength(48);
});

it("uses src/lib/features for SvelteKit and src/features for Vite", () => {
  const vite = fresh();
  expect(defaultDir(vite)).toBe("src/features");
  const kit = fresh();
  writeFileSync(join(kit, "svelte.config.js"), "export default {};\n");
  expect(defaultDir(kit)).toBe("src/lib/features");
});

it("copies a block with its parts, without meta.ts", () => {
  const dir = fresh();
  const r = add(["course"], { dir, from });
  expect(r.copied).toEqual(["course"]);
  expect(existsSync(join(dir, "course/index.svelte"))).toBe(true);
  expect(existsSync(join(dir, "course/parts/LessonPane.svelte"))).toBe(true);
  expect(existsSync(join(dir, "course/meta.ts"))).toBe(false);
});

it("brings the sibling blocks a block imports", () => {
  const r = add(["site"], { dir: fresh(), from });
  expect(r.copied).toEqual(expect.arrayContaining(["site", "news", "story", "staff"]));
});

it("names the packages to install beyond svelte and blessing-ui", () => {
  const dir = fresh();
  expect(add(["dashboard"], { dir, from }).packages).toEqual(["@unovis/svelte"]);
  expect(add(["chat"], { dir, from }).packages).toEqual([]);
});

it("keeps an existing folder unless forced", () => {
  const dir = fresh();
  add(["chat"], { dir, from });
  writeFileSync(join(dir, "chat/index.svelte"), "mine");
  expect(add(["chat"], { dir, from }).skipped).toEqual(["chat"]);
  expect(readFileSync(join(dir, "chat/index.svelte"), "utf8")).toBe("mine");
  add(["chat"], { dir, from, force: true });
  expect(readFileSync(join(dir, "chat/index.svelte"), "utf8")).not.toBe("mine");
});

it("refuses an unknown block", () => {
  expect(() => add(["nope"], { dir: fresh(), from })).toThrow(/No block "nope"/);
});
