// Translate only the VitePress patterns used by these pages. Leave the originals untouched.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const press = process.argv.includes("--sveltepress");
const docs = resolve(import.meta.dirname, "../../apps/docs");
mkdirSync("static", { recursive: true });
copyFileSync(resolve(docs, "public/hero-light.png"), "static/hero-light.png");
const metadata = JSON.parse(readFileSync(resolve(docs, ".vitepress/meta.json"), "utf8"));
for (const route of [
  "components/button",
  "components/markdown",
  "components/markdown-preview",
  "guide/conventions",
  "id/guide/conventions",
]) {
  const source = readFileSync(resolve(docs, route + ".md"), "utf8");
  const dir = resolve("src/routes", route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, press ? "+page.md" : "+page.svx"), translate(source));
}

function translate(source) {
  const title = source.match(/^# (.+)$/m)[1];
  const imports = [];
  const body = source
    .replace(/^## (.+?) \{#([\w-]+)\}$/gm, '<h2 id="$2">$1</h2>')
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .replace(/<script setup>[\s\S]*?<\/script>/, "")
    .replace(
      /<Demo title="([^"]+)">\s*<(\w+) \/>\s*<template #code>\s*<<< \.\.\/demos\/(\w+)\.svelte\s*<\/template>\s*<\/Demo>/g,
      (_, title, name, file) => {
        if (name !== file) throw new Error("Demo and source differ");
        imports.push(
          `import ${name} from "$demos/${file}.svelte";`,
          `import ${name}Source from "$demos/${file}.svelte?raw";`,
        );
        return `<section class="example"><h2>${title}</h2><${name} /><details><summary>Source</summary><pre><code>{${name}Source}</code></pre></details></section>`;
      },
    )
    .replace(/<PropsTable name="(\w+)" \/>/g, (_, name) => {
      imports.push('import Props from "$propsTable";');
      const rows = Object.values(metadata[name]).flat();
      imports.push(`const rows = ${JSON.stringify(rows)};`);
      return "<Props {rows} />";
    });
  if (/<Demo |<template #code>|\?island/.test(body)) throw new Error("Unsupported demo syntax");
  if (press)
    return `---\ntitle: ${title}\n---\n\n<script>\n${imports.join("\n")}\n</script>\n\n${body.replace(/^# .+$/m, "")}`;
  return `<script>\n${imports.join("\n")}\n</script>\n\n<svelte:head><title>${title} · Blessing UI</title></svelte:head>\n\n${body}`;
}
