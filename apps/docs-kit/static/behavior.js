let searchDialog;

document.addEventListener("click", (event) => {
  const code = event.target.closest?.(".demo__toggle");
  if (code) resetExample(code.closest(".demo").querySelector(".demo__code"));
  const customize = event.target.closest?.("[data-customize]");
  if (customize) resetExample(customize.closest(".demo").querySelector(".share"));
  if (code && !code.closest(".button-lab, .excerpt-lab")) {
    const panel = code.parentElement.nextElementSibling;
    const open = code.getAttribute("aria-expanded") !== "true";
    code.setAttribute("aria-expanded", String(open));
    code.textContent = document.documentElement.lang === "id"
      ? open ? "Tutup kode" : "Lihat kode"
      : open ? "Hide code" : "Show code";
    if (panel) panel.style.display = open ? "" : "none";
  }
  const trigger = event.target.closest?.(".DocSearch-Button");
  if (trigger) {
    event.preventDefault();
    openSearch(trigger);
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
  if (event.defaultPrevented || event.isComposing) return;
  const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
  if (searchDialog?.open) {
    if (shortcut) {
      event.preventDefault();
      event.stopPropagation();
      searchDialog.querySelector("input").focus();
    }
    return;
  }
  if (!shortcut && event.key !== "/" && event.key !== "Escape") return;
  if (document.querySelector(":modal")) return;
  if (shortcut) {
    // The live Command example owns this shortcut while mounted.
    if (document.querySelector('[data-island="demos/CommandBasic.svelte"][data-mounted]')) return;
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

const copies = new WeakMap();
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
    commands.forEach((command, i) => {
      if (!managers[i].checked) resetExample(command);
      command.classList.toggle("active", managers[i].checked);
    });
  }
  selectCommand();
  group.addEventListener("change", selectCommand);
  window.addEventListener("pageshow", selectCommand);
}

// Invalidate on every edit, even when the next edit restores identical text.
document.addEventListener("change", (event) => {
  if (event.target.matches(".button-lab select")) resetExample(event.target.closest(".button-lab"));
});
document.addEventListener("examplechange", (event) => resetExample(event.target.closest(".demo")));
window.addEventListener("pagehide", () => resetExample(document));

function resetExample(example) {
  example?.querySelectorAll(".code-tools button").forEach(resetCopy);
}

// A press that started during a permission prompt must not trigger the next action.
const blockedPresses = new WeakSet();
document.addEventListener("pointerdown", (event) => {
  const button = event.target.closest?.(".code-tools button, .block__tabs [data-copy]");
  if (!button) return;
  if (button.ariaDisabled === "true") blockedPresses.add(button);
  else blockedPresses.delete(button);
});
document.addEventListener("keydown", (event) => {
  if (event.key !== " " && event.key !== "Enter") return;
  const button = event.target.closest?.(".code-tools button, .block__tabs [data-copy]");
  if (button && (event.repeat || button.ariaDisabled === "true")) event.preventDefault();
});

// Demo islands replace their server preview on mount. Delegate to the live source.
document.addEventListener("click", (event) => {
  const button = event.target.closest?.(".code-tools button");
  if (!button || (event.detail && blockedPresses.has(button))) return;
  if (button.hasAttribute("data-example-link")) {
    const tools = button.closest(".code-tools");
    const field = tools.querySelector("input");
    copySource(button, field.value, {
      status: tools.querySelector('[role="status"]'),
      label: document.documentElement.lang === "id" ? "Pilih tautan" : "Select link",
      select: () => {
        field.focus();
        field.select();
      },
    });
    return;
  }
  const block = button.closest(".install-code");
  const source = block.querySelector("pre code") ?? block.querySelector("pre");
  const status = block.querySelector('[role="status"]');
  const id = document.documentElement.lang === "id";
  const command = block.classList.contains("language-sh");
  const label = command ? (id ? "Pilih perintah" : "Select command") : (id ? "Pilih kode" : "Select code");
  copySource(button, source.textContent, {
    status, label,
    // Selecting the whole pre adds a trailing newline in WebKit.
    select: () => window.getSelection()?.selectAllChildren(source),
  });
});

async function copySource(button, text, { status, label, select, success }) {
  const previous = copies.get(button);
  if (previous?.pending) return;
  if (previous?.manual) return select();

  resetCopy(button);
  const id = document.documentElement.lang === "id";
  const request = { pending: true, action: button.textContent, name: button.ariaLabel, status };
  copies.set(button, request);
  button.ariaDisabled = "true";
  status.textContent = id ? "Menyalin…" : "Copying…";
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    request.manual = true;
  }
  if (copies.get(button) !== request || !button.isConnected) return;
  request.pending = false;
  button.removeAttribute("aria-disabled");
  if (request.manual) {
    button.textContent = label;
    button.ariaLabel = label;
    status.dataset.manual = "";
    status.textContent = id
      ? `Gagal menyalin. Tekan “${label}”, lalu gunakan Salin di perangkat Anda.`
      : `Copy blocked. Choose “${label}”, then use Copy on your device.`;
    return;
  }
  status.textContent = success ?? (id ? "Disalin" : "Copied");
  request.timer = setTimeout(() => resetCopy(button), 2000);
}

function resetCopy(button) {
  const request = copies.get(button);
  if (!request) return;
  copies.delete(button);
  const selection = window.getSelection();
  const source = button.closest(".install-code")?.querySelector("pre");
  if (request.manual && source?.contains(selection?.anchorNode) && source.contains(selection.focusNode)) {
    selection.removeAllRanges();
  }
  clearTimeout(request.timer);
  button.removeAttribute("aria-disabled");
  button.textContent = request.action;
  button.ariaLabel = request.name;
  delete request.status.dataset.manual;
  request.status.textContent = "";
}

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

function openSearch(trigger = document.activeElement) {
  if (document.querySelector(":modal")) return;
  searchDialog ??= createSearch();
  const dialog = searchDialog;
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    const target = trigger !== document.body && trigger?.getClientRects().length
      ? trigger : document.querySelector(".DocSearch-Button");
    target?.focus({ preventScroll: true });
  }, { once: true });
  dialog.showModal();
}

