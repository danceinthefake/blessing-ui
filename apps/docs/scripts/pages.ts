// Writes component pages, the home page, and the guide pages. Run: pnpm --filter docs pages
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, relative, resolve } from "node:path";
import { groups, type Entry } from "../../../docs/.vitepress/components.ts";

const repo = fileURLToPath(new URL("../../..", import.meta.url));
const app = fileURLToPath(new URL("..", import.meta.url));
const content = resolve(app, "src/content/docs");
const demosDir = resolve(app, "src/demos");
const componentsDir = resolve(repo, "packages/svelte/src/components");
const INTERNAL = new Set(["BlessMenuList", "BlessOrgChartNode", "BlessTreeItem", "BlessQueryGroup"]);

const kebab = (name: string) =>
  name
    .replace(/^Bless/, "")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();

const yaml = (value: string) => JSON.stringify(value.replace(/\s+/g, " ").trim());

const mdxText = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\{/g, "\\{").replace(/\}/g, "\\}");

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

const INSTALL = `---
title: Install
description: Add the Svelte package and render one component.
---

Add the Svelte package. Then render one component.

## Package

\`\`\`sh
pnpm add blessing-ui
\`\`\`

The package needs Svelte 5.25 or later.

## First component

\`\`\`svelte
<script lang="ts">
  import { BlessButton, BlessSection } from "blessing-ui";
</script>

<BlessSection title="News">
  <BlessButton>More</BlessButton>
</BlessSection>
\`\`\`

Each component is a named export. The bundler loads that stylesheet and the tokens once.

A button is about 1 KB of JS and 1 KB of CSS after gzip. The tokens add about 2 KB once. The [bundle size](./sizes) page lists every component.

You can load every stylesheet in one step.

\`\`\`ts
import "blessing-ui/style.css";
\`\`\`

## Peers

\`marked\` is an optional peer. Only BlessMarkdown uses it. \`@tiptap/core\` is an optional peer. Only BlessEditor uses it. \`@unovis/svelte\` is an optional peer. Only BlessChart uses it. Install a peer only when you use that component.

## Browser

The library needs evergreen browsers. It uses the Popover API, dialog, color-mix(), and CSS nesting. It does not ship polyfills.

## Router link

A link renders an \`a\` element. SvelteKit handles those links. Call \`provideLink\` when you want a custom link component.

\`\`\`svelte
<script lang="ts">
  import { provideLink } from "blessing-ui";
  import CustomLink from "./CustomLink.svelte";

  provideLink(CustomLink);
</script>
\`\`\`

An href that starts with / or is a bare relative path goes to that component as \`to\`. Any other href stays a native \`a\` element.

## Tokens only

If you want tokens and no components, import the token sheet.

\`\`\`css
@import "blessing-ui/tokens.css";
\`\`\`

## Next

[Dark mode](./dark-mode) follows the system. [Palettes](./palettes) sets the accent. The [design language](../design/) explains the look.
`;

const mapProse = (src: string, fn: (part: string) => string) =>
  src.split(/(```[\s\S]*?```)/g).map((part, i) => (i % 2 === 1 ? part : fn(part))).join("");

const cleanProse = (src: string) =>
  mapProse(src, (part) => {
    let text = part.replace(/<script\b[\s\S]*?<\/script>/g, "");
    text = text.replace(/^:::.*$/gm, "");
    text = text.replace(/<Eyecatch\b[^>]*>([\s\S]*?)<\/Eyecatch>/g, (_m, inner: string) => `${inner.trim()}\n`);
    text = text.replace(/<ChapterCards\b[\s\S]*?\/>/g, (block) => {
      const items = [...block.matchAll(/title:\s*['"]([^'"]+)['"][\s\S]*?link:\s*['"]([^'"]+)['"]/g)];
      if (!items.length) return "";
      return `${items.map((item) => `- [${item[1]}](${item[2]})`).join("\n")}\n`;
    });
    text = text.replace(/<Demo\b[^>]*>[\s\S]*?<\/Demo>/g, "");
    text = text.replace(/<[A-Z][A-Za-z0-9]*\b[^>]*\/>/g, "");
    text = text.replace(/<[A-Z][A-Za-z0-9]*\b[^>]*>[\s\S]*?<\/[A-Z][A-Za-z0-9]*>/g, "");
    return text;
  });

const toPage = (src: string, fallback: string) => {
  let body = cleanProse(src).trim();
  let title = fallback;
  const fm = body.match(/^---\n([\s\S]*?)\n---/);
  if (fm) {
    const found = fm[1].match(/^title:\s*(.+)$/m);
    if (found) title = found[1].trim().replace(/^["']|["']$/g, "");
    body = body.slice(fm[0].length).trim();
  }
  const h1 = body.match(/^#\s+(.+)\n?/);
  if (h1 && h1[1].trim() === title) body = body.slice(h1[0].length).trim();
  return `---\ntitle: ${yaml(title)}\n---\n\n${body}\n`;
};

const copyTree = (from: string, to: string) => {
  for (const name of readdirSync(from)) {
    const src = resolve(from, name);
    const dest = resolve(to, name);
    if (statSync(src).isDirectory()) {
      mkdirSync(dest, { recursive: true });
      copyTree(src, dest);
      continue;
    }
    if (!name.endsWith(".md")) continue;
    const rel = relative(resolve(repo, "docs"), src).replaceAll("\\", "/");
    if (rel === "guide/install.md") {
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, INSTALL);
      continue;
    }
    const fallback = name.replace(/\.md$/, "");
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, toPage(readFileSync(src, "utf8"), fallback));
  }
};

for (const folder of ["guide", "design", "id"]) {
  const src = resolve(repo, "docs", folder);
  if (existsSync(src)) copyTree(src, resolve(content, folder));
}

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
      link: /components/button/
      variant: minimal
---
`,
);

console.log(`pages: ${made} component pages`);
