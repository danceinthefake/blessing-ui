const moods = { light: "Light", dark: "Dark", golden: "Golden hour", system: "System" };
let searchBox;

document.addEventListener("click", (event) => {
  const mood = event.target.closest?.(".nav-mood button");
  if (mood) {
    const name = Object.entries(moods).find(([, label]) => label === mood.getAttribute("aria-label"));
    if (name) applyMood(name[0]);
  }
  const palette = event.target.closest?.(".nav-palette button");
  if (palette) applyPalette(palette.getAttribute("aria-label"));
  if (event.target.closest?.(".VPSwitchAppearance")) {
    applyMood(document.documentElement.classList.contains("dark") ? "light" : "dark");
  }
  const code = event.target.closest?.(".demo__toggle");
  if (code) {
    const panel = code.parentElement.nextElementSibling;
    const open = code.getAttribute("aria-expanded") !== "true";
    code.setAttribute("aria-expanded", String(open));
    code.textContent = open ? "Hide code" : "Show code";
    if (panel) panel.style.display = open ? "" : "none";
  }
  if (event.target.closest?.(".DocSearch-Button")) {
    event.preventDefault();
    openSearch();
  }
  const language = event.target.closest?.('[aria-label="Change language"]');
  if (language) {
    const menu = language.closest(".VPNavBarTranslations")?.querySelector(".menu");
    if (menu) {
      const open = menu.style.display !== "block";
      menu.style.display = open ? "block" : "";
      language.setAttribute("aria-expanded", String(open));
    }
  }
  if (event.target.closest?.(".VPNavBarHamburger")) {
    document.querySelector(".VPSidebar")?.classList.toggle("open");
    const button = document.querySelector(".VPNavBarHamburger");
    button?.setAttribute("aria-expanded", String(button.getAttribute("aria-expanded") !== "true"));
    document.querySelector(".VPNavBar")?.classList.toggle("screen-open");
  }
  const copy = event.target.closest?.("button.copy");
  if (copy) navigator.clipboard.writeText(copy.parentElement?.querySelector("pre")?.innerText ?? "");
  const blockButton = event.target.closest?.(".block button");
  if (blockButton) blockAction(blockButton);
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openSearch();
  }
  if (event.key === "Escape") {
    document.querySelector(".VPSidebar")?.classList.remove("open");
    closeSearch();
  }
});

markActive();
insertStrip();
markNav();
fillOutline();
applyMood(savedMood());
addEventListener("scroll", markNav, { passive: true });
const storedPalette = localStorage.getItem("bless-palette");
if (storedPalette) applyPalette(storedPalette);
bindBlockPreviews();
bindBlockFrame();

function insertStrip() {
  if (document.querySelector("p.strip")) return;
  const path = location.pathname.replace(/\/$/, "") || "/";
  const id = path.startsWith("/id/");
  const section = path.replace(/^\/id/, "").split("/")[1];
  const label =
    section === "guide" ? (id ? "Panduan" : "Guide") : section === "design" ? (id ? "Desain" : "Design") : "";
  const volume = section === "guide" ? "01" : section === "design" ? "04" : "";
  if (!label || path.split("/").length > (id ? 3 : 2)) return;
  const strip = document.createElement("p");
  strip.className = "strip";
  strip.setAttribute("aria-hidden", "true");
  strip.setAttribute("data-v-69698c92", "");
  const dot = document.createElement("span");
  dot.className = "strip__dot";
  dot.setAttribute("data-v-69698c92", "");
  const text = document.createElement("span");
  text.setAttribute("data-v-69698c92", "");
  text.textContent = "Volume " + volume + " · " + label;
  strip.append(dot, text);
  document.querySelector("main.main")?.before(strip);
}

