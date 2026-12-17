// Routes and hydration waits for the VitePress site in apps/docs.
import { readdirSync } from "node:fs";

export const contentRoot = "apps/docs";

export function pageNoise(message) {
  return /ResizeObserver loop completed with undelivered notifications/.test(message);
}
export const frameRoot = "apps/docs/blocks";

const stem = (file) => file.replace(/\.md$/, "");

/** Content routes for one docs directory. An index file becomes `/dir/`. */
export function contentPages(dir, { index = true } = {}) {
  return readdirSync(`${contentRoot}/${dir}`)
    .filter((file) => /\.md$/.test(file))
    .filter((file) => index || stem(file) !== "index")
    .map((file) => (stem(file) === "index" ? `/${dir}/` : `/${dir}/${stem(file)}`));
}

export function componentPages({ index = false } = {}) {
  return contentPages("components", { index });
}

export function blockDocPages() {
  return contentPages("blocks").filter((path) => path !== "/blocks/README");
}

export function framePages() {
  return readdirSync(frameRoot)
    .filter((file) => file.endsWith("-frame.md"))
    .map((file) => `/blocks/${stem(file)}`);
}

/** English guide or design pages that have no Indonesian page. */
export function untranslated() {
  return ["guide", "design"].flatMap((dir) => {
    const id = new Set(readdirSync(`${contentRoot}/id/${dir}`).map(stem));
    return readdirSync(`${contentRoot}/${dir}`)
      .filter((file) => /\.md$/.test(file) && !id.has(stem(file)))
      .map((file) => `${dir}/${file}`);
  });
}

/** Wait for live controls, even if the server already painted the demo. */
export async function ready(page) {
  await page.waitForFunction(
    () => {
      const islands = document.querySelectorAll(".svelte-island");
      return islands.length > 0 && [...islands].every((node) => node.hasAttribute("data-mounted"));
    },
    null,
    { timeout: 15000 },
  );
}
