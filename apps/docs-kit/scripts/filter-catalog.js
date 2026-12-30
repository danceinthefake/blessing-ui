// Run as soon as the catalog is parsed. Waiting for the site module flashes
// all the cards on a filtered visit. Without JS every link stays readable.
(function filterCatalog(root) {
  const blocks = root.closest(".blocks-docs");
  const languageLinks = document.querySelectorAll("[data-language-link]");
  const id = document.documentElement.lang === "id";
  const form = root.querySelector("form");
  const { q, group } = form.elements;
  const status = root.querySelector('[role="status"]');
  const normalize = (text) => text.toLowerCase().replace(/[\s_-]+/g, "");
  const groups = Array.from(root.querySelectorAll("[data-group]"), (section) => ({
    section,
    items: Array.from(section.querySelectorAll("a"), (link) => ({
      link,
      index: normalize([link.dataset.exports, link.dataset.task, link.textContent].join(" ")),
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
    const url = withFilters(location.href);
    history.replaceState(history.state, "", url);
    showMatches();
  }

  function withFilters(href) {
    const url = new URL(href);
    for (const field of [q, group]) {
      if (field.value) url.searchParams.set(field.name, field.value);
      else url.searchParams.delete(field.name);
    }
    return url;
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
    const noun = blocks ? "block" : "page";
    const unit = id ? (blocks ? "blok" : "halaman") : count === 1 ? noun : noun + "s";
    status.textContent = count ? count + " " + unit : empty;
    for (const link of languageLinks) link.href = withFilters(link.href).href;
  }
})(document.currentScript.parentElement);