function fillOutline() {
  const list = document.querySelector(".VPDocOutlineItem.root");
  if (!list || list.querySelector("a")) return;
  const heads = [...document.querySelectorAll(".vp-doc h2[id], .vp-doc h3[id]")];
  if (!heads.length) return;
  const scope = "data-v-c471090d";
  const item = (heading) => {
    const anchor = document.createElement("a");
    anchor.className = "outline-link";
    anchor.href = "#" + heading.id;
    const copy = heading.cloneNode(true);
    copy.querySelector(".header-anchor")?.remove();
    anchor.title = copy.textContent.trim();
    anchor.textContent = anchor.title;
    anchor.setAttribute(scope, "");
    const row = document.createElement("li");
    row.setAttribute(scope, "");
    row.append(anchor);
    return row;
  };
  const nest = (headings) => {
    const group = document.createElement("ul");
    group.className = "VPDocOutlineItem nested";
    group.setAttribute(scope, "");
    for (const heading of headings) group.append(item(heading));
    return group;
  };
  let section = null;
  const children = [];
  const flush = () => {
    if (!section) return;
    const row = item(section);
    if (children.length) row.append(nest(children.splice(0)));
    list.append(row);
  };
  for (const heading of heads) {
    if (heading.tagName === "H2") {
      flush();
      section = heading;
    } else if (section) children.push(heading);
    else list.append(item(heading));
  }
  flush();
  document.querySelector(".VPDocAsideOutline")?.classList.add("has-outline");
}

function markNav() {
  const bar = document.querySelector(".VPNavBar");
  if (!bar) return;
  bar.classList.toggle("home", !!document.querySelector(".VPHome"));
  bar.classList.toggle("has-sidebar", !!document.querySelector(".VPSidebar"));
  bar.classList.toggle("top", scrollY === 0);
}

function markActive() {
  const path = location.pathname.replace(/\/$/, "") || "/";
  for (const item of document.querySelectorAll(".VPSidebarItem")) {
    const link = item.querySelector(":scope > .item a");
    if (!link) continue;
    const href = (link.getAttribute("href") || "").replace(/\/$/, "") || "/";
    item.classList.toggle("is-active", href === path);
  }
}

function savedMood() {
  const bless = localStorage.getItem("bless-theme");
  if (moods[bless]) return bless;
  const appearance = localStorage.getItem("vitepress-theme-appearance");
  if (appearance === "dark" || appearance === "light") return appearance;
  if (appearance === "auto") return "system";
  return "light";
}

