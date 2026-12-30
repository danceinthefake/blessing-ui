// Compare each rendered docs page with the current VitePress HTML.
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { pageHtml } from "./shell.mjs";
import { renderFile } from "./render-md.mjs";
import { closeIslands } from "./islands-ssr.mjs";

const kit = resolve(import.meta.dirname, "..");
const docs = resolve(kit, "../docs");
const dist = resolve(docs, "dist");
const outDir = resolve(kit, "generated");
const log = resolve(outDir, "proof.jsonl");

const entry = process.argv[1] ? pathToFileURL(resolve(process.argv[1])).href : "";
if (import.meta.url === entry) await main();

async function main() {
  mkdirSync(outDir, { recursive: true });
  const done = doneRoutes();
  const list = listPages().filter((page) => !done.has(page.route));
  let match = done.size;
  let diff = 0;
  let fail = 0;
  console.log("PROVE start " + list.length + " left, " + done.size + " already match");
  for (let i = 0; i < list.length; i++) {
    const page = list[i];
    const row = await check(page);
    appendFileSync(log, JSON.stringify(row) + "\n");
    if (row.status === "match") match++;
    else if (row.status === "diff") diff++;
    else fail++;
    if (row.status !== "match" || (i + 1) % 10 === 0 || i === list.length - 1) {
      console.log("PROVE " + (i + 1) + "/" + list.length + " " + row.status + " " + page.route + " match " + match + " diff " + diff + " fail " + fail);
    }
  }
  console.log("PROVE_DONE match " + match + " diff " + diff + " fail " + fail);
  await closeIslands();
}

async function check(page) {
  try {
    const article = await renderFile(page.file);
    const ours = text(await pageHtml(page.route, article));
    const distText = text(sliceApp(readFileSync(page.html, "utf8")));
    if (ours === distText) return { status: "match", route: page.route };
    return { status: "diff", route: page.route, ...gap(ours, distText) };
  } catch (error) {
    return { status: "fail", route: page.route, error: String(error).split("\n")[0].slice(0, 240) };
  }
}

function doneRoutes() {
  const routes = new Set();
  if (!existsSync(log)) return routes;
  for (const line of readFileSync(log, "utf8").split("\n")) {
    if (!line) continue;
    const row = JSON.parse(line);
    if (row.status === "match") routes.add(row.route);
  }
  return routes;
}

export function listPages() {
  const pages = [];
  walkDocs(docs, pages);
  pages.sort((a, b) => rank(a.route) - rank(b.route) || a.route.localeCompare(b.route));
  return pages;
}

export function searchEntries() {
  return catalogEntries().map((page) => {
    const html = readSearchHtml(page);
    const rawTitle = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? page.slug;
    const title = decodeSearch(rawTitle).replace(/ \| Blessing UI$/, "");
    const docAt = html.indexOf('<div class="vp-doc">');
    const homeAt = html.indexOf('<div class="VPHome');
    const at = docAt >= 0 ? docAt : homeAt;
    let text = "";
    if (at >= 0) {
      const end = html.indexOf("</main>", at);
      const slice = html.slice(at, end < 0 ? html.length : end);
      text = decodeSearch(
        slice
          .replace(/<script[\s\S]*?<\/script>/gi, " ")
          .replace(/<style[\s\S]*?<\/style>/gi, " ")
          .replace(/<[^>]+>/g, " ")
      )
        .replace(/\s+/g, " ")
        .trim();
    }
    if (!text) {
      text = [...html.matchAll(/<h[123][^>]*>([^<]+)/g)]
        .slice(0, 8)
        .map((match) => decodeSearch(match[1]))
        .join(" ");
    }
    return { url: "/" + page.slug, title, text };
  });
}

export function catalogEntries() {
  return listPages()
    .map((page) => {
      const file = relative(dist, page.html).split("\\").join("/");
      const bare = file.slice(0, -".html".length);
      const slug = bare === "index" ? "" : bare.endsWith("/index") ? bare.slice(0, -"/index".length) : bare;
      return { slug, file };
    })
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

function walkDocs(dir, pages) {
  for (const name of readdirSync(dir)) {
    if (name === "dist" || name === "node_modules" || name.startsWith(".")) continue;
    const from = join(dir, name);
    if (statSync(from).isDirectory()) {
      walkDocs(from, pages);
      continue;
    }
    if (!name.endsWith(".md")) continue;
    const rel = relative(docs, from).split("\\").join("/");
    if (rel === "blocks/README.md") continue;
    const htmlRel = rel.slice(0, -".md".length) + ".html";
    pages.push({ route: routeFor(htmlRel), file: from, html: resolve(dist, htmlRel) });
  }
}

function readSearchHtml(page) {
  const generated = resolve(outDir, page.file);
  if (existsSync(generated)) return readFileSync(generated, "utf8");
  const from = resolve(dist, page.file);
  if (existsSync(from)) return readFileSync(from, "utf8");
  return "";
}

function decodeSearch(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'")
    .replaceAll("&#39;", "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replaceAll("\u200b", "");
}

function routeFor(rel) {
  const bare = rel.slice(0, -".html".length);
  if (bare === "index") return "/";
  if (bare.endsWith("/index")) return "/" + bare.slice(0, -"/index".length) + "/";
  return "/" + bare;
}

function rank(route) {
  if (route === "/" || route === "/id/") return 0;
  if (route.startsWith("/guide") || route.startsWith("/id/guide")) return 1;
  if (route.startsWith("/design") || route.startsWith("/id/design")) return 2;
  if (route.startsWith("/blocks") || route.startsWith("/id/blocks")) return 3;
  if (route.startsWith("/components")) return 4;
  return 5;
}

function gap(ours, distText) {
  const limit = Math.min(ours.length, distText.length);
  let at = 0;
  while (at < limit && ours[at] === distText[at]) at++;
  return {
    at,
    ours: ours.slice(Math.max(0, at - 40), at + 80),
    dist: distText.slice(Math.max(0, at - 40), at + 80),
  };
}

export function sliceApp(html) {
  const start = html.indexOf('<div id="app">');
  const tags = /<\/?div\b[^>]*>/g;
  tags.lastIndex = start;
  let depth = 0;
  for (let match = tags.exec(html); match; match = tags.exec(html)) {
    depth += match[0].startsWith("</") ? -1 : 1;
    if (depth === 0) return html.slice(start, match.index + match[0].length);
  }
  return "";
}

export function text(html) {
  const clean = html.replace(/svelte-[a-z0-9]+/g, "");
  let out = "";
  let i = 0;
  while (i < clean.length) {
    if (clean.startsWith("<!--", i)) {
      const end = clean.indexOf("-->", i);
      i = end < 0 ? clean.length : end + 3;
      out += " ";
      continue;
    }
    if (clean[i] === "<") {
      i = skipTag(clean, i);
      out += " ";
      continue;
    }
    out += clean[i];
    i++;
  }
  return decode(out).replace(/\u200b/g, "").replace(/\s+/g, " ").trim();
}

function skipTag(html, start) {
  let quote = "";
  for (let i = start + 1; i < html.length; i++) {
    const char = html[i];
    if (quote) {
      if (char === quote) quote = "";
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }
    if (char === ">") return i + 1;
  }
  return html.length;
}

function decode(value) {
  let prev = "";
  let next = value;
  while (next !== prev) {
    prev = next;
    next = next
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
      .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)));
  }
  return next;
}
