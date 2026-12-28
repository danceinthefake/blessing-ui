// Navigation and sidebar HTML for the SvelteKit docs shell.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { renderIsland } from "./islands-ssr.mjs";

const docs = resolve(import.meta.dirname, "../../docs");

const enNav = [
  { text: "Guide", link: "/guide/" },
  { text: "Components", link: "/components/" },
  { text: "Blocks", link: "/blocks/" },
  { text: "Design", link: "/design/" },
];

const idNav = [
  { text: "Panduan", link: "/id/guide/" },
  { text: "Komponen", link: "/components/" },
  { text: "Blok", link: "/blocks/" },
  { text: "Desain", link: "/id/design/" },
];

const guideEn = [
  {
    text: "Start",
    items: [
      { text: "Overview", link: "/guide/" },
      { text: "Install", link: "/guide/install" },
      { text: "Bundle size", link: "/guide/sizes" },
    ],
  },
  {
    text: "Theming",
    items: [
      { text: "Tokens", link: "/guide/tokens" },
      { text: "Palettes", link: "/guide/palettes" },
      { text: "Theme maker", link: "/guide/theme-maker" },
      { text: "Dark mode", link: "/guide/dark-mode" },
      { text: "Motion", link: "/guide/motion" },
      { text: "Fonts", link: "/guide/fonts" },
      { text: "Right-to-left", link: "/guide/rtl" },
      { text: "Translating", link: "/guide/translating" },
    ],
  },
  { text: "Building", items: [{ text: "Conventions", link: "/guide/conventions" }] },
  {
    text: "Reactive helpers",
    items: [
      { text: "Scroll spy", link: "/guide/scroll-spy" },
      { text: "Animate on scroll", link: "/guide/animate-on-scroll" },
      { text: "Gestures", link: "/guide/gestures" },
      { text: "Browser", link: "/guide/browser" },
    ],
  },
];

const guideId = [
  {
    text: "Mulai",
    items: [
      { text: "Ringkasan", link: "/id/guide/" },
      { text: "Instalasi", link: "/id/guide/install" },
      { text: "Ukuran bundle", link: "/id/guide/sizes" },
    ],
  },
  {
    text: "Tema",
    items: [
      { text: "Token", link: "/id/guide/tokens" },
      { text: "Palet", link: "/id/guide/palettes" },
      { text: "Pembuat tema", link: "/id/guide/theme-maker" },
      { text: "Mode gelap", link: "/id/guide/dark-mode" },
      { text: "Gerak", link: "/id/guide/motion" },
      { text: "Font", link: "/id/guide/fonts" },
      { text: "Kanan-ke-kiri", link: "/id/guide/rtl" },
      { text: "Menerjemahkan", link: "/id/guide/translating" },
    ],
  },
  { text: "Membangun", items: [{ text: "Konvensi", link: "/id/guide/conventions" }] },
  {
    text: "Composable",
    items: [
      { text: "Scroll spy", link: "/id/guide/scroll-spy" },
      { text: "Animasi saat menggulir", link: "/id/guide/animate-on-scroll" },
      { text: "Gestur", link: "/id/guide/gestures" },
      { text: "Browser", link: "/id/guide/browser" },
    ],
  },
];

const designEn = [
  {
    text: "Design",
    items: [
      { text: "Design language", link: "/design/" },
      { text: "Brand", link: "/design/brand" },
      { text: "Story", link: "/design/story" },
      { text: "Site types", link: "/design/site-types" },
      { text: "Credits", link: "/design/credits" },
    ],
  },
];

const designId = [
  {
    text: "Desain",
    items: [
      { text: "Bahasa desain", link: "/id/design/" },
      { text: "Merek", link: "/id/design/brand" },
      { text: "Cerita", link: "/id/design/story" },
      { text: "Jenis situs", link: "/id/design/site-types" },
      { text: "Kredit", link: "/id/design/credits" },
    ],
  },
];

function esc(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function jsArray(src, marker) {
  const at = src.indexOf(marker);
  const start = src.indexOf("[", src.indexOf("= [", at));
  let depth = 0;
  let quote = "";
  for (let i = start; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      if (c === "\\") {
        i++;
        continue;
      }
      if (c === quote) quote = "";
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      quote = c;
      continue;
    }
    if (c === "[") depth++;
    else if (c === "]") {
      depth--;
      if (depth === 0) return src.slice(start, i + 1);
    }
  }
  throw new Error("unclosed " + marker);
}

