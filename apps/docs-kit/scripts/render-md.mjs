// Renders a docs Markdown page to the same content HTML VitePress puts in .vp-doc.
import { existsSync, readFileSync } from "node:fs";
import { basename, dirname, extname, relative, resolve } from "node:path";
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
import { renderIsland } from "./islands-ssr.mjs";

const docs = resolve(import.meta.dirname, "../../docs");
const meta = JSON.parse(readFileSync(resolve(docs, ".vitepress/meta.json"), "utf8"));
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
  const descriptions = {
    href: "Menampilkan <a> jika diisi",
    block: "Memenuhi lebar wadah",
    icon: "Hanya ikon dengan jarak yang sama di setiap sisi",
  };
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
      return `<tr class="prop"><td><code>${esc(label)}</code>${mark}</td><td><code>${cell(prop.type)}</code></td><td>${fallback}</td><td>${esc(lang === "id" ? descriptions[prop.name] ?? prop.description : prop.description)}</td></tr>`;
    }),
  );
  table(
    "Callback props",
    ["Name", "Type", "Description"],
    // Only onclick is an explicit Button callback in the advertised release.
    row.events.filter((event) => name !== "BlessButton" || event.name === "onclick").map(
      (item) =>
        `<tr><td><code>${esc(item.name)}</code></td><td><code>${cell(item.type)}</code></td><td>${esc(item.description)}</td></tr>`,
    ),
  );
  table(
    "Snippets",
    ["Name", "Type", "Description"],
    row.slots.map(
      (item) =>
        `<tr><td><code>${esc(item.name)}</code></td><td><code>${cell(item.type)}</code></td><td>${esc(item.description)}</td></tr>`,
    ),
  );
  table(
    "Methods",
    ["Name", "Type", "Description"],
    row.exposed.map(
      (item) =>
        `<tr><td><code>${esc(item.name)}</code></td><td><code>${cell(item.type)}</code></td><td>${esc(item.description)}</td></tr>`,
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
  md.renderer.rules.heading_close = (tokens, idx) => {
    const open = tokens[idx - 2];
    const id = open?.meta || "";
    const inline = tokens[idx - 1];
    const label = esc(inline?.content || "");
    return ` <a class="header-anchor" href="#${id}" aria-label="Permalink to &quot;${label}&quot;">${zwsp}</a></${tokens[idx].tag}>`;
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

async function demoHtml(demo, dir, imports, lang, index) {
  const islands = [];
  for (const match of demo.inner.matchAll(/<([A-Z][A-Za-z0-9]*)([^>]*)\/>/g)) {
    const spec = imports.get(match[1]);
    if (!spec) continue;
    islands.push(await islandBox(resolve(dir, spec)));
  }
  let code = "";
  const include = demo.inner.match(/^<<<\s+(\S+)/m);
  if (include) {
    const file = resolve(dir, include[1]);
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

function componentGroups() {
  const src = readFileSync(resolve(docs, ".vitepress/components.ts"), "utf8");
  return new Function(`return ${jsArray(src, "export const groups")}`)();
}

function componentCatalog() {
  const groups = componentGroups();
  const scope = countAttr();
  const total = groups.reduce((n, group) => n + group.items.length, 0);
  const count = new Set(groups.flatMap((group) => group.items.flatMap((entry) => [entry.name, ...(entry.also ?? [])]))).size;
  const html = groups
    .map((group) => {
      const items = [...group.items]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((entry) => ({
          title: entry.name.replace(/^Bless/, ""),
          text: entry.text,
          link: `/components/${entry.slug}`,
        }));
      return `<div><h2>${esc(group.title)} <small class="count"${scope}>${group.items.length}</small></h2>${cardsHtml(items)}</div>`;
    })
    .join("");
  return { total, count, groups: groups.length, html };
}

function countAttr() {
  const file = resolve(import.meta.dirname, "../static/assets/docs.css");
  if (!existsSync(file)) return "";
  const hash = readFileSync(file, "utf8").match(/\.count\[data-v-([a-z0-9]+)\]\{/)?.[1] ?? "";
  return hash ? ` data-v-${hash}` : "";
}

function blockCatalog() {
  const blocks = JSON.parse(readFileSync(resolve(docs, ".vitepress/blocks.json"), "utf8"));
  const groups = [...new Set(blocks.map((block) => block.group))];
  return groups
    .map((group) => {
      const items = blocks
        .filter((block) => block.group === group)
        .map((block) => ({
          title: block.title,
          text: block.summary,
          link: `/blocks/${block.slug}`,
          img: `/preview-${block.slug}.png`,
          imgDark: `/preview-${block.slug}-dark.png`,
        }));
      return `<div><h2>${esc(group)}</h2>${cardsHtml(items)}</div>`;
    })
    .join("");
}

function blockMeta(folder) {
  const src = readFileSync(resolve(folder, "meta.ts"), "utf8");
  const list = src.match(/components:\s*\[([\s\S]*?)\]/)?.[1] ?? "";
  return {
    components: [...list.matchAll(/"([^"]*)"/g)].map((match) => match[1]),
    height: src.match(/height:\s*"([^"]*)"/)?.[1] ?? "",
  };
}

function blockHtml(spec) {
  const names = Object.keys(spec.files).sort((a, b) =>
    a === "index.svelte" ? -1 : b === "index.svelte" ? 1 : a.localeCompare(b),
  );
  const seg = spec.fullPage
    ? "<!---->"
    : `<div class="block__seg" role="group" aria-label="Preview width"><button type="button" aria-pressed="true"> Desktop </button><button type="button" aria-pressed="false"> Phone </button></div>`;
  const used = spec.components.length
    ? `<span class="block__used">${esc(spec.components.join(" · "))}</span>`
    : "";
  const open = spec.fullPage ? "true" : "false";
  const label = spec.fullPage ? "Hide code" : "Show code";
  const px = spec.height ? Number.parseInt(spec.height, 10) || 0 : 0;
  const stage = spec.fullPage
    ? `<div class="block__full"><a href="${esc(spec.fullPage)}" class="block__open">Open full page ↗</a></div>`
    : `<div class="block__preview--desktop block__preview" style="${spec.height ? `min-height:${px}px;` : ""}"><iframe src="${esc(spec.frame)}" class="block__frame" style="height:${px}px;" title="${esc((spec.components[0] || "Block") + " preview")}"></iframe></div>`;
  const tabs = names
    .map(
      (name, index) =>
        `<button type="button" role="tab" aria-selected="${index === 0 ? "true" : "false"}">${esc(name)}</button>`,
    )
    .join("");
  const codeStyle = spec.fullPage ? "" : "display:none;";
  return `<div class="block"><div class="block__bar">${seg}${used}<button type="button" class="block__toggle" aria-expanded="${open}">${label}</button><button type="button" class="block__toggle">Copy all</button></div>${stage}<div class="block__code" style="${codeStyle}"><div class="block__tabs" role="tablist">${tabs}<span style="flex:1;"></span><button type="button" class="block__toggle">Copy file</button></div><pre class="block__src"><code>${esc(spec.files[names[0]] ?? "")}</code></pre></div></div>`;
}

const heroArt = `<svg class="hero-frame__art" data-v-6fc0afbe viewBox="0 0 800 84" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="bless-hero-bloom" cx="10%" cy="0%" r="58%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.82"></stop><stop offset="52%" stop-color="#ffffff" stop-opacity="0.2"></stop><stop offset="100%" stop-color="#ffffff" stop-opacity="0"></stop></radialGradient><path id="bless-hero-petal" d="M0,-8 C3.6,-6 6,-1.6 4.4,4.4 C2.6,8 -2.6,8 -4.4,4.4 C-6,-1.6 -3.6,-6 -1.3,-8 L0,-5.8 L1.3,-8 Z"></path></defs><rect width="800" height="84" fill="url(#bless-hero-bloom)"></rect><path d="M-20 76 Q220 34 450 66 T820 42 L820 92 L-20 92 Z" fill="#ffffff" opacity="0.16"></path><g fill="#ffffff"><use href="#bless-hero-petal" transform="translate(132 26) rotate(32) scale(1.05)" opacity="0.86"></use><use href="#bless-hero-petal" transform="translate(274 52) rotate(-40) scale(0.78)" opacity="0.62"></use><use href="#bless-hero-petal" transform="translate(432 22) rotate(54) scale(1.1)" opacity="0.88"></use><use href="#bless-hero-petal" transform="translate(578 48) rotate(-28) scale(0.84)" opacity="0.7"></use><use href="#bless-hero-petal" transform="translate(696 20) rotate(44) scale(0.92)" opacity="0.8"></use></g></svg>`;

function attr(attrs, name) {
  return attrs.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? "";
}

function eyecatchHtml(attrs, inner) {
  const num = attr(attrs, "num");
  const level = attrs.match(/:level="(\d)"/)?.[1] ?? "2";
  const accent = /(?:^|\s)accent(?:\s|\/|$)/.test(attrs);
  const klass = accent ? "hero-frame vp-raw hero-frame--accent" : "hero-frame vp-raw";
  const tag = num ? `<span class="hero-frame__tag" data-v-6fc0afbe>VOL ${esc(num)}</span>` : "";
  const wm = num ? `<span class="hero-frame__wm" data-v-6fc0afbe aria-hidden="true" data-num="${esc(num)}"></span>` : "";
  const slot = inner.trim() ? markdown.render(inner.trim()) : "";
  return `<section class="${klass}" data-v-6fc0afbe><div class="hero-frame__ribbon" data-v-6fc0afbe aria-hidden="true">${heroArt}${tag}</div><div class="hero-frame__body" data-v-6fc0afbe>${wm}<div class="hero-frame__copy" data-v-6fc0afbe><span class="hero-frame__chip" data-v-6fc0afbe>${esc(attr(attrs, "kicker"))}</span><h${level} class="hero-frame__title" data-v-6fc0afbe>${esc(attr(attrs, "title"))}</h${level}>${slot}</div></div></section>`;
}

function cardItems(raw) {
  const items = [];
  for (const match of raw.matchAll(/\{([\s\S]*?)\}/g)) {
    const field = (name) => match[1].match(new RegExp(`${name}:\\s*'([^']*)'`))?.[1] ?? "";
    items.push({
      title: field("title"),
      text: field("text"),
      link: field("link"),
      tag: field("tag"),
      img: field("img"),
      imgDark: field("imgDark"),
    });
  }
  return items;
}

function cardsHtml(items) {
  const cards = items
    .map((item) => {
      const img = item.img
        ? `<img src="${esc(item.img)}" alt="" loading="lazy" data-v-023b6cc9 class="${item.imgDark ? "light-only card__img" : "card__img"}">${item.imgDark ? `<img src="${esc(item.imgDark)}" alt="" loading="lazy" data-v-023b6cc9 class="card__img dark-only">` : ""}`
        : "";
      const tag = item.tag ? `<span class="card__tag" data-v-023b6cc9>${esc(item.tag)}</span>` : "";
      const text = item.text ? `<span class="card__text" data-v-023b6cc9>${esc(item.text)}</span>` : "";
      return `<a href="${esc(item.link)}" class="card" data-v-023b6cc9>${img}${tag}<span class="card__title" data-v-023b6cc9>${esc(item.title)}</span>${text}</a>`;
    })
    .join("");
  return `<div class="cards vp-raw" data-v-023b6cc9>${cards}</div>`;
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
  if (rel === "components/index.md") {
    const catalog = componentCatalog();
    body = body
      .replaceAll("{{ componentCount }}", String(catalog.count))
      .replaceAll("{{ groups.length }}", String(catalog.groups))
      .replaceAll("{{ total }}", String(catalog.total))
      .replace(/<div v-for="g in groups"[\s\S]*?<\/div>\s*/, catalog.html);
  }
  if (rel === "blocks/index.md") {
    body = body.replace(/<div v-for="g in groups"[\s\S]*?<\/div>\s*/, blockCatalog());
  }
  const component = /^(id\/)?components\/button\.md$/.test(rel);
  const language = rel.startsWith("id/") ? "id" : "en";
  const guideLang = component || /^(id\/)?guide\/install\.md$/.test(rel) ? language : undefined;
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
  const blockFolder = resolve(dir, basename(file, ".md"));
  body = body.replace(/<BlockDemo\b([^>]*)\/>/g, (_, attrs) => {
    const slot = blocks.length;
    blocks.push({
      // The first code tab and clipboard must read the same release files.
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
  body = body.replace(/<Eyecatch\b([^>]*)>([\s\S]*?)<\/Eyecatch>/g, (_, attrs, inner) => eyecatchHtml(attrs, inner));
  body = body.replace(/<Eyecatch\b([^>]*)\/>/g, (_, attrs) => eyecatchHtml(attrs, ""));
  body = body.replace(/<ChapterCards\b([^>]*)\/>/g, (whole, attrs) => {
    const raw = attrs.match(/:items="(\[[\s\S]*\])"/)?.[1];
    return raw ? cardsHtml(cardItems(raw)) : whole;
  });
  body = body.replace(/<BlockFrame>\s*<([A-Z][A-Za-z0-9]*)\s*\/>\s*<\/BlockFrame>/g, (_, name) => {
    const slot = frames.length;
    frames.push(name);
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
  body = body.replace(/<(HomeBrochure|InstallExample|ButtonLab)\b([^>]*)\/>/g, (_, name, attrs) => {
    const slot = pages.length;
    pages.push({
      file: resolve(docs, `.vitepress/islands/${name}.svelte`),
      props: name === "ButtonLab"
        ? { lang: language, source: readFileSync(resolve(docs, `demos/FirstButton${language === "id" ? "Id" : ""}.svelte`), "utf8").trimEnd() }
        : { lang: attr(attrs, "lang") || "en", base: "/" },
    });
    return `\n\n<div data-page-slot="${slot}"></div>\n\n`;
  });
  if (rel === "og.md") {
    body = body.replaceAll("{{ count }}", String(componentCatalog().count));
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
      file: resolve(docs, ".vitepress/islands/SiteFull.svelte"),
      props: { back: attrs.match(/withBase\('([^']*)'\)/)?.[1] || "/blocks/" },
    });
    return `\n\n<div data-page-slot="${slot}"></div>\n\n`;
  });
  body = body.replace(/^<<<\s+(\S+)\s*$/gm, (_, spec) => {
    const slot = includes.length;
    includes.push(resolve(dir, spec));
    return `\n\n%%INCLUDE${slot}%%\n\n`;
  });
  const env = {};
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
    const frame = `<div class="block-frame">${await islandBox(resolve(dir, imports.get(frames[i])))}</div>`;
    html = html.replace(`<div data-frame-slot="${i}"></div>`, () => frame);
  }
  for (let i = 0; i < loose.length; i++) {
    const island = await islandBox(resolve(dir, imports.get(loose[i])));
    html = html.replace(`<div data-island-slot="${i}"></div>`, () => island);
  }
  for (let i = 0; i < pages.length; i++) {
    const island = await islandBox(pages[i].file, pages[i].props);
    html = html.replace(`<div data-page-slot="${i}"></div>`, () => island);
  }
  if (component) return `<div class="code-guide component-guide">${html}</div>`;
  return guideLang ? `<div class="code-guide install-guide">${html}</div>` : html;
}
