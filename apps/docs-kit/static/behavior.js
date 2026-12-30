let searchBox;

document.addEventListener("click", (event) => {
  const code = event.target.closest?.(".demo__toggle");
  if (code && !code.closest(".button-lab")) {
    const panel = code.parentElement.nextElementSibling;
    const open = code.getAttribute("aria-expanded") !== "true";
    code.setAttribute("aria-expanded", String(open));
    code.textContent = document.documentElement.lang === "id"
      ? open ? "Tutup kode" : "Lihat kode"
      : open ? "Hide code" : "Show code";
    if (panel) panel.style.display = open ? "" : "none";
  }
  if (event.target.closest?.(".DocSearch-Button")) {
    event.preventDefault();
    openSearch();
  }
  if (event.target.classList?.contains("kit-search-backdrop")) closeSearch();
  if (searchBox && !searchBox.hidden && !searchBox.contains(event.target) && !event.target.closest?.(".DocSearch-Button")) {
    closeSearch();
  }
  const language = event.target.closest?.(".VPNavBarTranslations button");
  if (!language) closeLanguage();
  if (language) {
    const menu = language.closest(".VPNavBarTranslations")?.querySelector(".menu");
    if (menu) {
      const open = menu.style.display !== "block";
      menu.style.display = open ? "block" : "";
      language.setAttribute("aria-expanded", String(open));
    }
  }
  if (event.target.closest?.(".VPNavBarHamburger")) {
    if (!document.querySelector("#VPNavScreen")) document.querySelector(".VPSidebar")?.classList.toggle("open");
    const button = document.querySelector(".VPNavBarHamburger");
    button?.setAttribute("aria-expanded", String(button.getAttribute("aria-expanded") !== "true"));
    document.querySelector(".VPNavBar")?.classList.toggle("screen-open");
    if (button?.getAttribute("aria-expanded") === "true") {
      document.querySelector("#VPNavScreen a")?.focus();
    }
  } else if (!event.target.closest?.("#VPNavScreen")) {
    closeNavMenu();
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
  if (event.key === "/" && !editingField(event)) {
    event.preventDefault();
    const filter = document.querySelector(".component-index input");
    if (filter) filter.focus();
    else openSearch();
  }
  if (event.key === "Escape") {
    if (closeLanguage(true)) return;
    closeNavMenu(true);
    document.querySelector(".VPSidebar")?.classList.remove("open");
    closeSearch();
  }
});

document.addEventListener("focusin", (event) => {
  if (!event.target.closest(".VPNavBarTranslations")) closeLanguage();
  if (!event.target.closest("#VPNavScreen, .VPNavBarHamburger")) closeNavMenu();
});

function closeLanguage(restoreFocus = false) {
  const button = document.querySelector('.VPNavBarTranslations [aria-expanded="true"]');
  if (!button) return false;
  button.setAttribute("aria-expanded", "false");
  button.nextElementSibling.style.display = "";
  if (restoreFocus) button.focus();
  return true;
}

function closeNavMenu(restoreFocus = false) {
  const button = document.querySelector('#VPNavScreen ~ .VPNavBarHamburger[aria-expanded="true"]');
  if (!button) return;
  button.setAttribute("aria-expanded", "false");
  button.closest(".VPNavBar").classList.remove("screen-open");
  if (restoreFocus) button.focus();
}

function editingField(event) {
  const element = event.target;
  if (!element || !element.tagName) return false;
  const tag = element.tagName;
  return element.isContentEditable || tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA";
}

markActive();
markNav();
bindInstallGuide();
fillOutline();
fillUpdated();
addEventListener("scroll", markNav, { passive: true });
bindBlockPreviews();
bindBlockFrame();

function bindInstallGuide() {
  const guide = document.querySelector(".install-guide");
  if (!guide) return;
  const group = guide.querySelector(".vp-code-group");
  const managers = [...group.querySelectorAll("input")];
  const commands = group.querySelectorAll(".blocks .install-code");
  function selectCommand() {
    commands.forEach((command, i) => command.classList.toggle("active", managers[i].checked));
  }
  selectCommand();
  group.addEventListener("change", selectCommand);
  window.addEventListener("pageshow", selectCommand);
}

// Demo islands replace their server preview on mount. Delegate to keep copy working afterwards.
const copyTimers = new WeakMap();
document.addEventListener("click", async (event) => {
  const button = event.target.closest?.(".code-tools button");
  if (!button) return;
  const block = button.closest(".install-code");
  const status = block.querySelector('[role="status"]');
  const pre = block.querySelector("pre");
  const id = document.documentElement.lang === "id";
  clearTimeout(copyTimers.get(button));
  try {
    await navigator.clipboard.writeText(pre.textContent);
    status.textContent = id ? "Disalin" : "Copied";
    copyTimers.set(button, setTimeout(() => { status.textContent = ""; }, 2000));
  } catch {
    status.textContent = id ? "Salin secara manual" : "Copy manually";
    // WebKit includes a trailing newline when selecting the whole pre.
    window.getSelection().selectAllChildren(pre.querySelector("code") ?? pre);
  }
});

function fillUpdated() {
  const format = new Intl.DateTimeFormat(undefined, { dateStyle: "short", timeStyle: "short" });
  for (const time of document.querySelectorAll(".VPLastUpdated time[datetime]")) {
    const date = new Date(time.getAttribute("datetime"));
    if (Number.isNaN(date.getTime())) continue;
    time.textContent = format.format(date);
  }
}

function fillOutline() {
  const list = document.querySelector(".VPDocOutlineItem.root");
  if (!list || list.querySelector("a")) return;
  const heads = [...document.querySelectorAll(".vp-doc h2[id], .vp-doc h3[id]")].filter((heading) =>
    heading.querySelector(":scope > .header-anchor"),
  );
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

async function openSearch() {
  if (!searchBox) {
    const pages = await fetch("/search.json").then((response) => response.json());
    searchBox = document.createElement("div");
    searchBox.className = "kit-search";
    searchBox.style.cssText = "position:fixed;z-index:100;inset:0;display:none";
    searchBox.innerHTML =
      '<div class="kit-search-backdrop" style="position:absolute;inset:0;background:var(--vp-backdrop-bg-color)"></div><div role="dialog" aria-modal="true" aria-label="Search" style="position:relative;z-index:1;padding:12px;margin:64px auto;background:var(--vp-local-search-bg);color:var(--vp-c-text-1);width:min(100vw - 60px,900px);height:min-content;border-radius:6px"><input aria-label="Search" style="width:100%;font:inherit;padding:8px;border:1px solid var(--vp-c-divider);border-radius:4px;background:transparent;color:inherit" /><div class="kit-hits" style="margin-top:8px;max-height:50vh;overflow:auto"></div></div>';
    document.body.append(searchBox);
    const input = searchBox.querySelector("input");
    const hits = searchBox.querySelector(".kit-hits");
    input.addEventListener("input", () => {
      fillSearchHits(hits, pages, input.value.trim().toLowerCase());
    });
    input.addEventListener("keydown", (event) => {
      onSearchKey(event, hits);
    });
  }
  searchBox.hidden = false;
  searchBox.style.display = "flex";
  document.documentElement.style.overflow = "hidden";
  searchBox.querySelector("input").focus();
}

function fillSearchHits(hits, pages, query) {
  hits.replaceChildren();
  for (const page of searchMatches(pages, query)) {
    if (hits.childElementCount >= 12) break;
    const link = document.createElement("a");
    link.href = page.url || "/";
    link.innerHTML = searchHitLabel(page.title, query);
    link.style.display = "block";
    link.style.padding = "6px 0";
    hits.append(link);
  }
  markSearchHit(hits, 0);
}

function searchHitLabel(title, query) {
  if (!query) return escapeSearch(title);
  const at = title.toLowerCase().indexOf(query);
  if (at < 0) return escapeSearch(title);
  const end = at + query.length;
  return (
    escapeSearch(title.slice(0, at)) +
    '<mark style="background:var(--vp-local-search-highlight-bg);color:var(--vp-local-search-highlight-text)">' +
    escapeSearch(title.slice(at, end)) +
    "</mark>" +
    escapeSearch(title.slice(end))
  );
}

function escapeSearch(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function onSearchKey(event, hits) {
  const links = [...hits.querySelectorAll("a")];
  if (!links.length) return;
  const current = links.findIndex((link) => link.getAttribute("aria-selected") === "true");
  if (event.key === "ArrowDown") {
    event.preventDefault();
    markSearchHit(hits, current + 1);
    return;
  }
  if (event.key === "ArrowUp") {
    event.preventDefault();
    markSearchHit(hits, current < 0 ? links.length - 1 : current - 1);
    return;
  }
  if (event.key !== "Enter") return;
  const link = links[current < 0 ? 0 : current];
  if (!link) return;
  event.preventDefault();
  location.href = link.href;
}

function searchMatches(pages, query) {
  const titleHits = [];
  const textHits = [];
  for (const page of pages) {
    const title = page.title.toLowerCase();
    if (!query || title.includes(query)) titleHits.push(page);
    else if (`${title} ${page.text}`.toLowerCase().includes(query)) textHits.push(page);
  }
  return titleHits.concat(textHits);
}

function markSearchHit(hits, index) {
  const links = [...hits.querySelectorAll("a")];
  if (!links.length) return;
  const next = (index + links.length) % links.length;
  for (let i = 0; i < links.length; i++) {
    const on = i === next;
    links[i].setAttribute("aria-selected", on ? "true" : "false");
    links[i].style.background = on ? "var(--vp-c-bg-soft)" : "";
  }
}

function closeSearch() {
  if (!searchBox) return;
  searchBox.hidden = true;
  searchBox.style.display = "none";
  document.documentElement.style.overflow = "";
  document.querySelector(".DocSearch-Button")?.focus({ preventScroll: true });
}

// Keep the last good file visible while a selection loads. A failed load can be retried.
const source = document.querySelector(".block[data-source]");
if (source) bindSource(source);

function bindSource(block) {
  const panel = block.querySelector(".block__code");
  const select = panel.querySelector("select");
  const code = panel.querySelector("code");
  const status = panel.querySelector('[role="status"]');
  const fallback = panel.querySelector("textarea");
  let current = select.value;
  let files;
  select.addEventListener("change", () => run("select"));
  for (const button of panel.querySelectorAll("[data-copy]")) {
    button.addEventListener("click", () => run(button.dataset.copy));
  }

  async function run(action) {
    if (panel.ariaBusy === "true") return;
    status.textContent = "";
    fallback.hidden = true;
    fallback.value = "";
    panel.ariaBusy = "true";
    try {
      if (action === "file") return await copy(code.textContent, current);
      const names = [...select.options].map((option) => option.value);
      if (!files) {
        status.textContent = "Loading files…";
        files = await loadSource(block.dataset.source, names);
      }
      if (action === "all") {
        const text = names.map((name) => `/* ---- ${name} ---- */\n${files[name]}`).join("\n\n");
        return await copy(text, "all files");
      }
      current = select.value;
      code.textContent = files[current];
      code.parentElement.scrollTop = 0;
      status.textContent = current;
    } catch {
      status.textContent = `Could not load the files. Still showing ${current}. Try again.`;
    } finally {
      select.value = current;
      panel.ariaBusy = "false";
    }
  }

  async function copy(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = `Copied ${label}`;
    } catch {
      fallback.value = text;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      fallback.scrollTop = 0;
      status.textContent = `Copy ${label} manually from the selected text.`;
    }
  }
}

async function loadSource(url, names) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(String(response.status));
  const files = await response.json();
  if (!names.every((name) => typeof files[name] === "string")) throw new Error("Incomplete source");
  return files;
}

function blockAction(button) {
  const block = button.closest(".block");
  if (button.matches(".block__toggle")) {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Hide code" : "Show code";
    block.querySelector(".block__code").hidden = !open;
    return;
  }
  if (!button.dataset.width) return;
  const phone = button.dataset.width === "phone";
  const preview = block.querySelector(".block__preview");
  preview.classList.toggle("block__preview--phone", phone);
  preview.classList.toggle("block__preview--desktop", !phone);
  for (const option of block.querySelectorAll("[data-width]")) {
    option.setAttribute("aria-pressed", String(option === button));
  }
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

// Without JavaScript the complete, linked catalog remains readable.
const catalog = document.querySelector(".component-index");
if (catalog) filterComponents(catalog);

function filterComponents(root) {
  const id = document.documentElement.lang === "id";
  const form = root.querySelector("form");
  const { q, group } = form.elements;
  const status = root.querySelector('[role="status"]');
  const normalize = (text) => text.toLowerCase().replace(/[\s_-]+/g, "");
  const groups = Array.from(root.querySelectorAll("[data-group]"), (section) => ({
    section,
    items: Array.from(section.querySelectorAll("a"), (link) => ({
      link,
      index: normalize(link.dataset.exports + " " + link.textContent),
    })),
  }));
  restore();
  window.addEventListener("pageshow", restore);
  window.addEventListener("popstate", restore);
  form.addEventListener("input", update);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    root.querySelector("section:not([hidden]) a:not([hidden])")?.focus();
  });
  form.addEventListener("reset", (event) => {
    event.preventDefault();
    q.value = group.value = "";
    update();
    q.focus();
  });

  function restore() {
    const params = new URLSearchParams(location.search);
    q.value = params.get("q") ?? "";
    group.value = params.get("group") ?? "";
    if (group.selectedIndex === -1) group.value = "";
    showMatches();
  }

  function update() {
    const url = new URL(location.href);
    for (const field of [q, group]) {
      if (field.value) url.searchParams.set(field.name, field.value);
      else url.searchParams.delete(field.name);
    }
    history.replaceState(history.state, "", url);
    showMatches();
  }

  function showMatches() {
    const terms = q.value.trim().split(/\s+/).map(normalize);
    let count = 0;
    for (const { section, items } of groups) {
      const include = !group.value || group.value === section.dataset.group;
      const before = count;
      for (const { link, index } of items) {
        link.hidden = !include || !terms.every((term) => index.includes(term));
        if (!link.hidden) count++;
      }
      section.hidden = before === count;
    }
    const empty = id ? "Tidak ada hasil. Coba nama lain atau atur ulang." : "No matches. Try another name or reset the filters.";
    const noun = root.closest(".blocks-docs") ? "block" : "page";
    const unit = id ? "halaman" : count === 1 ? noun : noun + "s";
    status.textContent = count ? count + " " + unit : empty;
  }
}