function componentSidebar() {
  const src = readFileSync(resolve(docs, ".vitepress/components.ts"), "utf8");
  const groups = new Function(`return ${jsArray(src, "export const groups")}`)();
  return [
    { text: "Components", items: [{ text: "Overview", link: "/components/" }] },
    ...groups.map((group) => ({
      text: group.title,
      collapsed: false,
      items: [...group.items]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((entry) => ({ text: entry.name.replace(/^Bless/, ""), link: `/components/${entry.slug}` })),
    })),
  ];
}

function blockSidebar() {
  const blocks = JSON.parse(readFileSync(resolve(docs, ".vitepress/blocks.json"), "utf8"));
  const groups = [...new Set(blocks.map((block) => block.group))];
  return [
    { text: "Blocks", items: [{ text: "Overview", link: "/blocks/" }] },
    ...groups.map((group) => ({
      text: group,
      items: blocks.filter((block) => block.group === group).map((block) => ({ text: block.title, link: `/blocks/${block.slug}` })),
    })),
  ];
}

function norm(path) {
  if (path.length > 1) return path.replace(/\/$/, "");
  return path;
}

export function sidebarGroups(path) {
  const page = norm(path);
  if (page.startsWith("/id/guide")) return guideId;
  if (page.startsWith("/id/design")) return designId;
  if (page.startsWith("/components")) return componentSidebar();
  if (page.startsWith("/blocks")) return blockSidebar();
  if (page.startsWith("/design")) return designEn;
  return guideEn;
}

function groupHtml(group, page) {
  const active = group.items.some((item) => norm(item.link) === page);
  const classes = ["VPSidebarItem", "level-0"];
  if (typeof group.collapsed === "boolean") classes.push("collapsible");
  if (active) classes.push("has-active");
  const caret =
    typeof group.collapsed === "boolean"
      ? `<div class="caret" role="button" aria-label="toggle section" tabindex="0" data-v-2f664455><span class="vpi-chevron-right caret-icon" data-v-2f664455></span></div>`
      : "";
  const items = group.items
    .map(
      (item) =>
        `<div class="VPSidebarItem level-1 is-link" data-v-2f664455><div class="item" data-v-2f664455><div class="indicator" data-v-2f664455></div><a class="VPLink link link" href="${esc(item.link)}" data-v-2f664455><p class="text" data-v-2f664455>${esc(item.text)}</p></a></div></div>`,
    )
    .join("");
  return `<div class="no-transition group" data-v-ec3d9d22><section class="${classes.join(" ")}" data-v-ec3d9d22 data-v-2f664455><div class="item" role="button" tabindex="0" data-v-2f664455><div class="indicator" data-v-2f664455></div><h2 class="text" data-v-2f664455>${esc(group.text)}</h2>${caret}</div><div class="items" data-v-2f664455>${items}</div></section></div>`;
}

export function sidebarHtml(path) {
  const page = norm(path);
  const groups = sidebarGroups(path).map((group) => groupHtml(group, page)).join("");
  return `<nav class="nav" id="VPSidebarNav" aria-labelledby="sidebar-aria-label" tabindex="-1" data-v-c1c018a2><span class="visually-hidden" id="sidebar-aria-label" data-v-c1c018a2> Sidebar Navigation </span>${groups}</nav>`;
}

function altPath(path) {
  if (path.startsWith("/id/")) {
    const rest = path.slice(3);
    return rest || "/";
  }
  return "/id" + path;
}

