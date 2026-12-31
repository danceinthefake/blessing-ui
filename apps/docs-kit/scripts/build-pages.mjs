// Write one static HTML file for each docs page from the markdown renderer.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { pageHtml } from "./shell.mjs";
import { renderFile } from "./render-md.mjs";
import { closeIslands } from "./islands-ssr.mjs";
import { listPages, searchEntries, sliceApp, text } from "./prove-pages.mjs";

const kit = resolve(import.meta.dirname, "..");
const docs = resolve(kit, "../docs");
const outDir = resolve(kit, "generated");

await main();

async function main() {
  const pages = listPages();
  const css = "/assets/docs.css";
  // The credits pages name SvelteKit, so they differ from the old VitePress HTML.
  const accepted = new Set(["/design/credits", "/id/design/credits"]);
  if (!existsSync(resolve(kit, "static/assets/docs.css"))) throw new Error("Missing stylesheet");
  // A previous SvelteKit build can contain older copy. Only compare with VitePress.
  const previousKitBuild = existsSync(resolve(docs, "dist/_app"));
  let diff = 0;
  let skipped = 0;
  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];
    const app = await pageHtml(page.route, await renderFile(page.file));
    const rel = relative(docs, page.file).replace(/\.md$/, ".html");
    const title = pageTitle(page.file);
    const lang = rel.startsWith("id/") ? "id" : "en";
    const file = resolve(outDir, rel);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, document(lang, title, css, app));
    if (previousKitBuild || !existsSync(page.html)) skipped++;
    else if (text(app) !== text(sliceApp(readFileSync(page.html, "utf8")))) {
      if (!accepted.has(page.route)) diff++;
    }
    if ((i + 1) % 50 === 0 || i === pages.length - 1) {
      console.log("PAGES " + (i + 1) + "/" + pages.length + " diff " + diff + " skipped " + skipped);
    }
  }
  await closeIslands();
  if (diff) throw new Error(diff + " pages differ");
  // Readers only need one language. Keep the search download independent
  // of the size of the other edition.
  // Search should lead to the instructions, never to a bare preview.
  const index = searchEntries().filter(({ url }) => !/(?:-frame|\/site-full|\/(?:layout|stage)-example)$/.test(url));
  for (const id of [false, true]) {
    const entries = index.filter(({ url }) => (url === "/id" || url.startsWith("/id/")) === id);
    writeFileSync(resolve(kit, id ? "static/search-id.json" : "static/search.json"), JSON.stringify(entries));
  }
  console.log("PAGES_DONE " + pages.length);
}

function pageTitle(file) {
  const raw = readFileSync(file, "utf8");
  const meta = frontMeta(raw);
  const title = meta.title || firstHeading(raw);
  const template = meta.titleTemplate || "Blessing UI";
  return escapeText(title + " | " + template);
}

function frontMeta(raw) {
  const out = {};
  if (!raw.startsWith("---\n")) return out;
  const end = raw.indexOf("\n---", 4);
  if (end < 0) return out;
  for (const line of raw.slice(4, end).split("\n")) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) continue;
    out[match[1]] = match[2].trim().replace(/^["']|["']$/g, "");
  }
  return out;
}

function firstHeading(raw) {
  const body = raw.replace(/^---\n[\s\S]*?\n---\n/, "");
  return body.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? "Blessing UI";
}

function escapeText(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function document(lang, title, css, app) {
  return `<!DOCTYPE html>
<html lang="${lang}" dir="ltr">
<head>
<meta charset="utf-8">
<title>${title}</title>
<link rel="stylesheet" href="${css}">
</head>
<body>
${app}
</body>
</html>
`;
}
