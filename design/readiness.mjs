// Run on a built site. Keep the JSON lines outside the repo for a paired comparison.
// node design/readiness.mjs http://localhost:4173 > /tmp/review.jsonl
import { chromium } from "playwright";
import { groups } from "../apps/docs/.vitepress/components.ts";
import blocks from "../apps/docs/.vitepress/blocks.json" with { type: "json" };
import { componentPages, ready } from "../e2e/site.mjs";

const base = process.argv[2] ?? "http://localhost:4173";
const catalog = new Map(
  groups.flatMap(({ items }) => items.map((item) => [item.slug, item])),
);
const routes = componentPages()
  .map((route) => {
    const slug = route.split("/").pop();
    const { name, also = [], text } = catalog.get(slug);
    const example = ["layout", "stage"].includes(slug)
      ? "/" + slug + "-example"
      : route;
    return { route: example, exports: [name, ...also], task: text };
  })
  .concat(
    blocks.map(({ slug, summary }) => ({
      route: "/blocks/" + slug + "-frame",
      task: summary,
    })),
  )
  .filter(({ route }) => route.includes(process.argv[3] ?? ""));
if (!routes.length) throw new Error("No matching examples");

const browser = await chromium.launch();
try {
  for (const width of [320, 1366]) {
    const queue = [...routes];
    await Promise.all(Array.from({ length: 3 }, () => review(queue, width)));
  }
} finally {
  await browser.close();
}

async function review(queue, width) {
  const context = await browser.newContext({
    viewport: { width, height: width === 320 ? 640 : 840 },
    hasTouch: width === 320,
    reducedMotion: "reduce",
  });
  try {
    while (queue.length) {
      const example = queue.shift();
      const { route } = example;
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      try {
        await page.addInitScript(() =>
          localStorage.removeItem("bless-expression"),
        );
        const response = await page.goto(base + route, {
          waitUntil: "domcontentloaded",
        });
        if (!response.ok()) throw new Error("HTTP " + response.status());
        await ready(page);
        if (route === "/components/scroll-top") {
          await page.evaluate(() => window.scrollTo(0, 400));
          await page.locator(".bless-scroll-top").first().waitFor();
        }
        if (route === "/components/client-only") {
          await page
            .getByText("Your locale and time zone:", { exact: false })
            .first()
            .waitFor();
        }
        if (route === "/components/textarea") {
          const field = page.locator("#d-bio");
          await field.fill("The last train left at six.");
          await field.evaluate((el) => el.setSelectionRange(4, 8, "backward"));
        }
        const report = await page.evaluate(inspect, route);
        console.log(JSON.stringify({ ...example, width, ...report, errors }));
        if (errors.length || report.failures.length) process.exitCode = 1;
      } catch (error) {
        console.log(
          JSON.stringify({
            ...example,
            width,
            errors: [...errors, error.message],
          }),
        );
        process.exitCode = 1;
      } finally {
        await page.close();
      }
    }
  } finally {
    await context.close();
  }
}

async function inspect(route) {
  await document.fonts.ready;
  const region =
    ".demo__preview, .button-lab, [data-island^='blocks/'], [data-island^='demos/']";
  const controls = "button, input, textarea, select, a[href], [tabindex]";
  function candidates() {
    return [...document.querySelectorAll(controls)].filter(
      (el) =>
        el.closest(region) &&
        !el.closest("[inert]") &&
        !el.matches(":disabled") &&
        el.tabIndex >= 0 &&
        el.getClientRects().length &&
        getComputedStyle(el).visibility === "visible",
    );
  }
  const focus = candidates()[0];
  focus?.focus({ preventScroll: true });
  const held = focus && document.activeElement === focus;
  const value = focus?.value;
  const failures = new Set();
  if (focus && !held) failures.add("unreachable control");
  const small = new Set();
  const rawSmall = new Set();
  const targeted = [
    "checkbox__input",
    "radio__input",
    "switch__input",
    "banner__close",
    "chip__remove",
    "code__copy",
    "code__tab",
    "tree__row",
    "scroll-top",
    "toast__close",
    "toast__action",
    "suggestions__chip",
    "breadcrumb__link",
  ]
    .map((name) => ".bless-" + name)
    .join(",");
  const counts = [];
  for (const choice of ["continuity", "composition", "dialogue", "narration"]) {
    localStorage.setItem("bless-expression", choice);
    window.dispatchEvent(
      new StorageEvent("storage", { key: "bless-expression" }),
    );
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
    const frames = [
      ...document.querySelectorAll("[data-bless-expression]"),
    ].filter((el) => el.closest(region));
    counts.push(frames.length);
    if (!frames.length && route !== "/components/client-only")
      failures.add("missing preview");
    if (
      route === "/components/textarea" &&
      (focus?.id !== "d-bio" ||
        focus.selectionStart !== 4 ||
        focus.selectionEnd !== 8 ||
        focus.selectionDirection !== "backward")
    )
      failures.add(choice + " selection");
    if (route === "/components/code-block") {
      const range = document.createRange();
      for (const label of document.querySelectorAll(
        ".bless-code__head button, .bless-code__lang",
      )) {
        range.selectNodeContents(label);
        if (range.getClientRects().length > 1)
          failures.add(choice + " split code label");
      }
    }
    if (frames.some((el) => el.dataset.blessExpression !== choice))
      failures.add(choice + " inheritance");
    if (held && document.activeElement !== focus)
      failures.add(choice + " focus");
    if (held && focus.value !== value) failures.add(choice + " value");
    if (document.documentElement.scrollWidth > innerWidth + 1)
      failures.add(choice + " overflow");
    // Report candidates for inspection. Labels and pseudo-elements can extend a hit area.
    const min = matchMedia("(any-pointer: coarse)").matches ? 44 : 32;
    for (const el of candidates()) {
      const rect = el.getBoundingClientRect();
      if (Math.min(rect.width, rect.height) + 0.1 >= min) continue;
      const name = el.classList[0] || el.localName;
      rawSmall.add(name);
      // A native choice input is 1px and delegates the whole label to the pointer.
      const label = el.closest(
        "label.bless-checkbox, label.bless-switch, label.bless-radio",
      );
      if (label?.control === el) {
        const hit = label.getBoundingClientRect();
        if (Math.min(hit.width, hit.height) + 0.1 >= min) continue;
      }
      small.add(name);
      if (el.matches(targeted)) failures.add(name + " below " + min + "px");
    }
  }
  return {
    counts,
    held: !!held,
    rawSmall: [...rawSmall],
    small: [...small],
    failures: [...failures],
  };
}