export async function navHtml(path) {
  const id = path.startsWith("/id/");
  const home = pageMeta(path).layout === "home";
  const items = id ? idNav : enNav;
  const current = id ? "Bahasa Indonesia" : "English";
  const other = id ? "English" : "Bahasa Indonesia";
  const langLabel = id ? "Ganti bahasa" : "Change language";
  const appearance = id ? "Tampilan" : "Appearance";
  const alt = esc(altPath(path));
  const links = items
    .map((item) => {
      const on = norm(item.link) === norm(path) ? " active" : "";
      return `<a class="VPLink link VPNavBarMenuLink${on}" data-v-89bd814e data-v-665c7d5b href="${esc(item.link)}" tabindex="0"><span data-v-665c7d5b>${esc(item.text)}</span></a>`;
    })
    .join("");
  const langMenu = `<p class="title" data-v-a6bcdea5>${current}</p><div class="VPMenuLink" data-v-a6bcdea5 data-v-78644e3b><a class="VPLink link" data-v-78644e3b href="${alt}"><span data-v-78644e3b>${other}</span></a></div>`;
  const appearanceSwitch = `<button class="VPSwitch VPSwitchAppearance" type="button" role="switch" aria-checked="false" data-v-031fd4c1 data-v-65c9be39 data-v-f019c57c><span class="check" data-v-f019c57c><span class="icon" data-v-f019c57c><span class="vpi-sun sun" data-v-65c9be39></span><span class="vpi-moon moon" data-v-65c9be39></span></span></span></button>`;
  const extraSwitch = `<button class="VPSwitch VPSwitchAppearance" type="button" role="switch" aria-checked="false" data-v-9d908e03 data-v-65c9be39 data-v-f019c57c><span class="check" data-v-f019c57c><span class="icon" data-v-f019c57c><span class="vpi-sun sun" data-v-65c9be39></span><span class="vpi-moon moon" data-v-65c9be39></span></span></span></button>`;
  const github = `<a class="VPSocialLink no-icon" href="https://github.com/danceinthefake/blessing-ui" aria-label="github" target="_blank" rel="noopener" data-v-6cafb10e data-v-aa5faf27><span class="vpi-social-github"></span></a>`;
  const lang = id ? "id" : "en";
  const controls = await renderIsland(resolve(docs, ".vitepress/islands/NavControls.svelte"), { lang });
  const island = `<div class="svelte-island" data-island=".vitepress/islands/NavControls.svelte" data-props="${esc(JSON.stringify({ lang }))}">${controls}</div>`;
  return `<header class="VPNav" data-v-b495778c data-v-981f7403><div class="VPNavBar" data-v-981f7403 data-v-07baf44f><div class="wrapper" data-v-07baf44f><div class="container" data-v-07baf44f><div class="title" data-v-07baf44f><div class="VPNavBarTitle has-sidebar" data-v-07baf44f data-v-11bc2223><a class="title" data-v-11bc2223 href="/"><img class="VPImage logo" src="/logo.svg" alt data-v-010f5c79><span data-v-11bc2223>Blessing</span></a></div></div><div class="content" data-v-07baf44f><div class="content-body" data-v-07baf44f><div class="VPNavBarSearch search" data-v-07baf44f><div id="local-search"><button type="button" class="DocSearch DocSearch-Button" title="Search" aria-keyshortcuts="Control+k Meta+k"><span class="DocSearch-Button-Container"><span class="vp-icon DocSearch-Search-Icon"></span><span class="DocSearch-Button-Placeholder">Search</span></span><span class="DocSearch-Button-Keys" aria-hidden="true"><kbd class="DocSearch-Button-Key"></kbd><kbd class="DocSearch-Button-Key">K</kbd></span></button></div></div>${home ? '<div id="VPNavScreen">' : ""}<nav class="VPNavBarMenu menu" data-v-07baf44f data-v-89bd814e aria-labelledby="main-nav-aria-label"><span id="main-nav-aria-label" class="visually-hidden" data-v-89bd814e> Main Navigation </span>${links}</nav><div class="VPFlyout VPNavBarTranslations translations" data-v-07baf44f data-v-a6bcdea5 data-v-52998efb><button type="button" class="button" data-v-52998efb aria-haspopup="true" aria-expanded="false" aria-label="${langLabel}"><span class="text" data-v-52998efb><span class="vpi-languages option-icon" data-v-52998efb></span><span class="vpi-chevron-down text-icon" data-v-52998efb></span></span></button><div class="menu" data-v-52998efb><div class="VPMenu" data-v-52998efb data-v-7229fc07><div class="items" data-v-a6bcdea5>${langMenu}</div></div></div></div><div class="VPNavBarAppearance appearance" data-v-07baf44f data-v-031fd4c1>${appearanceSwitch}</div><div class="VPSocialLinks VPNavBarSocialLinks social-links" data-v-07baf44f data-v-40ef45df data-v-6cafb10e>${github}</div><div class="VPFlyout VPNavBarExtra extra" data-v-07baf44f data-v-9d908e03 data-v-52998efb><button type="button" class="button" data-v-52998efb aria-haspopup="true" aria-expanded="false" aria-label="extra navigation"><span class="vpi-more-horizontal icon" data-v-52998efb></span></button><div class="menu" data-v-52998efb><div class="VPMenu" data-v-52998efb data-v-7229fc07><div class="group translations" data-v-9d908e03><p class="trans-title" data-v-9d908e03>${current}</p><div class="VPMenuLink" data-v-9d908e03 data-v-78644e3b><a class="VPLink link" data-v-78644e3b href="${alt}"><span data-v-78644e3b>${other}</span></a></div></div><div class="group" data-v-9d908e03><div class="item appearance" data-v-9d908e03><p class="label" data-v-9d908e03>${appearance}</p><div class="appearance-action" data-v-9d908e03>${extraSwitch}</div></div></div><div class="group" data-v-9d908e03><div class="item social-links" data-v-9d908e03><div class="VPSocialLinks social-links-list" data-v-9d908e03 data-v-6cafb10e>${github}</div></div></div></div></div></div>${island}${home ? "</div>" : ""}<button type="button" class="VPNavBarHamburger hamburger" data-v-07baf44f data-v-05285c10 aria-label="${id ? "Navigasi seluler" : "mobile navigation"}" aria-expanded="false" aria-controls="VPNavScreen"><span class="container" data-v-05285c10><span class="top" data-v-05285c10></span><span class="middle" data-v-05285c10></span><span class="bottom" data-v-05285c10></span></span></button></div></div></div></div><div class="divider" data-v-07baf44f><div class="divider-line" data-v-07baf44f></div></div></div></header>`;
}

