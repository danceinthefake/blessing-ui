import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const investigate = process.argv.includes("--starlight");
const press = process.argv.includes("--sveltepress");
const sites = press
  ? { VitePress: 4295, Candidate: 4298, SvelteKit: 4296, SveltePress: 4299, DocsKit: 4301 }
  : investigate
    ? { Starlight: 4297, Candidate: 4298, VitePress: 4295, SvelteKit: 4296 }
    : { VitePress: 4295, Starlight: 4297, SvelteKit: 4296 };
const routes = {
  "components/button": "Button",
  "components/markdown": "Markdown",
  "guide/conventions": "Conventions",
  "id/guide/conventions": "Konvensi",
};
const report = new URL(
  press ? "./report/sveltepress/" : investigate ? "./report/starlight/" : "./report/",
  import.meta.url,
);
mkdirSync(report, { recursive: true });
const results = [];
const browser = await chromium.launch();
try {
  for (const [route, heading] of Object.entries(routes)) {
    for (const width of [390, 1280]) {
      for (const mood of ["light", "dark"]) await compare(route, heading, width, mood);
    }
  }
  writeFileSync(new URL("results.json", report), JSON.stringify(results, null, 2));
  writeGallery();
} finally {
  await browser.close();
}

async function compare(route, heading, width, mood) {
  const samples = await Promise.all(
    Object.entries(sites).map(async ([site, port]) => {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        colorScheme: mood,
        reducedMotion: "reduce",
        extraHTTPHeaders: { "Accept-Encoding": "identity" },
      });
      try {
        return await sample(page, site, port, route, heading, width, mood);
      } finally {
        await page.close();
      }
    }),
  );
  for (const { image, metrics } of samples) {
    const pixels = pixelmatch(samples[0].image.data, image.data, null, width, 900, {
      threshold: 0.1,
    });
    results.push({
      ...metrics,
      differencePct: Number(((pixels * 100) / (width * 900)).toFixed(2)),
    });
  }
  console.log(heading, width, mood);
}

async function sample(page, site, port, route, heading, width, mood) {
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (/hydration[_ ](mismatch|failed)/i.test(message.text())) errors.push(message.text());
  });
  await page.addInitScript((value) => {
    for (const key of [
      "bless-theme",
      "vitepress-theme-appearance",
      "starlight-theme",
      "SVELTEPRESS_DARK_MODE",
    ])
      localStorage.setItem(key, value);
    performance.setResourceTimingBufferSize(2000);
  }, mood);
  const url =
    "http://localhost:" +
    port +
    "/" +
    route +
    (["Starlight", "Candidate", "SveltePress"].includes(site) ? "/" : "");
  const response = await page.goto(url, { waitUntil: "networkidle" });
  if (!response?.ok()) throw new Error("Failed to load " + url);
  const control =
    heading === "Button"
      ? "button.bless-button"
      : heading === "Markdown"
        ? "textarea[aria-label=Markdown]"
        : null;
  if (control) await page.locator(control).first().waitFor();
  const data = await page.evaluate(
    async ({ html, control }) => {
      await document.fonts.ready;
      const doc = new DOMParser().parseFromString(html, "text/html");
      const resources = performance
        .getEntriesByType("resource")
        .filter((entry) => new URL(entry.name).origin === location.origin);
      const kib = (ext) =>
        Math.round(
          resources
            .filter((entry) => new URL(entry.name).pathname.endsWith(ext))
            .reduce((sum, entry) => sum + entry.decodedBodySize, 0) / 1024,
        );
      return {
        htmlKiB: Math.round(new TextEncoder().encode(html).length / 1024),
        inlineCssKiB: Math.round(
          new TextEncoder().encode(
            Array.from(doc.querySelectorAll("style"), (style) => style.textContent).join(""),
          ).length / 1024,
        ),
        mainLang: doc.querySelector("main")?.lang,
        jsKiB: kib(".js"),
        cssKiB: kib(".css"),
        lang: doc.documentElement.lang,
        title: doc.title,
        headings: Array.from(doc.querySelectorAll("h1"), (el) => el.textContent.trim()),
        ssrControl: control ? !!doc.querySelector(control) : null,
        overflow: Math.max(
          0,
          document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
        background: getComputedStyle(document.body).backgroundColor,
      };
    },
    { html: await response.text(), control },
  );
  if (!data.headings.some((text) => text.includes(heading)))
    throw new Error(url + " unexpected headings " + data.headings);
  const file = [heading, width, mood, site].join("-") + ".png";
  const screenshot = await page.screenshot({ animations: "disabled", caret: "hide" });
  const image = PNG.sync.read(screenshot);
  writeFileSync(new URL(file, report), screenshot);
  if (heading === "Markdown") {
    await page.locator(control).first().fill("# Pilot edit");
    await page.getByRole("heading", { name: "Pilot edit", exact: true }).first().waitFor();
  }
  return { image, metrics: { site, heading, width, mood, file, ...data, errors } };
}

function writeGallery() {
  const columns = Object.keys(sites).length;
  const rows = results.map(
    (r) =>
      "<figure><figcaption>" +
      ({
        Candidate: "Optimized Starlight",
        DocsKit: "SvelteKit full site",
        SvelteKit: "SvelteKit pilot",
      }[r.site] ?? r.site) +
      " · " +
      (r.htmlKiB + r.jsKiB + r.cssKiB) +
      " KiB total" +
      " · " +
      r.htmlKiB +
      " KiB HTML · " +
      r.jsKiB +
      " KiB JS · " +
      r.cssKiB +
      " KiB CSS · " +
      r.differencePct +
      '% changed</figcaption><a href="' +
      r.file +
      '"><img loading="lazy" src="' +
      r.file +
      '"></a></figure>',
  );
  const groups = [];
  for (let i = 0; i < rows.length; i += columns) {
    const { heading, width, mood } = results[i];
    groups.push(
      "<h2>" +
        heading +
        " · " +
        width +
        " × 900 · " +
        mood +
        "</h2><section>" +
        rows.slice(i, i + columns).join("") +
        "</section>",
    );
  }
  writeFileSync(
    new URL("index.html", report),
    '<!doctype html><meta charset="utf-8"><title>Docs comparison</title><style>body{font:16px system-ui;margin:3vw;background:#eee}section{display:flex;gap:1vw}figure{margin:0;flex:1;min-width:0}img{width:100%;max-width:fit-content;margin-top:1em}</style><h1>Docs comparison</h1><p>Changed pixels are relative to ' +
      Object.keys(sites)[0] +
      ". The SvelteKit pilot and SveltePress each cover five pages. Open a screenshot at its original size.</p>" +
      groups.join(""),
  );
}
