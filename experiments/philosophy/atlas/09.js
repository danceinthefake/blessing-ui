import { select, number, query, verdict } from "./ui.js";
export const name = "Type & icons",
  title = "Can the label carry the scene?",
  lead =
    "Compare the same figures and actions in a chapter heading and a compact queue. Change the language and measure what wraps.";
const icons = [
  ["M4 12h16m-7-7 7 7-7 7", "M12 3v18m-9-9h18"],
  ["M3 12h18m-8-8 8 8-8 8", "M12 2v20M2 12h20"],
  [
    "M2 13q8-2 19-1m-8-7q3 4 8 7l-7 7M6 14l9-1",
    "M13 3q-2 8-1 18M3 13q7-2 18-1",
  ],
];
export function mount(el) {
  el.innerHTML = `<div class="tools row">${select("locale", "Copy", ["English", "Bahasa Indonesia"])}${select("icons", "Icons", ["Rounded", "Geometric", "Hand-drawn"])}${select("width", "Column", ["Wide", "Narrow"])}<label><input id="hide" type="checkbox">Icons only</label></div><div class="grid" id="specimens"></div>${verdict("Use expressive type for openings and a stable sans for actions. Keep the verb next to an icon when the same arrow can mean sending or navigating. Let long translations wrap before cutting a deadline.")}`;
  function draw() {
    const id = number(el, "locale"),
      style = number(el, "icons");
    const glyph = (i) =>
      `<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><path d="${icons[style][i]}" stroke="currentColor" fill="none" stroke-width="${[1.8, 2.4, 1.6][style]}" stroke-linecap="${style === 1 ? "square" : "round"}"/></svg>`;
    const labels = id
      ? ["Kirim untuk ditinjau", "Tambahkan catatan"]
      : ["Send for review", "Add note"];
    query(el, "specimens").innerHTML = [
      "Editorial",
      "Modern sans",
      "Expressive",
      "Hybrid",
    ]
      .map(
        (type, i) =>
          `<article class="box stack"><small>${type}</small><div class="type t${i} stack ${number(el, "width") ? "narrow" : ""}"><h2>${id ? "Perjalanan pulang" : "The long way home"}</h2><p>${id ? "Koreksi jam kerja sebelum Jumat pukul 17.00." : "Correct your hours by Friday at 17:00."}</p><div class="figures">08:10　11:11　18:08</div><div class="row">${labels.map((label, j) => `<button aria-label="${label}" data-action="${j}">${glyph(j)}${query(el, "hide").checked ? "" : label}</button>`).join("")}</div></div><output></output></article>`,
      )
      .join("");
    measure();
  }
  function measure() {
    for (const a of el.querySelectorAll("article")) {
      const line = a.querySelector(".type .row");
      a.querySelector("output").textContent =
        "Actions · " +
        (line.lastChild.offsetTop === line.firstChild.offsetTop
          ? "one row"
          : "two rows") +
        " at " +
        line.clientWidth +
        " px";
    }
  }
  el.onchange = draw;
  query(el, "specimens").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    b.closest("article").querySelector("output").textContent =
      "Action · " + b.getAttribute("aria-label") + " (simulation)";
  };
  draw();
  const observer = new ResizeObserver(measure);
  observer.observe(el);
  document.fonts.ready.then(measure);
  return () => observer.disconnect();
}