export function localNavHtml(path) {
  const meta = pageMeta(path);
  const back = isId(path) ? "Kembali ke atas" : "Return to top";
  if (meta.layout === "home") return "";
  if (meta.layout === "page") {
    return `<div class="VPLocalNav empty fixed" data-v-b495778c data-v-48ba95ef><div class="container"><div class="VPLocalNavOutlineDropdown" style="--vp-vh:0px;"><button>${back}</button></div></div></div>`;
  }
  return `<div class="VPLocalNav has-sidebar empty" data-v-b495778c data-v-48ba95ef><div class="container"><button class="menu" aria-expanded="false" aria-controls="VPSidebarNav"><span class="vpi-align-left menu-icon"></span><span class="menu-text">Menu</span></button><div class="VPLocalNavOutlineDropdown" style="--vp-vh:0px;"><button>${back}</button></div></div></div>`;
}

export function sidebarShell(path) {
  const meta = pageMeta(path);
  if (meta.layout === "home" || meta.layout === "page") return "";
  return `<aside class="VPSidebar" data-v-b495778c data-v-c1c018a2><div class="curtain" data-v-c1c018a2></div>${sidebarHtml(path)}</aside>`;
}

export function outlineHtml(path) {
  if (!showAside(path)) return "";
  const title = isId(path) ? "Di halaman ini" : "On this page";
  return `<nav aria-labelledby="doc-outline-aria-label" class="VPDocAsideOutline" data-v-d7d592d8 data-v-aca7797f><div class="content" data-v-aca7797f><div class="outline-marker" data-v-aca7797f></div><div aria-level="2" class="outline-title" id="doc-outline-aria-label" role="heading" data-v-aca7797f>${title}</div><ul class="VPDocOutlineItem root" data-v-aca7797f data-v-c471090d></ul></div></nav>`;
}

export function asideHtml(path) {
  const outline = outlineHtml(path);
  if (!outline) return "";
  return `<div class="aside" data-v-80ae6385><div class="aside-curtain" data-v-80ae6385></div><div class="aside-container" data-v-80ae6385><div class="aside-content" data-v-80ae6385><div class="VPDocAside" data-v-80ae6385 data-v-d7d592d8>${outline}<div class="spacer" data-v-d7d592d8></div></div></div></div></div>`;
}

