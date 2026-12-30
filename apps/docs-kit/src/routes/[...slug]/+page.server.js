import { existsSync, readFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import catalog from "../../lib/catalog.json";

const root = resolve(process.cwd(), "generated");
const manifest = JSON.parse(readFileSync("static/islands/.vite/manifest.json", "utf8"));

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
  return { title, css, styles: islandStyles(html), app: sliceApp(html, start) };
}

// Link each island stylesheet in the head so the first paint has its layout.
function islandStyles(html) {
  if (html.includes('class="code-guide reading ')) {
    const styles = ["/sections.css"];
    if (html.includes('class="component-index"')) styles.push("/components.css");
    return manifestStyles(html, styles);
  }
  if (html.includes('class="code-guide component-guide"')) {
    return manifestStyles(html, ["/components.css"]);
  }
  // Standalone examples also need their imported styles before the first paint.
  if (/data-island="(?:blocks|demos|id\/examples)\//.test(html)) return manifestStyles(html);
  const styles = [];
  const seen = new Set();
  for (const match of html.matchAll(/data-island="([^"]+)"/g)) {
    const name = basename(match[1]).replace(/\.svelte$/, "");
    if (!name || seen.has(name)) continue;
    seen.add(name);
    const href = "/islands/assets/" + name + ".css";
    if (existsSync(resolve(process.cwd(), "static" + href))) styles.push(href);
  }
  return styles;
}

// A demo can have no stylesheet of its own and still import styled components.
// Follow its static imports once, keeping the component before its demo overrides.
function manifestStyles(html, base = []) {
  const styles = new Set(base);
  const seen = new Set();
  for (const [, path] of html.matchAll(/data-island="([^"]+)"/g)) {
    const key = "../docs/" + path;
    // Keep direct browser imports in sync with the names emitted by Vite.
    if (!path.startsWith(".vitepress/") && manifest[key]?.file !== "examples/" + path.replace(/\.svelte$/, ".js")) {
      throw new Error("Missing public example entry: " + path);
    }
    collect(key);
  }
  return [...styles];

  function collect(key) {
    if (seen.has(key)) return;
    seen.add(key);
    const chunk = manifest[key];
    if (!chunk) throw new Error("Missing island in the Vite manifest: " + key);
    for (const dep of chunk.imports ?? []) collect(dep);
    for (const css of chunk.css ?? []) styles.add("/islands/" + css);
  }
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