function applyMood(mood) {
  const dark =
    mood === "dark" || (mood === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  const root = document.documentElement;
  root.dataset.theme = mood === "golden" ? "golden" : dark ? "dark" : "light";
  root.classList.toggle("dark", dark);
  localStorage.setItem("bless-theme", mood);
  localStorage.setItem("vitepress-theme-appearance", mood === "system" ? "auto" : dark ? "dark" : "light");
  for (const button of document.querySelectorAll(".nav-mood button")) {
    const on = button.getAttribute("aria-label") === moods[mood];
    button.setAttribute("aria-pressed", String(on));
    button.classList.toggle("bless-toggle--on", on);
    button.classList.toggle("bless-skew--accent", on);
    button.classList.toggle("bless-skew--none", !on);
  }
  for (const button of document.querySelectorAll(".VPSwitchAppearance")) {
    button.setAttribute("aria-checked", String(dark));
  }
}

function applyPalette(name) {
  if (name) document.documentElement.dataset.palette = name;
  else delete document.documentElement.dataset.palette;
  if (name) localStorage.setItem("bless-palette", name);
  else localStorage.removeItem("bless-palette");
  for (const button of document.querySelectorAll(".nav-palette button")) {
    button.setAttribute("aria-pressed", String(button.getAttribute("aria-label") === name));
  }
}

async function openSearch() {
  if (!searchBox) {
    const pages = await fetch("/search.json").then((response) => response.json());
    searchBox = document.createElement("div");
    searchBox.innerHTML =
      '<div role="dialog" aria-modal="true" aria-label="Search" style="position:fixed;inset:10vh 0 auto;margin:auto;z-index:100;width:min(640px,92vw);background:var(--vp-c-bg);color:var(--vp-c-text-1);border:1px solid var(--vp-c-border);border-radius:12px;padding:12px"><input aria-label="Search" style="width:100%;font:inherit;padding:8px;border:1px solid var(--vp-c-border);background:transparent;color:inherit" /><div class="kit-hits" style="margin-top:8px;max-height:50vh;overflow:auto"></div></div>';
    document.body.append(searchBox);
    const input = searchBox.querySelector("input");
    const hits = searchBox.querySelector(".kit-hits");
    input.addEventListener("input", () => {
      const query = input.value.trim().toLowerCase();
      hits.replaceChildren();
      for (const page of pages) {
        if (query && !`${page.title} ${page.text}`.toLowerCase().includes(query)) continue;
        const link = document.createElement("a");
        link.href = page.url || "/";
        link.textContent = page.title;
        link.style.display = "block";
        link.style.padding = "6px 0";
        hits.append(link);
        if (hits.childElementCount > 12) break;
      }
    });
  }
  searchBox.hidden = false;
  searchBox.querySelector("input").focus();
}

function closeSearch() {
  if (searchBox) searchBox.hidden = true;
}

const blockFiles = new Map();

function blockAction(button) {
  const block = button.closest(".block");
  if (!block) return;
  const label = button.textContent.trim();
  if (label === "Show code" || label === "Hide code") {
    toggleBlockCode(button);
    return;
  }
  if (label === "Desktop" || label === "Phone") {
    setBlockWidth(block, label === "Phone");
    return;
  }
  if (label === "Copy all" || label === "Copy file" || label === "Copied") {
    copyBlock(button);
    return;
  }
  if (button.getAttribute("role") === "tab") selectBlockFile(button);
}

function toggleBlockCode(button) {
  const panel = button.closest(".block")?.querySelector(".block__code");
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(open));
  button.textContent = open ? "Hide code" : "Show code";
  if (panel) panel.style.display = open ? "" : "none";
}

function setBlockWidth(block, phone) {
  const preview = block.querySelector(".block__preview");
  if (!preview) return;
  preview.classList.toggle("block__preview--phone", phone);
  preview.classList.toggle("block__preview--desktop", !phone);
  for (const button of block.querySelectorAll(".block__seg button")) {
    button.setAttribute("aria-pressed", String(button.textContent.trim() === (phone ? "Phone" : "Desktop")));
  }
}

function selectBlockFile(button) {
  const block = button.closest(".block");
  if (!block) return;
  for (const tab of block.querySelectorAll(".block__tabs [role=tab]")) {
    tab.setAttribute("aria-selected", String(tab === button));
  }
  showBlockFile(block, button.textContent.trim());
}

function copyBlock(button) {
  const block = button.closest(".block");
  if (!block) return;
  const kind = button.closest(".block__tabs") ? "file" : "all";
  const label = kind === "file" ? "Copy file" : "Copy all";
  blockSource(block, kind).then((text) => {
    if (!text) return;
    return navigator.clipboard.writeText(text).then(() => {
      button.textContent = "Copied";
      setTimeout(() => {
        button.textContent = label;
      }, 1200);
    });
  }).catch(() => {});
}

function showBlockFile(block, name) {
  loadBlockFiles(block).then((files) => {
    const code = block.querySelector(".block__src code");
    if (!code || !files || !(name in files)) return;
    code.textContent = files[name];
  }).catch(() => {});
}

function blockSource(block, kind) {
  return loadBlockFiles(block).then((files) => {
    if (!files) return block.querySelector(".block__src")?.innerText ?? "";
    if (kind === "file") {
      const active = block.querySelector(".block__tabs [role=tab][aria-selected=true]");
      return files[active?.textContent.trim()] ?? "";
    }
    const names = Object.keys(files).sort((a, b) =>
      a === "index.svelte" ? -1 : b === "index.svelte" ? 1 : a.localeCompare(b),
    );
    return names.map((name) => `/* ---- ${name} ---- */\n${files[name]}`).join("\n\n");
  });
}

