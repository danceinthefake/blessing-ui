// One registry drives the task, catalog, sidebar order and links from blocks.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { groups } from "../../docs/.vitepress/components.ts";

const docs = resolve(import.meta.dirname, "../../docs");
export const sections = groups.map(({ title, items }) => ({
  title,
  items: items.toSorted((a, b) => a.name.localeCompare(b.name)),
}));
const entries = sections.flatMap((group) => group.items);
const bySlug = new Map(entries.map((item) => [item.slug, item]));
const exportsByName = new Map();
for (const item of entries) {
  for (const name of item.also ?? []) exportsByName.set(name, item);
}
// Prefer a dedicated page over a shared reference.
for (const item of entries) exportsByName.set(item.name, item);
export const exportCount = exportsByName.size;
export const translated = entries.filter(({ slug }) => existsSync(resolve(docs, "id/components", slug + ".md")));
const blocks = JSON.parse(readFileSync(resolve(docs, ".vitepress/blocks.json"), "utf8"));
const examples = new Map();
for (const block of blocks) {
  const { components } = blockMeta(resolve(docs, "blocks", block.slug));
  for (const name of components) {
    const item = exportsByName.get(name);
    if (!item) continue;
    if (!examples.has(item)) examples.set(item, new Set());
    examples.get(item).add(block);
  }
}

export function blockMeta(folder) {
  const src = readFileSync(resolve(folder, "meta.ts"), "utf8");
  const list = src.match(/components:\s*\[([\s\S]*?)\]/)?.[1] ?? "";
  return {
    components: [...list.matchAll(/"([^"]*)"/g)].map((match) => match[1]),
    height: src.match(/height:\s*"([^"]*)"/)?.[1] ?? "",
  };
}

export function componentLink(name) {
  const item = exportsByName.get(name);
  return item ? `<a href="/components/${item.slug}">${name}</a>` : escapeText(name);
}

export function componentGuide(body, slug, id) {
  const item = bySlug.get(slug);
  if (!item) throw new Error("Missing component entry for " + slug);
  const top = `<nav id="example" tabindex="-1" class="guide-links" aria-label="${id ? "Referensi" : "Reference"}">
<a href="${id ? "/id" : ""}/components/">${id ? "Semua komponen" : "All components"}</a>
<a href="#api">${id ? "Langsung ke API" : "Jump to API"}</a></nav>`;
  // Keep authored multi-step lessons intact. The standard pages start with a
  // short task and their first demo, followed by the original usage guidance.
  const standard = /<p class="bless-lead">[\s\S]*?<\/p>([\s\S]*?)(<Demo\b[\s\S]*?<\/Demo>|\[Open (?:Layout|Stage).*?\{target="_blank"\})/;
  body = body.replace(standard, (_, guidance, sample) => {
    const demo = sample.replace('<Demo title="Basic"', "<Demo");
    return `${item.text}.\n\n${demo}\n\n${guidance.trim()}\n\n`;
  });
  const related = blockLinks(item, id);
  if (related) body = body.replace(/^## API$/m, () => related + "\n\n## API");
  const back = id ? "Kembali ke contoh" : "Back to example";
  return `${top}\n\n${body}\n\n[${back}](#example)\n`;
}

export function componentCatalog(id) {
  const groups = sections.map(({ title, items }) => {
    const cards = items.map((item) => {
      const local = id && translated.includes(item);
      const name = item.name.slice(5);
      const aliases = (item.also ?? []).filter((alias) => exportsByName.get(alias) === item);
      const text = local ? localTasks[item.slug] ?? item.text : item.text;
      return `<a href="${local ? "/id" : ""}/components/${item.slug}" lang="${local ? "id" : "en"}" data-exports="${[item.name, ...aliases].join(" ")}"><strong>${name}</strong><span>${escapeText(text)}</span></a>`;
    });
    return catalogSection(title, cards);
  });
  return catalogForm(sections.map(({ title }) => title), groups, id);
}

export function blockCatalog() {
  const titles = [...new Set(blocks.map((block) => block.group))];
  const groups = titles.map((title) => {
    const items = blocks.filter((block) => block.group === title);
    const cards = items.map(({ slug, title }) => {
      const page = readFileSync(resolve(docs, "blocks", slug + ".md"), "utf8");
      const task = page.match(/<p class="bless-lead">([^<]+)<\/p>/)?.[1];
      if (!task) throw new Error("Missing task for " + slug);
      const { components } = blockMeta(resolve(docs, "blocks", slug));
      return `<a href="/blocks/${slug}" data-exports="${components.join(" ")}">
        <img alt="" loading="lazy" class="light-only" src="/preview-${slug}.png">
        <img alt="" loading="lazy" class="dark-only" src="/preview-${slug}-dark.png">
        <strong>${escapeText(title)}</strong><span>${escapeText(task)}</span></a>`;
    });
    return catalogSection(title, cards);
  });
  return catalogForm(titles, groups, false, blocks.length);
}

function catalogSection(title, cards) {
  return `<section data-group="${escapeText(title)}"><h2 lang="en">${escapeText(title)}</h2><div class="cards">${cards.join("")}</div></section>`;
}

function catalogForm(titles, groups, id, blockCount) {
  const label = id ? "Nama atau tugas" : "Name or task";
  const all = id ? "Semua grup" : "All groups";
  const reset = id ? "Atur ulang" : "Reset";
  const options = titles.map((title) => `<option>${escapeText(title)}</option>`).join("");
  const count = blockCount ? `${blockCount} blocks` : id ? `${entries.length} halaman` : `${entries.length} pages`;
  const placeholder = blockCount ? "Timesheet, booking…" : "Button, ApprovalFlow…";
  return `<div class="component-index">
<form role="search">
<label>${label}<input name="q" type="search" autocomplete="off" placeholder="${placeholder}" /></label>
<label>${id ? "Grup" : "Group"}<select name="group"><option value="">${all}</option>${options}</select></label>
<button type="reset">${reset}</button>
</form>
<p role="status">${count}</p>
${groups.join("")}
</div>`;
}

function blockLinks(item, id) {
  const blocks = Array.from(examples.get(item) ?? []);
  if (!blocks.length) return "";
  // Keep the path back to the approval story visible, even for shared primitives.
  const priority = ["timesheet", "article", "booking", "states"];
  const rank = ({ slug }) => priority.includes(slug) ? priority.indexOf(slug) : priority.length;
  const links = blocks.sort((a, b) => rank(a) - rank(b))
    .map((block) => `<a href="/blocks/${block.slug}" lang="en">${escapeText(block.title)}</a>`);
  const label = id ? "Contoh dalam blok (Inggris)" : "Used in";
  const first = links.splice(0, links.length > 4 ? 1 : links.length);
  const more = id ? `${links.length} blok lainnya` : `${links.length} more blocks`;
  const rest = links.length ? `<details><summary>${more}</summary><div>${links.join("")}</div></details>` : "";
  return `<div class="related-blocks"><strong>${label}</strong>${first.join("")}${rest}</div>`;
}

const localTasks = {
  button: "Tandai bab sebagai sudah dibaca lalu urungkan",
  excerpt: "Perluas kutipan atau buka mode baca",
};

function escapeText(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
}
