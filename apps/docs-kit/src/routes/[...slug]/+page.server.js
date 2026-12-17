import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import catalog from "../../lib/catalog.json";

const root = resolve(process.cwd(), "generated");

export function entries() {
  return catalog.map((page) => ({ slug: page.slug }));
}

export function load({ params }) {
  const slug = params.slug ?? "";
  const page = catalog.find((item) => item.slug === slug);
  if (!page) throw new Error("Missing page " + slug);
  const html = readFileSync(resolve(root, page.file), "utf8");
  const title = decodeTitle(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "Blessing UI");
  const css = html.match(/href="(\/assets\/(?:docs\.css|style\.[^"]+\.css))"/)?.[1];
  if (!css) throw new Error("Missing stylesheet in " + page.file);
  const start = html.indexOf('<div id="app">');
  if (start < 0) throw new Error("Missing app root in " + page.file);
  return { title, css, app: sliceApp(html, start) };
}

function decodeTitle(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

function sliceApp(html, start) {
  let depth = 0;
  let i = start;
  while (i < html.length) {
    if (html.startsWith("<!--", i)) {
      const end = html.indexOf("-->", i);
      i = end < 0 ? html.length : end + 3;
      continue;
    }
    if (html[i] !== "<") {
      i++;
      continue;
    }
    const end = skipTag(html, i);
    const tag = html.slice(i, end);
    if (/^<div\b/i.test(tag)) depth++;
    else if (/^<\/div\b/i.test(tag)) depth--;
    if (depth === 0) return html.slice(start, end);
    i = end;
  }
  throw new Error("Unclosed app root");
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