function loadBlockFiles(block) {
  const slug = blockSlug(block);
  if (!slug) return Promise.resolve(null);
  if (blockFiles.has(slug)) return Promise.resolve(blockFiles.get(slug));
  return fetch(`/block-src/${slug}.json`).then((response) => {
    if (!response.ok) throw new Error(String(response.status));
    return response.json();
  }).then((files) => {
    blockFiles.set(slug, files);
    return files;
  }).catch(() => {
    blockFiles.set(slug, null);
    return null;
  });
}

function blockSlug(block) {
  const src =
    block.querySelector("iframe.block__frame")?.getAttribute("src") ||
    block.querySelector("a.block__open")?.getAttribute("href") ||
    "";
  const name = src.split("?")[0].replace(/\/$/, "").split("/").pop() || "";
  if (name.endsWith("-frame")) return name.slice(0, -"-frame".length);
  if (name.endsWith("-full")) return name.slice(0, -"-full".length);
  return "";
}

function bindBlockPreviews() {
  for (const frame of document.querySelectorAll("iframe.block__frame")) {
    const base = Number.parseInt(frame.style.height, 10);
    frame.dataset.baseH = String(Number.isFinite(base) ? base : 0);
    frame.addEventListener("load", () => syncBlockTheme(frame));
  }
  addEventListener("message", onBlockMessage);
  const watch = new MutationObserver(syncAllBlockThemes);
  watch.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-theme", "data-palette", "data-motion"],
  });
}

function onBlockMessage(event) {
  const data = event.data;
  if (!data || (data.type !== "bless-ready" && data.type !== "bless-height")) return;
  const frame = [...document.querySelectorAll("iframe.block__frame")].find((node) => node.contentWindow === event.source);
  if (!frame) return;
  if (data.type === "bless-height") {
    const base = Number(frame.dataset.baseH) || 0;
    const next = Math.max(base, Number(data.h) || 0);
    if (next) frame.style.height = `${next}px`;
  }
  syncBlockTheme(frame);
}

function syncAllBlockThemes() {
  for (const frame of document.querySelectorAll("iframe.block__frame")) syncBlockTheme(frame);
}

function syncBlockTheme(frame) {
  const root = document.documentElement;
  const theme = root.dataset.theme || (root.classList.contains("dark") ? "dark" : "light");
  frame.contentWindow?.postMessage(
    {
      type: "bless-theme",
      dark: root.classList.contains("dark"),
      theme,
      palette: root.dataset.palette || "",
      motion: root.dataset.motion || "",
    },
    "*",
  );
}

function bindBlockFrame() {
  if (!document.querySelector(".block-frame")) return;
  addEventListener("message", (event) => {
    if (event.source !== parent || event.data?.type !== "bless-theme") return;
    const root = document.documentElement;
    const theme = event.data.theme || (event.data.dark ? "dark" : "light");
    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
    if (event.data.palette && event.data.palette !== "megumi") root.dataset.palette = event.data.palette;
    else root.removeAttribute("data-palette");
    if (event.data.motion) root.dataset.motion = event.data.motion;
    else root.removeAttribute("data-motion");
  });
  let last = 0;
  const post = () => {
    const box = document.querySelector(".block-frame");
    if (!box) return;
    box.style.minHeight = "0px";
    const h = document.documentElement.scrollHeight;
    box.style.minHeight = "";
    if (h === last) return;
    last = h;
    parent.postMessage({ type: "bless-height", h }, "*");
  };
  new ResizeObserver(post).observe(document.body);
  parent.postMessage({ type: "bless-ready" }, "*");
  post();
}
