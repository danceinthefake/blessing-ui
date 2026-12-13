// Writes blocks.json, block pages, and chromeless frame routes. Run: pnpm --filter docs blocks
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolve } from "node:path";

const blocks = fileURLToPath(new URL("../src/blocks", import.meta.url));
const content = fileURLToPath(new URL("../src/content/docs/blocks", import.meta.url));
const pages = fileURLToPath(new URL("../src/pages/blocks", import.meta.url));
const generated = fileURLToPath(new URL("../src/generated", import.meta.url));

const registry: { slug: string; title: string; group: string; summary: string; order: number }[] = [];

const intoApp = (folder: string) =>
  existsSync(resolve(folder, "api.ts"))
    ? "Replace api.ts with your adapter. The view and the use-case stay the same."
    : "The arrays at the top of index.svelte are where your data goes.";

const yaml = (value: string) => (/[:#]/.test(value) ? JSON.stringify(value) : value);

for (const slug of readdirSync(blocks).sort()) {
  const folder = resolve(blocks, slug);
  if (!statSync(folder).isDirectory() || !existsSync(resolve(folder, "meta.ts"))) continue;
  const meta = (
    await import(pathToFileURL(resolve(folder, "meta.ts")).href)
  ).default as {
    title: string;
    group: string;
    summary: string;
    components: string[];
    height?: string;
    order?: number;
  };
  registry.push({
    slug,
    title: meta.title,
    group: meta.group,
    summary: meta.summary,
    order: meta.order ?? 99,
  });
  const summary = meta.summary.replace(/</g, "&lt;").replace(/\{/g, "\\{").replace(/\}/g, "\\}");
  mkdirSync(content, { recursive: true });
  writeFileSync(
    resolve(content, `${slug}.mdx`),
    `---
title: ${yaml(meta.title)}
description: ${yaml(meta.summary)}
sidebar:
  order: ${meta.order ?? 99}
---

import BlockDemo from "../../../components/BlockDemo.astro";

<p class="bless-lead">${summary}</p>

<BlockDemo height="${meta.height ?? "480px"}" frame="/blocks/${slug}-frame/" />

## Into your app

Run \`npx blessing-ui add ${slug}\` to copy the folder to \`src/features/${slug}/\`. A SvelteKit app uses \`src/lib/features/${slug}/\`. Then render \`index.svelte\` from a page. ${intoApp(folder)}

The parts on this page are ${meta.components.join(", ")}.
`,
  );
  mkdirSync(pages, { recursive: true });
  writeFileSync(
    resolve(pages, `${slug}-frame.astro`),
    `---
import "blessing-ui/style.css";
import Block from "../../blocks/${slug}/index.svelte";
import Hosts from "../../components/Hosts.svelte";
---

<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${meta.title}</title>
  </head>
  <body>
    <Block client:only="svelte" />
    <Hosts client:load />
  </body>
</html>

<style is:global>
  body {
    margin: 0;
    background: var(--bless-color-bg);
    color: var(--bless-color-text);
  }
</style>
`,
  );
}

if (registry.length !== 48) throw new Error(`blocks: expected 48, got ${registry.length}`);
mkdirSync(generated, { recursive: true });
writeFileSync(
  resolve(generated, "blocks.json"),
  JSON.stringify(
    registry.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug)),
    null,
    1,
  ) + "\n",
);
console.log(`blocks: ${registry.length} registered`);
