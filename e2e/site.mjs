// Routes and hydration waits for the Astro Starlight site in apps/docs.
import { readdirSync } from "node:fs";

export const contentRoot = "apps/docs/src/content/docs";
export const frameRoot = "apps/docs/src/pages/blocks";

const stem = (file) => file.replace(/\.mdx?$/, "");

/** Content routes for one docs directory. An index file becomes `/dir/`. */
export function contentPages(dir, { index = true } = {}) {
  return readdirSync(`${contentRoot}/${dir}`)
    .filter((file) => /\.mdx?$/.test(file))
    .filter((file) => index || stem(file) !== "index")
    .map((file) => (stem(file) === "index" ? `/${dir}/` : `/${dir}/${stem(file)}/`));
}

export function componentPages({ index = false } = {}) {
  return contentPages("components", { index });
}

export function blockDocPages() {
  return readdirSync(`${contentRoot}/blocks`)
    .filter((file) => /\.mdx?$/.test(file) && file !== "README.md")
    .map((file) => `/blocks/${stem(file)}/`);
}

export function framePages() {
  return readdirSync(frameRoot)
    .filter((file) => file.endsWith("-frame.astro"))
    .map((file) => `/blocks/${file.replace(/\.astro$/, "")}/`);
}

/** English guide or design pages that have no Indonesian page. */
export function untranslated() {
  return ["guide", "design"].flatMap((dir) => {
    const id = new Set(readdirSync(`${contentRoot}/id/${dir}`).map(stem));
    return readdirSync(`${contentRoot}/${dir}`)
      .filter((file) => /\.mdx?$/.test(file) && !id.has(stem(file)))
      .map((file) => `${dir}/${file}`);
  });
}

/** Wait until each Astro island has hydrated. */
export async function ready(page) {
  await page
    .waitForFunction(
      // Astro removes the ssr attribute after an island hydrates. Server HTML alone is not ready.
      () => [...document.querySelectorAll("astro-island")].every((node) => !node.hasAttribute("ssr")),
      null,
      { timeout: 20000 },
    )
    .catch(() => {});
}