function createSearch() {
  const id = document.documentElement.lang === "id";
  const label = id ? "Cari dokumentasi" : "Search docs";
  const dialog = document.createElement("dialog");
  dialog.className = "kit-search";
  dialog.setAttribute("aria-label", label);
  dialog.innerHTML = `<section>
    <header>
      <input autofocus autocomplete="off" spellcheck="false" aria-label="${label}" placeholder="${label}"
        role="combobox" aria-autocomplete="list" aria-controls="kit-results" aria-expanded="false">
      <button type="button">${id ? "Tutup" : "Close"}</button>
    </header>
    <p role="status"></p>
    <button type="button" hidden>${id ? "Coba lagi" : "Retry"}</button>
    <div class="kit-hits" id="kit-results" role="listbox" aria-label="${id ? "Hasil pencarian" : "Search results"}" hidden></div>
    <footer hidden>
      <button type="button">${id ? "Sebelumnya" : "Previous"}</button>
      <button type="button">${id ? "Berikutnya" : "Next"}</button>
    </footer>
  </section>`;
  document.body.append(dialog);
  const input = dialog.querySelector("input");
  const hits = dialog.querySelector(".kit-hits");
  const status = dialog.querySelector("[role=status]");
  const retry = dialog.querySelector("button[hidden]");
  const pager = dialog.querySelector("footer");
  const [previous, next] = pager.children;
  const pageSize = 6;
  let index, query, matches, offset;

  previous.onclick = () => {
    showPage(offset - pageSize);
    input.focus();
  };
  next.onclick = () => {
    showPage(offset + pageSize);
    input.focus();
  };

  dialog.querySelector("header button").onclick = () => dialog.close();
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  input.addEventListener("input", render);
  dialog.addEventListener("keydown", (event) => {
    if (event.isComposing) return;
    if (event.key === "Tab") wrapSearchFocus(event, dialog);
    if (event.target === input) onSearchKey(event, hits);
  });
  retry.onclick = () => {
    input.focus();
    loadIndex();
  };
  loadIndex();
  return dialog;

  // A late response may populate the cache, but never opens the dialog or moves focus.
  async function loadIndex() {
    retry.hidden = true;
    status.textContent = id ? "Memuat indeks pencarian…" : "Loading search index…";
    try {
      const response = await fetch(id ? "/search-id.json" : "/search.json", {
        signal: AbortSignal.timeout(30000),
      });
      if (!response.ok) throw new Error("Search unavailable");
      const entries = await response.json();
      if (!Array.isArray(entries) || !entries.length || !entries.every(validEntry)) {
        throw new Error("Invalid search index");
      }
      index = prepareSearch(entries, id);
    } catch {
      status.textContent = id ? "Indeks pencarian gagal dimuat." : "Couldn’t load the search index.";
      retry.hidden = false;
      return;
    }
    render();
  }

  function validEntry(page) {
    return typeof page?.title === "string" && typeof page.text === "string" &&
      typeof page.url === "string" && /^\/[a-z0-9/-]*$/.test(page.url) && !page.url.includes("//");
  }

  function render() {
    if (!index) return;
    query = input.value.trim().toLowerCase();
    matches = query ? searchMatches(index.pages, query) : index.shortcuts;
    showPage(0);
  }

  function showPage(start) {
    offset = start;
    const end = Math.min(offset + pageSize, matches.length);
    hits.replaceChildren(...matches.slice(offset, end).map((page, i) => searchLink(page, query, i)));
    hits.hidden = matches.length === 0;
    input.setAttribute("aria-expanded", String(!hits.hidden));
    if (hits.hidden) input.removeAttribute("aria-activedescendant");
    else input.setAttribute("aria-activedescendant", hits.firstElementChild.id);
    previous.disabled = offset === 0;
    next.disabled = end === matches.length;
    pager.hidden = matches.length <= pageSize;
    status.textContent = resultSummary(end);
    hits.scrollTop = 0;
  }

  function resultSummary(end) {
    if (!query) return id ? "Pintasan" : "Quick links";
    if (!matches.length) {
      return id ? "Tidak ada hasil. Coba kata lain." : "No results. Try another word.";
    }
    if (matches.length <= pageSize) {
      if (id) return end + " hasil";
      return end === 1 ? "1 result" : end + " results";
    }
    const range = (offset + 1) + "–" + end;
    return id ? range + " dari " + matches.length + " hasil" : range + " of " + matches.length + " results";
  }
}

