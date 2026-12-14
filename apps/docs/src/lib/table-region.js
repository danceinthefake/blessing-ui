// Wraps each Markdown table in a focusable region, so that a keyboard user can scroll a wide
// table. The region takes its name from the heading above the table.
// Method: "Under-Engineered Responsive Tables" (Adrian Roselli, 2020).
document.addEventListener("DOMContentLoaded", () => {
  for (const table of document.querySelectorAll(".sl-markdown-content table")) {
    if (table.closest(".not-content, .table-region")) continue;
    let heading = "";
    for (let el = table.previousElementSibling; el && !heading; el = el.previousElementSibling) {
      const h = el.matches("h1, h2, h3, h4, h5, h6")
        ? el
        : el.querySelector("h1, h2, h3, h4, h5, h6");
      if (h) heading = h.textContent.trim();
    }
    heading ||= document.querySelector("main h1")?.textContent.trim() ?? "";
    const region = document.createElement("div");
    region.className = "table-region";
    region.setAttribute("role", "region");
    region.setAttribute("tabindex", "0");
    region.setAttribute("aria-label", heading ? `Table: ${heading}` : "Table");
    table.before(region);
    region.append(table);
  }
});