export function stripHtml(path) {
  const kicker = stripText(path);
  if (!kicker) return "";
  return `<p class="strip" data-v-69698c92 aria-hidden="true"><span class="strip__dot" data-v-69698c92></span><span data-v-69698c92>${esc(kicker)}</span></p>`;
}

export function docFooterHtml(path) {
  const meta = pageMeta(path);
  if (meta.layout === "home" || meta.layout === "page") return "";
  const id = isId(path);
  const updated = id ? "Terakhir diperbarui" : "Last updated";
  const stamp = updatedStamp(path);
  const when = stamp ? ` datetime="${stamp}"` : "";
  const prevLabel = id ? "Sebelumnya" : "Previous page";
  const nextLabel = id ? "Berikutnya" : "Next page";
  const items = sidebarGroups(path).flatMap((group) => group.items);
  const page = norm(path);
  const index = items.findIndex((item) => norm(item.link) === page);
  const prev = index > 0 ? items[index - 1] : null;
  const next = index >= 0 && index < items.length - 1 ? items[index + 1] : null;
  const emptyPager = `<div class="pager" data-v-3d3ddc6e></div>`;
  const link = (item, kind, label) =>
    `<div class="pager" data-v-3d3ddc6e><a class="VPLink link pager-link ${kind}" data-v-3d3ddc6e href="${esc(item.link)}"><span class="desc" data-v-3d3ddc6e>${label}</span><span class="title" data-v-3d3ddc6e>${esc(item.text)}</span></a></div>`;
  return `<footer class="VPDocFooter" data-v-3d3ddc6e><div class="edit-info" data-v-3d3ddc6e><div class="last-updated" data-v-3d3ddc6e><p class="VPLastUpdated" data-v-5a036794>${updated}: <time${when} data-v-5a036794></time></p></div></div><nav class="prev-next" data-v-3d3ddc6e aria-labelledby="doc-footer-aria-label"><span class="visually-hidden" id="doc-footer-aria-label">Pager</span>${prev ? link(prev, "prev", prevLabel) : emptyPager}${next ? link(next, "next", nextLabel) : emptyPager}</nav></footer>`;
}

const stampCache = new Map();

function updatedStamp(path) {
  const file = pageFile(path);
  if (!file) return "";
  const cached = stampCache.get(file);
  if (cached !== undefined) return cached;
  const result = spawnSync("git", ["log", "-1", "--pretty=%at", "--", file], { encoding: "utf8" });
  const seconds = Number(String(result.stdout || "").trim());
  const iso = Number.isFinite(seconds) && seconds > 0 ? new Date(seconds * 1000).toISOString() : "";
  stampCache.set(file, iso);
  return iso;
}

export function siteFooterHtml(path) {
  const meta = pageMeta(path);
  if (meta.layout === "page") return "";
  const id = isId(path);
  const message = id
    ? "Dirilis dengan Lisensi MIT. Nama karakter dan gambarnya milik pemiliknya masing-masing."
    : "Released under the MIT License. Character names and artwork belong to their owners.";
  const sidebar = meta.layout === "home" ? "" : " has-sidebar";
  return `<footer class="VPFooter${sidebar}" data-v-b495778c data-v-f89a21fa><div class="container" data-v-f89a21fa><p class="message" data-v-f89a21fa>${message}</p><p class="copyright" data-v-f89a21fa>Copyright © 2026 DanceInTheFake</p></div></footer>`;
}

export function docHtml(path, article) {
  const meta = pageMeta(path);
  if (meta.layout === "page") {
    return `${localNavHtml(path)}<div class="VPContent" id="VPContent" data-v-b495778c data-v-2ddaa509><div class="VPPage">${article}</div></div>`;
  }
  if (meta.layout === "home") {
    return `<div class="VPContent" id="VPContent" data-v-b495778c data-v-2ddaa509><div class="VPHome">${article}</div></div>${siteFooterHtml(path)}`;
  }
  const aside = showAside(path) ? " has-aside" : "";
  return `${localNavHtml(path)}${sidebarShell(path)}<div class="VPContent has-sidebar" id="VPContent" data-v-b495778c data-v-2ddaa509><div class="VPDoc has-sidebar${aside}" data-v-2ddaa509 data-v-80ae6385><div class="container" data-v-80ae6385>${asideHtml(path)}<div class="content" data-v-80ae6385><div class="content-container" data-v-80ae6385>${stripHtml(path)}<main class="main"><div class="vp-doc">${article}</div></main>${docFooterHtml(path)}</div></div></div></div></div>${siteFooterHtml(path)}`;
}

