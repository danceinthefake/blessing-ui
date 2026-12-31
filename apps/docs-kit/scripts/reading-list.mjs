import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Only the source templates ship with the site. The chosen passage stays in the browser.
export function writeReadingList(kit, output) {
  const read = (name) => readFileSync(join(kit, "starter", name), "utf8");
  const { devDependencies: versions } = JSON.parse(readFileSync(join(kit, "package.json"), "utf8"));
  const release = JSON.parse(readFileSync(join(kit, "node_modules/blessing-ui-release/package.json"), "utf8"));
  const plugin = "@sveltejs/vite-plugin-svelte";
  const manifest = {
    name: "my-reading-list",
    private: true,
    type: "module",
    scripts: { dev: "vite", build: "vite build", preview: "vite preview" },
    dependencies: { "blessing-ui": release.version, svelte: versions.svelte },
    devDependencies: { [plugin]: versions[plugin], vite: versions.vite },
  };

  for (const lang of ["en", "id"]) {
    const files = {
      "package.json": JSON.stringify(manifest, null, 2) + "\n",
      "vite.config.js": read("vite.config.js"),
      "main.js": read("main.js"),
      "App.svelte": read("App.svelte"),
      "Reading.svelte": read("Reading.svelte"),
      "labels.json": read(`labels.${lang}.json`),
      "README.md": read(`README.${lang}.md`),
    };
    writeFileSync(join(output, `reading-list-${lang}.json`), JSON.stringify(files));
  }
}
