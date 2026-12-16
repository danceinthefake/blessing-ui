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
