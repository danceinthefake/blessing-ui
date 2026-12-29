import { mount } from "svelte";
import { loaders as dotLoaders } from "virtual:dot-islands";
import DocsIsland from "./DocsIsland.svelte";
import { restoreExpression } from "../../docs/.vitepress/islands/preferences.svelte";

restoreExpression();
window.addEventListener("storage", (event) => {
  if (event.key === "bless-expression" || event.key === null) restoreExpression();
});

const loaders = {
  ...import.meta.glob(["../../docs/demos/**/*.svelte", "../../docs/blocks/**/*.svelte"]),
  ...dotLoaders,
};

const byId = new Map();
for (const [path, loader] of Object.entries(loaders)) {
  const marker = "/docs/";
  const at = path.indexOf(marker);
  byId.set(at >= 0 ? path.slice(at + marker.length) : path, loader);
}

for (const el of document.querySelectorAll("[data-island]")) {
  const loader = byId.get(el.dataset.island);
  if (!loader) continue;
  let props = {};
  try {
    props = JSON.parse(el.dataset.props || "{}");
  } catch {}
  const mod = await loader();
  el.textContent = "";
  mount(DocsIsland, { target: el, props: { Island: mod.default, props }, intro: false });
  el.dataset.mounted = "";
}