export async function pageHtml(path, article) {
  const meta = pageMeta(path);
  const skip = `<span tabindex="-1"></span><a href="#VPContent" class="VPSkipLink visually-hidden">Skip to content</a>`;
  const hosts = await hostsHtml();
  const body = docHtml(path, article);
  const hide = meta.navbar === "false" ? " hide-nav" : "";
  if (meta.layout === "page") return `<div id="app"><div class="Layout${hide}" data-v-b495778c>${skip}${body}${hosts}</div></div>`;
  const nav = await navHtml(path);
  return `<div id="app"><div class="Layout" data-v-b495778c>${skip}${nav}${body}${hosts}</div></div>`;
}

async function hostsHtml() {
  const file = resolve(docs, ".vitepress/islands/Hosts.svelte");
  const body = await renderIsland(file, {});
  return `<div class="svelte-island" data-island=".vitepress/islands/Hosts.svelte" data-props="{}">${body}</div>`;
}

function isId(path) {
  const page = norm(path);
  return page === "/id" || page.startsWith("/id/");
}

function pageMeta(path) {
  const out = {};
  for (const line of frontmatterLines(path)) assignMeta(out, line);
  return out;
}

function assignMeta(out, line) {
  const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
  if (!match) return;
  out[match[1]] = match[2].trim().replace(/^["']|["']$/g, "");
}

function frontmatterLines(path) {
  const file = pageFile(path);
  if (!file) return [];
  const text = readFileSync(file, "utf8");
  if (!text.startsWith("---\n")) return [];
  const end = text.indexOf("\n---", 4);
  if (end < 0) return [];
  return text.slice(4, end).split("\n");
}

function pageFile(path) {
  const page = norm(path);
  if (page === "/") return resolve(docs, "index.md");
  const rel = page.replace(/^\//, "");
  const file = resolve(docs, `${rel}.md`);
  const index = resolve(docs, rel, "index.md");
  if (existsSync(file)) return file;
  if (existsSync(index)) return index;
  return "";
}

function showAside(path) {
  const meta = pageMeta(path);
  if (meta.layout === "home" || meta.layout === "page") return false;
  if (meta.aside === "false") return false;
  return true;
}

function stripText(path) {
  const meta = pageMeta(path);
  if (meta.layout === "home" || meta.layout === "page") return "";
  const file = pageFile(path);
  if (!file || basename(file) === "index.md") return "";
  const page = norm(path);
  const parts = page.replace(/^\/id/, "").split("/");
  const section = parts[1];
  const slug = parts[2] ?? "";
  if (section === "components") {
    const order = componentOrder();
    const index = order.findIndex((entry) => entry.slug === slug);
    if (index < 0) return "";
    return `Volume 02 · ${order[index].group} · ${String(index + 1).padStart(3, "0")}`;
  }
  if (section === "blocks") {
    const blocks = JSON.parse(readFileSync(resolve(docs, ".vitepress/blocks.json"), "utf8"));
    const block = blocks.find((item) => item.slug === slug.replace(/-frame$/, ""));
    return block ? `Volume 03 · ${block.group}` : "";
  }
  if (section === "guide") return `Volume 01 · ${isId(path) ? "Panduan" : "Guide"}`;
  if (section === "design") return `Volume 04 · ${isId(path) ? "Desain" : "Design"}`;
  return "";
}

function componentOrder() {
  const src = readFileSync(resolve(docs, ".vitepress/components.ts"), "utf8");
  const groups = new Function(`return ${jsArray(src, "export const groups")}`)();
  return groups.flatMap((group) =>
    [...group.items]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((entry) => ({ slug: entry.slug, group: group.title })),
  );
}
