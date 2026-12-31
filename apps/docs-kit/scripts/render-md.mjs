// Renders a docs Markdown page to the same content HTML VitePress puts in .vp-doc.
import { existsSync, readFileSync } from "node:fs";
import { basename, dirname, extname, relative, resolve } from "node:path";
import { parse } from "svelte/compiler";
import MarkdownIt from "markdown-it";
import container from "markdown-it-container";
import { createHighlighter } from "shiki";
import {
  transformerCompactLineOptions,
  transformerNotationDiff,
  transformerNotationErrorLevel,
  transformerNotationFocus,
  transformerNotationHighlight,
} from "@shikijs/transformers";
import { blockCatalog, componentCatalog, componentGuide, exportCount, blockMeta, componentLink } from "./components.mjs";
import { renderIsland } from "./islands-ssr.mjs";

const docs = resolve(import.meta.dirname, "../../docs");
const meta = JSON.parse(readFileSync(resolve(docs, ".vitepress/meta.json"), "utf8"));
const descriptionsId = JSON.parse(readFileSync(resolve(import.meta.dirname, "../id/api.json"), "utf8"));
const zwsp = "\u200b";
const dash = "\u2014";

const langs = [
  "bash",
  "css",
  "diff",
  "html",
  "js",
  "json",
  "markdown",
  "md",
  "shell",
  "svelte",
  "ts",
  "tsx",
  "vue",
  "yaml",
];

let highlighter;

export async function highlight(code, lang) {
  highlighter ??= await createHighlighter({
    themes: ["github-light-high-contrast", "github-dark"],
    langs,
  });
  const name = lang.toLowerCase() || "txt";
  const loaded = highlighter.getLoadedLanguages();
  const use = loaded.includes(name) ? name : "txt";
  return highlighter.codeToHtml(code.trimEnd(), {
    lang: use,
    themes: { light: "github-light-high-contrast", dark: "github-dark" },
    defaultColor: false,
    transformers: [
      transformerNotationDiff({ matchAlgorithm: "v3" }),
      transformerNotationFocus({
        matchAlgorithm: "v3",
        classActiveLine: "has-focus",
        classActivePre: "has-focused-lines",
      }),
      transformerNotationHighlight({ matchAlgorithm: "v3" }),
      transformerNotationErrorLevel({ matchAlgorithm: "v3" }),
      {
        name: "add-class",
        pre(node) {
          this.addClassToHast(node, "vp-code");
        },
      },
      {
        name: "clean-up",
        pre(node) {
          delete node.properties.style;
        },
      },
      transformerCompactLineOptions([]),
      {
        name: "empty-line",
        code(hast) {
          for (const span of hast.children) {
            if (
              span.type === "element" &&
              span.tagName === "span" &&
              Array.isArray(span.properties.class) &&
              span.properties.class.includes("line") &&
              span.children.length === 0
            ) {
              span.children.push({ type: "element", tagName: "wbr", properties: {}, children: [] });
            }
          }
        },
      },
    ],
  });
}

function fence(code, lang, guideLang) {
  if (guideLang) {
    const id = guideLang === "id";
    const label = lang === "sh" ? (id ? "Salin perintah" : "Copy command") : (id ? "Salin kode" : "Copy code");
    return (
      `<div class="language-${lang} vp-adaptive-theme install-code"><div class="code-tools">` +
      `<span>${lang === "sh" ? "Terminal" : lang}</span><span role="status"></span><button type="button" aria-label="${label}">${id ? "Salin" : "Copy"}</button></div>` +
      code + "</div>"
    );
  }
  return (
    `<div class="language-${lang} vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">${lang}</span>` +
    code +
    "</div>"
  );
}

