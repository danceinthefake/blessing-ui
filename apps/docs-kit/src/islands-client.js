import { hydrate, mount } from "svelte";
import { loaders as dotLoaders } from "virtual:dot-islands";
import DocsIsland from "./DocsIsland.svelte";
import { restoreExpression } from "../../docs/.vitepress/islands/preferences.svelte";

restoreExpression();
window.addEventListener("storage", (event) => {
  if (event.key === "bless-expression" || event.key === null) restoreExpression();
});

for (const el of document.querySelectorAll("[data-island]")) {
  const path = el.dataset.island;
  let props = {};
  try {
    props = JSON.parse(el.dataset.props || "{}");
  } catch {}
  const mod = await loadIsland(path);
  const section = !!el.closest(".component-guide");
  const options = { target: el, props: { Island: mod.default, props, section }, intro: false };
  // Keep the same button under a pointer or key held across startup.
  if (el.hasAttribute("data-hydrate")) {
    hydrate(DocsIsland, options);
  } else {
    el.textContent = "";
    mount(DocsIsland, options);
  }
  el.dataset.mounted = "";
}

function loadIsland(path) {
  if (Object.hasOwn(dotLoaders, path)) return dotLoaders[path]();
  if (!/^(?:[\w-]+\/)+[\w-]+\.svelte$/.test(path)) throw new Error("Invalid example: " + path);
  const url = "/islands/examples/" + path.replace(/\.svelte$/, ".js");
  return import(/* @vite-ignore */ url);
}
