// Writes the component pages and the home page. Run: pnpm --filter docs pages
// The guide and design pages in src/content/docs are edited by hand. This script does not touch them.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { groups, type Entry } from "../../../docs/.vitepress/components.ts";

const repo = fileURLToPath(new URL("../../..", import.meta.url));
const app = fileURLToPath(new URL("..", import.meta.url));
const content = resolve(app, "src/content/docs");
const demosDir = resolve(app, "src/demos");
const componentsDir = resolve(repo, "packages/svelte/src/components");
const INTERNAL = new Set([
  "BlessMenuList",
  "BlessOrgChartNode",
  "BlessTreeItem",
  "BlessQueryGroup",
]);

const kebab = (name: string) =>
  name
    .replace(/^Bless/, "")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();

const yaml = (value: string) => JSON.stringify(value.replace(/\s+/g, " ").trim());

const mdxText = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\{/g, "\\{")
    .replace(/\}/g, "\\}");

interface PageEntry extends Entry {
  primary: boolean;
}

const byName = new Map<string, PageEntry>();
for (const group of groups) {
  for (const item of group.items) {
    if (!byName.has(item.name)) byName.set(item.name, { ...item, primary: true });
    for (const extra of item.also ?? []) {
      if (!byName.has(extra)) {
        byName.set(extra, {
          name: extra,
          slug: kebab(extra),
          text: item.text,
          primary: false,
        });
      }
    }
  }
}

for (const file of readdirSync(componentsDir).filter((f) => f.endsWith(".svelte"))) {
  const name = file.replace(/\.svelte$/, "");
  if (INTERNAL.has(name) || byName.has(name)) continue;
  byName.set(name, { name, slug: kebab(name), text: name, primary: true });
}

// The list above comes from the frozen Vue docs. These descriptions use Vue words, so the Svelte site
// gives its own text.
const SVELTE_TEXT: Record<string, string> = {
  BlessSlideTransition: "Height transition for content that an if block shows or hides",
  BlessSkew: "Skewed container, counter-skews its children",
  BlessIcon: "Built-in drawn icons and an SVG wrapper for your own icon",
};
for (const entry of byName.values()) entry.text = SVELTE_TEXT[entry.name] ?? entry.text;

if (byName.size !== 442) throw new Error(`pages: expected 442 components, got ${byName.size}`);

const slugs = new Map<string, string>();
for (const entry of byName.values()) {
  const prev = slugs.get(entry.slug);
  if (prev) throw new Error(`pages: slug ${entry.slug} is used by ${prev} and ${entry.name}`);
  slugs.set(entry.slug, entry.name);
}

const shorts = [...byName.keys()].map((name) => name.replace(/^Bless/, ""));
const owner = (demo: string) =>
  shorts.filter((s) => demo.startsWith(s)).sort((a, b) => b.length - a.length)[0];

const badImport = (src: string) => /^\s*import\s.+from\s+"(vitepress|@tiptap\/|pinia)"/m.test(src);
const demos = readdirSync(demosDir).filter((f) => f.endsWith(".svelte"));
const usable = new Map<string, string>();
for (const demo of demos) {
  const src = readFileSync(resolve(demosDir, demo), "utf8");
  if (!badImport(src)) usable.set(demo, src);
}

const labelOf = (file: string, short: string) => {
  const stem = file.replace(/\.svelte$/, "");
  const rest = stem.startsWith(short) ? stem.slice(short.length) : stem;
  const label = rest.replace(/([A-Z])/g, " $1").trim();
  return label || "Example";
};

let made = 0;
const componentRoot = resolve(content, "components");
mkdirSync(componentRoot, { recursive: true });
for (const entry of byName.values()) {
  const short = entry.name.replace(/^Bless/, "");
  const mine = [...usable.keys()].filter((demo) => owner(demo) === short).sort();
  const names = [entry.name, ...(entry.also ?? [])];
  const imports = [
    'import Demo from "../../../components/Demo.astro";',
    'import PropsTable from "../../../components/PropsTable.astro";',
    ...mine.flatMap((demo) => {
      const id = demo.replace(/\.svelte$/, "");
      return [
        `import ${id} from "../../../demos/${demo}";`,
        `import ${id}Src from "../../../demos/${demo}?raw";`,
      ];
    }),
  ];
  const blocks = mine
    .map((demo) => {
      const id = demo.replace(/\.svelte$/, "");
      return `<Demo title=${yaml(labelOf(demo, short))} code={${id}Src}>\n  <${id} client:only="svelte" />\n</Demo>`;
    })
    .join("\n\n");
  const lead = mdxText(entry.text);
  const body = `---
title: ${yaml(short)}
description: ${yaml(entry.text)}
---

${imports.join("\n")}

<p class="bless-lead">${lead}</p>

${blocks || "This page has no demo yet."}

## Usage

\`\`\`ts
import { ${names.join(", ")} } from "blessing-ui";
\`\`\`

## API

${names.map((name) => (names.length > 1 ? `### ${name.replace(/^Bless/, "")}\n\n` : "") + `<PropsTable name="${name}" />`).join("\n\n")}
`;
  writeFileSync(resolve(componentRoot, `${entry.slug}.mdx`), body);
  made++;
}

// The overview lists each page under its sidebar group of the old list, A to Z inside a group.
const grouped = new Set<string>();
const sections = groups.map((group) => {
  const names = group.items.flatMap((item) => [item.name, ...(item.also ?? [])]);
  names.forEach((name) => grouped.add(name));
  return { title: group.title, names };
});
const rest = [...byName.keys()].filter((name) => !grouped.has(name));
if (rest.length) sections.push({ title: "More", names: rest });
const line = (name: string) => {
  const entry = byName.get(name);
  if (!entry) throw new Error(`pages: ${name} is in a group but has no page`);
  return `- [${name.replace(/^Bless/, "")}](/components/${entry.slug}/): ${mdxText(entry.text)}`;
};
writeFileSync(
  resolve(componentRoot, "index.mdx"),
  `---
title: Components
description: Every component of Blessing UI, by group.
sidebar:
  label: Overview
  order: 0
---

Blessing UI has ${byName.size} components in ${sections.length} groups. Each page tells when to use the component, and when not to. Then it shows live demos and the props. Import each component from \`blessing-ui\`.

${sections
  .map((section) => {
    const names = [...new Set(section.names)].sort((a, b) => a.localeCompare(b));
    return `## ${section.title}\n\n${names.map(line).join("\n")}`;
  })
  .join("\n\n")}
`,
);

writeFileSync(
  resolve(content, "index.mdx"),
  `---
title: Blessing UI
description: Warm paper, quiet ink, told like a story.
template: splash
hero:
  title: Blessing UI
  tagline: Warm paper, quiet ink, told like a story.
  actions:
    - text: Guide
      link: /guide/
      icon: right-arrow
      variant: primary
    - text: Components
      link: /components/
      variant: minimal
---
`,
);

console.log(`pages: ${made} component pages`);