function esc(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function tidy(type) {
  return type.replace(/ \| undefined$/, "").replace(/\bundefined \| /g, "");
}

function cell(type) {
  const text = tidy(type);
  return text === "{}" ? dash : esc(text);
}

function propsTable(name, lang) {
  const row = meta[name];
  if (!row) return `<p>No metadata for <code>${esc(name)}</code> — run <code>pnpm docs:meta</code>.</p>`;
  function description(item) {
    const original = item.description;
    if (!original || lang !== "id") return `<td>${esc(original)}</td>`;
    const text = descriptionsId[original];
    if (!Object.hasOwn(descriptionsId, original) || !text) {
      throw new Error(`Missing Indonesian description for ${name}.${item.name}: ${original}`);
    }
    return `<td>${esc(text)}</td>`;
  }
  const parts = [`<div class="props-table">`];
  const table = (title, headers, rows) => {
    if (!rows.length) return;
    if (lang && rows.every((item) => item.endsWith("<td></td></tr>"))) {
      headers.pop();
      rows = rows.map((item) => item.replace(/<td><\/td><\/tr>$/, "</tr>"));
    }
    const labels = { Name: "Nama", Type: "Tipe", Default: "Bawaan", Description: "Keterangan", Props: "Properti", "Callback props": "Fungsi panggil balik", Snippets: "Snippet", Methods: "Metode" };
    const translate = (text) => lang === "id" ? labels[text] : text;
    const caption = lang ? `<table><caption>${translate(title)}</caption>` : `<h4>${title}</h4><table>`;
    parts.push(`${caption}<thead><tr>${headers.map((h) => `<th scope="col">${translate(h)}</th>`).join("")}</tr></thead><tbody>`);
    for (const item of rows) parts.push(item);
    parts.push("</tbody></table>");
  };
  table(
    "Props",
    ["Name", "Type", "Default", "Description"],
    row.props.map((prop) => {
      const label = prop.bindable ? "bind:" + prop.name : prop.name;
      const mark = prop.required ? `<span class="props-table__req">*</span>` : "";
      const fallback = prop.default ? `<code>${esc(prop.default)}</code>` : `<span>${dash}</span>`;
      return `<tr class="prop"><td><code>${esc(label)}</code>${mark}</td><td><code>${cell(prop.type)}</code></td><td>${fallback}</td>${description(prop)}</tr>`;
    }),
  );
  table(
    "Callback props",
    ["Name", "Type", "Description"],
    // Only onclick is an explicit Button callback in the advertised release.
    row.events.filter((event) => name !== "BlessButton" || event.name === "onclick").map(
      (item) =>
        `<tr><td><code>${esc(item.name)}</code></td><td><code>${cell(item.type)}</code></td>${description(item)}</tr>`,
    ),
  );
  table(
    "Snippets",
    ["Name", "Type", "Description"],
    row.slots.map(
      (item) =>
        `<tr><td><code>${esc(item.name)}</code></td><td><code>${cell(item.type)}</code></td>${description(item)}</tr>`,
    ),
  );
  table(
    "Methods",
    ["Name", "Type", "Description"],
    row.exposed.map(
      (item) =>
        `<tr><td><code>${esc(item.name)}</code></td><td><code>${cell(item.type)}</code></td>${description(item)}</tr>`,
    ),
  );
  parts.push("</div>");
  return parts.join("");
}

function slugify(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

function createMarkdown() {
  const md = new MarkdownIt({ html: true, linkify: true, typographer: false });
  md.linkify.set({ fuzzyLink: false });
  md.renderer.rules.fence = (tokens, idx, _options, env) => {
    const token = tokens[idx];
    const info = token.info.replace(/\[.*\]/, "").replace(/ active$/, "").replace(/ active /, " ").trim();
    const lang = (info.split(/\s+/)[0] || "txt").replace(/^ansi$/, "");
    const active = / active( |$)/.test(token.info) ? " active" : "";
    env.fences ??= [];
    const slot = env.fences.length;
    env.fences.push({ code: token.content, lang, active });
    return `%%FENCE${slot}%%`;
  };
  // Keep column context when a narrow screen stacks a row's cells.
  md.core.ruler.after("inline", "reading-table", ({ env, tokens }) => {
    if (!env.reading) return;
    const roles = { table: "table", thead: "rowgroup", tbody: "rowgroup", tr: "row", th: "columnheader", td: "cell" };
    const labels = [];
    let column = 0;
    for (const [i, token] of tokens.entries()) {
      if (token.nesting !== 1 || !roles[token.tag]) continue;
      token.attrSet("role", roles[token.tag]);
      if (token.tag === "table") labels.length = 0;
      if (token.tag === "tr") column = 0;
      if (token.tag === "th") {
        token.attrSet("scope", "col");
        labels.push(tokens[i + 1].content);
      }
      if (token.tag === "td") token.attrSet("data-heading", labels[column++]);
    }
  });
  md.renderer.rules.heading_open = (tokens, idx) => {
    const inline = tokens[idx + 1];
    let content = inline?.content || "";
    const explicit = content.match(/\s\{#([^}\s]+)\}\s*$/);
    if (explicit) {
      content = content.replace(/\s\{#[^}\s]+\}\s*$/, "");
      inline.content = content;
      const last = inline.children?.findLast?.((token) => token.type === "text");
      if (last) last.content = last.content.replace(/\s\{#[^}\s]+\}\s*$/, "");
    }
    const id = explicit ? explicit[1] : slugify(content);
    tokens[idx].meta = id;
    return `<${tokens[idx].tag} id="${id}" tabindex="-1">`;
  };
  md.renderer.rules.heading_close = (tokens, idx, options, env) => {
    const open = tokens[idx - 2];
    const id = open?.meta || "";
    const inline = tokens[idx - 1];
    const label = esc(inline?.content || "");
    return ` <a class="header-anchor" href="#${id}" aria-label="${env.language === "id" ? "Tautan ke" : "Permalink to"} &quot;${label}&quot;">${zwsp}</a></${tokens[idx].tag}>`;
  };
  const box = (klass, title) => {
    md.use(container, klass, {
      render(tokens, idx) {
        const token = tokens[idx];
        const info = token.info.trim().slice(klass.length).trim();
        if (token.nesting === 1) {
          const text = md.renderInline(info || title);
          return `<div class="${klass} custom-block"><p class="custom-block-title">${text}</p>\n`;
        }
        return "</div>\n";
      },
    });
  };
  box("tip", "TIP");
  box("info", "INFO");
  box("warning", "WARNING");
  box("danger", "DANGER");
  md.use(container, "code-group", {
    render(tokens, idx) {
      if (tokens[idx].nesting !== 1) return "</div></div>\n";
      let tabs = "";
      let checked = "checked";
      let n = 0;
      for (let i = idx + 1; !(tokens[i].nesting === -1 && tokens[i].type === "container_code-group_close"); i++) {
        if (tokens[i].type !== "fence") continue;
        const title = tokens[i].info.match(/\[([^\]]*)\]/)?.[1];
        if (!title) continue;
        const id = "tab-" + n++;
        tabs += `<input type="radio" name="group-code" id="${id}" ${checked}><label data-title="${esc(title)}" for="${id}">${esc(title)}</label>`;
        if (checked) tokens[i].info += " active";
        checked = "";
      }
      return `<div class="vp-code-group vp-adaptive-theme"><div class="tabs">${tabs}</div><div class="blocks">\n`;
    },
  });
  return md;
}

const markdown = createMarkdown();

function importsOf(script) {
  const map = new Map();
  for (const match of script.matchAll(/import\s+(\w+)\s+from\s+"([^"]+)"/g)) {
    map.set(match[1], match[2].replace(/\?island$/, ""));
  }
  return map;
}

function pageProps(name, attrs, lang) {
  const sample = (stem) => readFileSync(resolve(docs, `demos/${stem}${lang === "id" ? "Id" : ""}.svelte`), "utf8").trimEnd();
  if (name === "ButtonLab") return { lang, source: sample("FirstButton") };
  if (name !== "ExcerptLab") return { lang: attr(attrs, "lang") || "en", base: "/" };
  const passage = attr(attrs, "passage");
  if (!["chapter", "handover"].includes(passage)) throw new Error("Unknown passage");
  const source = sample(passage === "chapter" ? "ExcerptChapter" : "ExcerptHandover");
  return { lang, passage, source, ...excerptContent(source) };
}

// The standalone examples own the story and translations. Read their static
// content once at build time so the preview never evaluates a code sample.
function excerptContent(source) {
  const card = parse(source, { modern: true }).fragment.nodes.find((node) => node.name === "BlessExcerpt");
  const value = (name) => card.attributes.find((attr) => attr.name === name)?.value;
  const properties = value("labels")?.expression.properties ?? [];
  const labels = Object.fromEntries(properties.map(({ key, value }) => [key.name, value.value]));
  const paragraphs = card.fragment.nodes.filter((node) => node.type !== "Text").map((node) => {
    const [text, more] = node.fragment.nodes;
    if (node.name !== "p" || more || text.type !== "Text") throw new Error("Expected a plain Excerpt paragraph");
    return text.data.trim().replace(/\s+/g, " ");
  });
  return { title: value("title")[0].data, subtitle: value("subtitle")[0].data, labels, paragraphs };
}

function examplePath(dir, spec) {
  const file = resolve(dir, spec);
  const path = relative(docs, file).replaceAll("\\", "/");
  if (!relative(docs, dir).replaceAll("\\", "/").match(/^id(\/|$)/)) return file;
  if (!path.startsWith("demos/") || path.endsWith("Id.svelte")) return file;
  return resolve(docs, "id/examples", path);
}

async function demoHtml(demo, dir, imports, lang, index) {
  const islands = [];
  for (const match of demo.inner.matchAll(/<([A-Z][A-Za-z0-9]*)([^>]*)\/>/g)) {
    const spec = imports.get(match[1]);
    if (!spec) continue;
    islands.push(await islandBox(examplePath(dir, spec)));
  }
  let code = "";
  const include = demo.inner.match(/^<<<\s+(\S+)/m);
  if (include) {
    const file = examplePath(dir, include[1]);
    const ext = extname(file).slice(1) || "txt";
    code = fence(await highlight(readFileSync(file, "utf8"), ext), ext, lang);
  }
  const title = demo.title ? `<div class="demo__title">${esc(demo.title)}</div>` : "";
  const pad = demo.padded ? "demo__preview--padded " : "";
  const show = lang === "id" ? "Lihat kode" : "Show code";
  const bar = code
    ? `<div class="demo__bar"><button type="button" class="demo__toggle" aria-expanded="false" aria-controls="sample-${index}">${show}</button></div><div id="sample-${index}" class="demo__code" style="display:none;">${code}</div>`
    : "";
  return `<div class="demo">${title}<div class="${pad}demo__preview vp-raw">${islands.join("")}</div>${bar}</div>`;
}

async function islandBox(file, props = {}) {
  const id = relative(docs, file).split("\\").join("/");
  const bodyHtml = await renderIsland(file, props);
  return `<div class="svelte-island" data-island="${esc(id)}" data-props="${esc(JSON.stringify(props))}">${bodyHtml}</div>`;
}

function blockHtml(spec) {
  const { id } = spec;
  const title = id ? `Pratinjau ${spec.title}` : `${spec.title} preview`;
  const note = id ? "<p>Kode dari paket npm memakai teks bawaan. Pratinjau memakai Bahasa Indonesia.</p>" : "";
  const names = Object.keys(spec.files).sort((a, b) =>
    a === "index.svelte" ? -1 : b === "index.svelte" ? 1 : a.localeCompare(b),
  );
  const width = spec.fullPage
    ? `<a href="${esc(spec.fullPage)}" class="block__open">${id ? "Buka halaman penuh" : "Open full page"}</a>`
    : `<div class="block__seg" role="group" aria-label="${id ? "Lebar pratinjau" : "Preview width"}">
        <button type="button" data-width="desktop" aria-pressed="true">Desktop</button>
        <button type="button" data-width="phone" aria-pressed="false">${id ? "Ponsel" : "Phone"}</button>
      </div>`;
  const height = Number.parseInt(spec.height, 10) || 0;
  const preview = spec.fullPage ? "" : `<div class="block__preview--desktop block__preview">
    <iframe src="${esc(spec.frame)}" class="block__frame" style="height:${height}px;" title="${esc(title)}"></iframe>
  </div>`;
  const options = names.map((name) => `<option>${esc(name)}</option>`).join("");
  const used = spec.components.length
    ? `<div class="block__used"><strong>${id ? "Komponen" : "Components"}</strong>${spec.components.map((name) => componentLink(name, id)).join(" ")}</div>`
    : "";
  return `<div class="block-links"><a href="${id ? "/id" : ""}/blocks/">${id ? "Semua blok" : "All blocks"}</a><a href="#into-your-app">${id ? "Pakai di aplikasi" : "Into your app"}</a></div>
  <div class="block" data-source="/block-src/${esc(spec.slug)}.json">
    <div class="block__bar">${width}
      <button type="button" class="block__toggle" aria-controls="block-source" aria-expanded="false">${id ? "Lihat kode" : "Show code"}</button>
    </div>
    <div class="block__code" hidden id="block-source">
      ${note}
      <div class="block__tabs">
        <label>${id ? "Berkas" : "File"}<select>${options}</select></label>
        <button type="button" data-copy="file">${id ? "Salin berkas" : "Copy file"}</button>
        <button type="button" data-copy="all">${id ? "Salin semua" : "Copy all"}</button>
      </div>
      <div role="status"></div>
      <textarea hidden readonly aria-label="${id ? "Salin kode secara manual" : "Copy source manually"}"></textarea>
      <pre class="block__src" tabindex="0"><code>${esc(spec.files[names[0]])}</code></pre>
    </div>
    ${preview}
  </div>${used}`;
}

function attr(attrs, name) {
  return attrs.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? "";
}

function cardItems(raw) {
  const items = [];
  for (const match of raw.matchAll(/\{([\s\S]*?)\}/g)) {
    const field = (name) => match[1].match(new RegExp(`${name}:\\s*'([^']*)'`))?.[1] ?? "";
    items.push({
      title: field("title"),
      text: field("text"),
      link: field("link"),
    });
  }
  return items;
}

export async function renderFile(file) {
  const raw = readFileSync(file, "utf8");
  const script = raw.match(/<script setup>([\s\S]*?)<\/script>/)?.[1] ?? "";
  const imports = importsOf(script);
  let body = raw
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .replace(/<script setup>[\s\S]*?<\/script>/g, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, "");
  const rel = relative(docs, file).split("\\").join("/");
  const component = /^(id\/)?components\/([^/]+)\.md$/.exec(rel);
  const language = rel.startsWith("id/") ? "id" : "en";
  if (component) {
    const slug = component[2];
    body = slug === "index"
      ? body.replace("<ComponentCatalog />", () => componentCatalog(language === "id"))
      : componentGuide(body, slug, language === "id");
  }
  if (rel === "blocks/index.md" || rel === "id/blocks/index.md") {
    body = body.replace("<BlockCatalog />", () => blockCatalog(language === "id"));
  }
  const article = /^(?:id\/)?(guide|design|blocks)\/(.+)\.md$/.exec(rel);
  const reading = article && !/^layout: page$/m.test(raw);
  const guideLang = component || reading ? language : undefined;
  const demos = [];
  body = body.replace(/<Demo\b([^>]*)>([\s\S]*?)<\/Demo>/g, (_, attrs, inner) => {
    const title = attrs.match(/title="([^"]*)"/)?.[1] ?? "";
    const padded = !/padded="false"/.test(attrs);
    const slot = demos.length;
    demos.push({ title, padded, inner });
    return `\n\n<div data-demo-slot="${slot}"></div>\n\n`;
  });
  body = body.replace(/<PropsTable\s+name="([^"]+)"\s*\/>/g, (_, name) => propsTable(name, guideLang));
  body = body.replace(
    /\[([^\]]+)\]\(([^)]+)\)\{target="_blank"\}/g,
    (_, text, href) => `<a href="${href}" target="_blank">${text}</a>`,
  );
  const includes = [];
  const blocks = [];
  const frames = [];
  const loose = [];
  const pages = [];
  const dir = dirname(file);
  const blockFolder = resolve(docs, "blocks", basename(file, ".md"));
  body = body.replace(/<BlockDemo\b([^>]*)\/>/g, (_, attrs) => {
    const slot = blocks.length;
    blocks.push({
      id: language === "id",
      slug: basename(blockFolder),
      title: raw.match(/^# (.+)$/m)[1],
      // The initial code sample and clipboard must read the same release files.
      files: JSON.parse(
        readFileSync(resolve(import.meta.dirname, "../static/block-src", basename(blockFolder) + ".json"), "utf8"),
      ),
      ...blockMeta(blockFolder),
      frame:
        attrs.match(/:frame="withBase\('([^']*)'\)"/)?.[1] ??
        attrs.match(/:frame="([^"]*)"/)?.[1] ??
        "",
      fullPage: attrs.match(/:full-page="withBase\('([^']*)'\)"/)?.[1] ?? "",
    });
    return `\n\n<div data-block-slot="${slot}"></div>\n\n`;
  });
  body = body.replace(/<ChapterCards\b([^>]*)\/>/g, (whole, attrs) => {
    const raw = attrs.match(/:items="(\[[\s\S]*\])"/)?.[1];
    if (!raw) return whole;
    const links = cardItems(raw).map(({ link, title, text }) =>
      `<li><a href="${esc(link)}"><strong>${esc(title)}</strong><span>${esc(text)}</span></a></li>`);
    return `<ul class="chapter-links vp-raw">${links.join("")}</ul>`;
  });
  body = body.replace(/<BlockFrame>\s*<([A-Z][A-Za-z0-9]*)(?: locale="(id|en)")?\s*\/>\s*<\/BlockFrame>/g, (_, name, locale) => {
    const slot = frames.length;
    frames.push({ name, props: locale ? { locale } : {} });
    return `\n\n<div data-frame-slot="${slot}"></div>\n\n`;
  });
  body = body.replace(/^<([A-Z][A-Za-z0-9]*)\s*\/>\s*$/gm, (whole, name) => {
    if (!imports.has(name)) return whole;
    const slot = loose.length;
    loose.push(name);
    return `\n\n<div data-island-slot="${slot}"></div>\n\n`;
  });
  body = body
    .split(/(```[\s\S]*?```)/g)
    .map((part) => {
      if (part.startsWith("```")) return part;
      return part.replace(/<([A-Z][A-Za-z0-9]*)\s*\/>/g, (whole, name) => {
        if (!imports.has(name)) return whole;
        const slot = loose.length;
        loose.push(name);
        return `<div data-island-slot="${slot}"></div>`;
      });
    })
    .join("");
  body = body.replace(/<(HomeBrochure|InstallExample|ButtonLab|ExpressionLab|ExcerptLab)\b([^>]*)\/>/g, (_, name, attrs) => {
    const slot = pages.length;
    pages.push({
      file: resolve(docs, `.vitepress/islands/${name}.svelte`),
      props: pageProps(name, attrs, language),
    });
    return `\n\n<div data-page-slot="${slot}"></div>\n\n`;
  });
  if (rel === "og.md") {
    body = body.replaceAll("{{ count }}", String(exportCount));
    body = body.replace(/:src="withBase\('([^']*)'\)"/g, (_, href) => `src="${href}"`);
    body = body.replace(/<OgShot\b([^>]*)\/>/g, (_, attrs) => {
      const slot = pages.length;
      pages.push({
        file: resolve(docs, ".vitepress/islands/OgShot.svelte"),
        props: { src: attrs.match(/\ssrc="([^"]*)"/)?.[1] ?? "" },
      });
      return `\n\n<div data-page-slot="${slot}"></div>\n\n`;
    });
  }
  body = body.replace(/<Site\b([^>]*)\/>/g, (_, attrs) => {
    const slot = pages.length;
    pages.push({
      file: resolve(docs, language === "id" ? "id/examples/SiteFull.svelte" : ".vitepress/islands/SiteFull.svelte"),
      props: { back: attrs.match(/withBase\('([^']*)'\)/)?.[1] || "/blocks/" },
    });
    return `\n\n<div data-page-slot="${slot}"></div>\n\n`;
  });
  body = body.replace(/^<<<\s+(\S+)\s*$/gm, (_, spec) => {
    const slot = includes.length;
    includes.push(examplePath(dir, spec));
    return `\n\n%%INCLUDE${slot}%%\n\n`;
  });
  const env = { reading, language };
  let html = markdown.render(body, env);
  for (let i = 0; i < (env.fences?.length ?? 0); i++) {
    const item = env.fences[i];
    const block = fence(await highlight(item.code, item.lang), item.lang, guideLang).replace(
      "vp-adaptive-theme",
      "vp-adaptive-theme" + item.active,
    );
    html = html.replace(`%%FENCE${i}%%`, () => block);
  }
  for (let i = 0; i < includes.length; i++) {
    const ext = extname(includes[i]).slice(1) || "txt";
    const block = fence(await highlight(readFileSync(includes[i], "utf8"), ext), ext, guideLang);
    html = html.replace(`<p>%%INCLUDE${i}%%</p>\n`, () => block);
    html = html.replace(`%%INCLUDE${i}%%`, () => block);
  }
  for (let i = 0; i < demos.length; i++) {
    const demo = await demoHtml(demos[i], dir, imports, guideLang, i);
    html = html.replace(`<div data-demo-slot="${i}"></div>`, () => demo);
  }
  for (let i = 0; i < blocks.length; i++) {
    html = html.replace(`<div data-block-slot="${i}"></div>`, () => blockHtml(blocks[i]));
  }
  for (let i = 0; i < frames.length; i++) {
    const { name, props } = frames[i];
    const frame = `<div class="block-frame">${await islandBox(resolve(dir, imports.get(name)), props)}</div>`;
    html = html.replace(`<div data-frame-slot="${i}"></div>`, () => frame);
  }
  for (let i = 0; i < loose.length; i++) {
    const island = await islandBox(examplePath(dir, imports.get(loose[i])));
    html = html.replace(`<div data-island-slot="${i}"></div>`, () => island);
  }
  for (let i = 0; i < pages.length; i++) {
    const island = await islandBox(pages[i].file, pages[i].props);
    html = html.replace(`<div data-page-slot="${i}"></div>`, () => island);
  }
  if (component) return `<div class="code-guide component-guide">${html}</div>`;
  if (!reading) return html;
  const [, section, slug] = article;
  const kind = slug === "index" ? "section-index" : "section-page";
  const install = section === "guide" && slug === "install" ? " install-guide" : "";
  return `<div class="code-guide reading ${section}-docs ${kind}${install}">${html}</div>`;
}
