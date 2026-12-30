// One registry drives the task, catalog, sidebar order and links from blocks.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { groups } from "../../docs/.vitepress/components.ts";

const docs = resolve(import.meta.dirname, "../../docs");
const groupLabels = {
  Primitives: "Komponen dasar",
  Forms: "Formulir",
  "Layout & navigation": "Tata letak dan navigasi",
  Overlays: "Lapisan dan dialog",
  Conversation: "Percakapan",
  Chart: "Grafik",
  Mobile: "Seluler",
  Media: "Media",
};
export const sections = groups.map(({ title, items }) => ({
  title,
  label: groupLabels[title],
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
// The opening task also describes the guide in the catalog.
const tasks = new Map();
for (const { slug } of entries) {
  const file = resolve(docs, "id/components", slug + ".md");
  if (!existsSync(file)) continue;
  const task = readFileSync(file, "utf8").match(/^# .+\n\n(.+)$/m)?.[1];
  if (!task) throw new Error("Missing Indonesian task for " + slug);
  tasks.set(slug, task.replaceAll("**", "").replace(/\.$/, ""));
}
const catalogScript = readFileSync(resolve(import.meta.dirname, "filter-catalog.js"), "utf8");
const blocks = JSON.parse(readFileSync(resolve(docs, ".vitepress/blocks.json"), "utf8"));
const groupNames = {
  "Official site": "Situs resmi",
  "Accounts and admin": "Akun dan administrasi",
  "People and messages": "Orang dan pesan",
  Work: "Pekerjaan",
  Money: "Keuangan",
  Everyday: "Keseharian",
  "Site frame": "Kerangka situs",
  Shop: "Toko",
  Marketing: "Pemasaran",
};
const examples = new Map();
for (const block of blocks) {
  const { components } = blockMeta(resolve(docs, "blocks", block.slug));
  block.en = blockPage(block.slug, "/blocks/");
  block.id = blockPage(block.slug, "/id/blocks/");
  // The filter also reads the visible title and task. Add only the other language.
  block.en.keywords = [block.slug, block.id.title, block.id.task, ...components].join(" ");
  block.id.keywords = [block.slug, block.en.title, block.en.task, ...components].join(" ");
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

export function componentLink(name, id = false) {
  const item = exportsByName.get(name);
  const prefix = id && tasks.has(item?.slug) ? "/id" : "";
  return item ? `<a href="${prefix}/components/${item.slug}">${name}</a>` : escapeText(name);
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
  const groups = sections.map(({ title, label, items }) => {
    const cards = items.map((item) => {
      const local = id && tasks.has(item?.slug);
      const name = item.name.slice(5);
      const aliases = (item.also ?? []).filter((alias) => exportsByName.get(alias) === item);
      const task = tasks.get(item.slug);
      const text = local ? task : item.text;
      const alternate = task ? (id ? item.text : task) : "";
      return `<a href="${local ? "/id" : ""}/components/${item.slug}" lang="${local ? "id" : "en"}" data-exports="${[item.name, ...aliases].join(" ")}" data-task="${escapeText(alternate)}"><strong>${name}</strong><span>${escapeText(text)}</span></a>`;
    });
    return catalogSection(title, cards, id ? label : title, id);
  });
  return catalogForm(sections.map(({ title }) => title), groups, id);
}

export function blockGroups(id) {
  // Group values stay stable in shared URLs, even when their labels change.
  return [...new Set(blocks.map((block) => block.group))].map((group) => ({
    group,
    label: id ? groupNames[group] : group,
    items: blocks.filter((block) => block.group === group).map((block) => ({
      ...block[id ? "id" : "en"], slug: block.slug,
    })),
  }));
}

export function blockCatalog(id) {
  const sections = blockGroups(id);
  const groups = sections.map(({ group, label, items }) => {
    const cards = items.map(({ slug, title, task, link, keywords }) =>
      `<a href="${link}" data-exports="${escapeText(keywords)}">
        <img alt="" loading="lazy" class="light-only" src="/preview-${slug}.png">
        <img alt="" loading="lazy" class="dark-only" src="/preview-${slug}-dark.png">
        <strong>${escapeText(title)}</strong><span>${escapeText(task)}</span></a>`);
    return catalogSection(group, cards, label, id);
  });
  return catalogForm(sections.map(({ group }) => group), groups, id, blocks.length);
}

function blockPage(slug, root) {
  const link = root + slug;
  const page = readFileSync(resolve(docs, "." + link + ".md"), "utf8");
  const title = page.match(/^# (.+)$/m)?.[1];
  const task = page.match(/<p class="bless-lead">([^<]+)<\/p>/)?.[1];
  if (!title || !task) throw new Error("Missing title or task for " + link);
  return { link, title, task };
}

function catalogSection(title, cards, label = title, id = false) {
  return `<section data-group="${escapeText(title)}"><h2 lang="${id ? "id" : "en"}">${escapeText(label)}</h2><div class="cards">${cards.join("")}</div></section>`;
}

function catalogForm(titles, groups, id, blockCount) {
  const label = id ? "Nama atau tugas" : "Name or task";
  const all = id ? "Semua grup" : "All groups";
  const reset = id ? "Atur ulang" : "Reset";
  const options = titles.map((title) => {
    const label = id ? (blockCount ? groupNames : groupLabels)[title] : title;
    return `<option value="${escapeText(title)}">${escapeText(label)}</option>`;
  }).join("");
  const count = blockCount
    ? `${blockCount} ${id ? "blok" : "blocks"}`
    : `${entries.length} ${id ? "halaman" : "pages"}`;
  const placeholder = blockCount ? (id ? "Lembar waktu, pemesanan…" : "Timesheet, booking…") : "Button, ApprovalFlow…";
  return `<div class="component-index">
<form role="search">
<label>${label}<input name="q" type="search" autocomplete="off" placeholder="${placeholder}" /></label>
<label>${id ? "Grup" : "Group"}<select name="group"><option value="">${all}</option>${options}</select></label>
<button type="reset">${reset}</button>
</form>
<p role="status">${count}</p>
${groups.join("")}

<script>${catalogScript}</script>

</div>`;
}

function blockLinks(item, id) {
  const blocks = Array.from(examples.get(item) ?? []);
  if (!blocks.length) return "";
  // Keep the path back to the approval story visible, even for shared primitives.
  const priority = ["timesheet", "article", "booking", "states"];
  const rank = ({ slug }) => priority.includes(slug) ? priority.indexOf(slug) : priority.length;
  const links = blocks.sort((a, b) => rank(a) - rank(b))
    .map((block) => id ? block.id : block.en)
    .map(({ link, title }) => `<a href="${link}">${escapeText(title)}</a>`);
  const label = id ? "Contoh dalam blok" : "Used in";
  const first = links.splice(0, links.length > 4 ? 1 : links.length);
  const more = id ? `${links.length} blok lainnya` : `${links.length} more blocks`;
  const rest = links.length ? `<details><summary>${more}</summary><div>${links.join("")}</div></details>` : "";
  return `<div class="related-blocks"><strong>${label}</strong>${first.join("")}${rest}</div>`;
}

function escapeText(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
}
