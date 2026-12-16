import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import catalog from "../../lib/catalog.json";

const dist = resolve(process.cwd(), "../docs/dist");

export function entries() {
  return catalog.map((page) => ({ slug: page.slug }));
}

export function load({ params }) {
  const slug = params.slug ?? "";
  const page = catalog.find((item) => item.slug === slug);
  if (!page) throw new Error("Missing page " + slug);
  const html = readFileSync(resolve(dist, page.file), "utf8");
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "Blessing UI";
  const css = html.match(/href="(\/assets\/style\.[^"]+\.css)"/)?.[1];
  if (!css) throw new Error("Missing stylesheet in " + page.file);
  const start = html.indexOf('<div id="app">');
  if (start < 0) throw new Error("Missing app root in " + page.file);
  return { title, css, app: sliceApp(html, start) };
}

function sliceApp(html, start) {
  let depth = 0;
  const tag = /<\/?div\b[^>]*>/g;
  tag.lastIndex = start;
  for (let match = tag.exec(html); match; match = tag.exec(html)) {
    depth += match[0].startsWith("</") ? -1 : 1;
    if (depth === 0) return html.slice(start, match.index + match[0].length);
  }
  throw new Error("Unclosed app root");
}