function prepareSearch(entries, id) {
  const prefix = id ? "/id" : "";
  const titles = new Map(entries.map((page) => [page.url, page.title]));
  const pages = entries.map(({ url, title, text }) => {
    const [, section, slug] = url.slice(prefix.length).split("/");
    return {
      url, title,
      section: slug ? titles.get(prefix + "/" + section) : "",
      name: title.toLowerCase(),
      slug,
      component: section === "components" && slug ? compactName(slug) : "",
      text: text.toLowerCase(),
    };
  });
  const destinations = new Map(pages.map((page) => [page.url, page]));
  const shortcuts = ["/guide/install", "/components", "/blocks", "/design"]
    .map((path) => destinations.get(prefix + path))
    .filter(Boolean);
  return { pages, shortcuts };
}

function compactName(value) {
  return value.replace(/[\s_-]/g, "");
}

function searchMatches(pages, query) {
  // Preserve index order within each tier. Body matches include example source.
  const exact = [], prefix = [], titles = [], mentions = [];
  const name = compactName(query).replace(/^bless/, "");
  for (const page of pages) {
    if (page.name === query || page.slug === query || (name && page.component === name)) exact.push(page);
    else if (page.name.startsWith(query) || (name && page.component.startsWith(name))) prefix.push(page);
    else if (page.name.includes(query) || (name && page.component.includes(name))) titles.push(page);
    else if (page.text.includes(query)) mentions.push(page);
  }
  return exact.concat(prefix, titles, mentions);
}

function searchLink(page, query, index) {
  const link = document.createElement("a");
  link.href = page.url;
  link.id = "kit-result-" + index;
  link.tabIndex = -1;
  link.setAttribute("role", "option");
  link.setAttribute("aria-selected", String(index === 0));
  const title = document.createElement("span");
  const at = query ? page.name.indexOf(query) : -1;
  if (at < 0) title.textContent = page.title;
  else {
    const mark = document.createElement("mark");
    const end = at + query.length;
    mark.textContent = page.title.slice(at, end);
    title.append(page.title.slice(0, at), mark, page.title.slice(end));
  }
  link.append(title);
  if (page.section) {
    const section = document.createElement("small");
    section.textContent = page.section;
    link.append(section);
  }
  return link;
}

