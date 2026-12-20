import { names, select, query, number, verdict, expressions } from "./ui.js";
export const name = "Color",
  title = "The yellow that disappeared",
  lead =
    "A petal can read beautifully in the flower and vanish behind white lettering. Try the original swatches and then tune them for reading.";
export const petals = [
  "#e85078",
  "#e03028",
  "#4090d0",
  "#b878b0",
  "#c8e018",
  "#5870f8",
];
export const moods = [
  ["#ffffff", "#21243b"],
  ["#f6e7d4", "#332432"],
  ["#111525", "#f4f6ff"],
];
export function contrast(a, b) {
  const l = [a, b].map((hex) =>
    hex
      .slice(1)
      .match(/../g)
      .map((n) => parseInt(n, 16) / 255)
      .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
      .reduce((sum, x, i) => sum + x * [0.2126, 0.7152, 0.0722][i], 0),
  );
  return (Math.max(...l) + 0.05) / (Math.min(...l) + 0.05);
}
export function tone(hex, paper) {
  const end = paper === "#111525" ? 255 : 0;
  for (let n = 0; n <= 100; n++) {
    const candidate =
      "#" +
      hex
        .slice(1)
        .match(/../g)
        .map((x) =>
          Math.round((parseInt(x, 16) * (100 - n)) / 100 + (end * n) / 100)
            .toString(16)
            .padStart(2, "0"),
        )
        .join("");
    if (contrast(candidate, paper) >= 7) return candidate;
  }
}
export function mount(el) {
  el.innerHTML = `<div class="row tools">${select("mood", "Surface", ["Daylight", "Golden hour", "Night"])}${select("expression", "Expression", expressions)}${select("color", "Accent", ["Tuned", "Raw petals"])}</div><div class="grid palettes" id="tiles"></div>${verdict("Preserve the petal as a swatch. Give labels and action fills separate values tuned against their own surface. The 7:1 target is an experiment. Compare the cost in hue and brightness, especially for Eriri.")}`;
  function draw() {
    const [paper, ink] = moods[number(el, "mood")];
    const exp = number(el, "expression");
    query(el, "tiles").innerHTML = petals
      .map((raw, i) => {
        const tuned = tone(raw, paper),
          accent = number(el, "color") ? raw : tuned;
        const ratio = contrast(accent, paper);
        return `<section class="box stack e${exp}" style="--paper:${paper};--text:${ink};--accent:${accent};--on:${paper}"><h2 class="row"><i style="background:${raw}"></i>${names[i]}</h2><div class="swatch"><small>✓ Selected</small><b>Read chapter</b></div><div>${raw} → ${accent}</div><strong>${ratio.toFixed(2)}:1 · ${ratio >= 4.5 ? "Pass" : "Below 4.5:1"}</strong></section>`;
      })
      .join("");
  }
  el.onchange = draw;
  draw();
}