function wrapSearchFocus(event, dialog) {
  // Options use the input's active descendant. Tab visits the remaining actions.
  const controls = dialog.querySelectorAll("input, button:enabled:not([hidden], [hidden] *)");
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (event.shiftKey ? event.target !== first : event.target !== last) return;
  event.preventDefault();
  (event.shiftKey ? last : first).focus();
}

function onSearchKey(event, hits) {
  if (!["ArrowDown", "ArrowUp", "Enter"].includes(event.key)) return;
  const current = hits.querySelector('[aria-selected="true"]');
  if (!current) return;
  event.preventDefault();
  if (event.key === "Enter") {
    current.click();
    return;
  }
  const next = event.key === "ArrowDown"
    ? current.nextElementSibling ?? hits.firstElementChild
    : current.previousElementSibling ?? hits.lastElementChild;
  current.setAttribute("aria-selected", "false");
  next.setAttribute("aria-selected", "true");
  event.target.setAttribute("aria-activedescendant", next.id);
  next.scrollIntoView({ block: "nearest", behavior: "instant" });
}

// Keep the last good file visible while a selection loads. A failed load can be retried.
const source = document.querySelector(".block[data-source]");
if (source) bindSource(source);

function bindSource(block) {
  const id = document.documentElement.lang === "id";
  const panel = block.querySelector(".block__code");
  const select = panel.querySelector("select");
  const code = panel.querySelector("code");
  const status = panel.querySelector('[role="status"]');
  const fallback = panel.querySelector("textarea");
  const buttons = panel.querySelectorAll("[data-copy]");
  const names = [...select.options].map((option) => option.value);
  let current = select.value;
  let files;
  let download;
  let revision = 0;

  block.querySelector(".block__toggle").addEventListener("click", closeSource);
  window.addEventListener("pagehide", closeSource);
  select.addEventListener("change", () => run());
  for (const button of buttons) {
    button.addEventListener("click", (event) => {
      if (button.ariaDisabled === "true" || (event.detail && blockedPresses.has(button))) return;
      run(button);
    });
  }

  async function run(button) {
    const action = button?.dataset.copy;
    const started = reset(button);
    if (action === "file") {
      return copy(button, code.textContent, current, id ? "Pilih berkas" : "Select file");
    }
    if (!files) {
      status.textContent = id ? "Memuat berkas…" : "Loading files…";
      for (const control of buttons) control.ariaDisabled = "true";
      try {
        // Fast file switches share the same bundle. Only the latest choice can display it.
        download ??= loadSource(block.dataset.source, names);
        const loaded = await download;
        if (revision !== started) return;
        files = loaded;
      } catch {
        download = undefined;
        if (revision !== started) return;
        select.value = current;
        status.textContent = id
          ? `Berkas gagal dimuat. ${current} masih ditampilkan. Coba lagi.`
          : `Could not load the files. Still showing ${current}. Try again.`;
        return;
      } finally {
        if (revision === started) enableButtons();
      }
    }
    if (action === "all") {
      const text = names.map((name) => `/* ---- ${name} ---- */\n${files[name]}`).join("\n\n");
      return copy(button, text, id ? "semua berkas" : "all files", id ? "Pilih semua" : "Select all");
    }
    current = select.value;
    code.textContent = files[current];
    code.parentElement.scrollTop = 0;
    status.textContent = current;
  }

  function copy(button, text, subject, label) {
    const success = id ? `Berhasil menyalin ${subject}.` : `Copied ${subject}`;
    copySource(button, text, {
      status, label, success,
      select() {
        fallback.value = text;
        fallback.hidden = false;
        fallback.focus();
        fallback.select();
        fallback.scrollTop = 0;
      },
    });
  }

  function closeSource() {
    reset();
    select.value = current;
  }

  function reset(active) {
    for (const control of buttons) {
      if (control !== active) resetCopy(control);
    }
    enableButtons();
    if (!copies.get(active)?.manual) status.textContent = "";
    fallback.hidden = true;
    fallback.value = "";
    return ++revision;
  }

  function enableButtons() {
    for (const control of buttons) control.removeAttribute("aria-disabled");
  }
}

async function loadSource(url, names) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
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
    button.textContent = document.documentElement.lang === "id"
      ? open ? "Tutup kode" : "Lihat kode"
      : open ? "Hide code" : "Show code";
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
