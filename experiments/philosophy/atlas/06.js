import {
  expressions,
  languages,
  select,
  query,
  number,
  verdict,
} from "./ui.js";
export const name = "Expression",
  title = "One reply, four readings",
  lead =
    "An editor suggests one word. Can you tell how the scene is told when the illustration, name and motion disappear?";
export function mount(el) {
  el.innerHTML = `<div class="tools row">${select("language", "Language", languages)}${select("version", "Interpretation", ["Structure", "Decoration only"])}<button id="blind" aria-pressed="false">Hide cues</button><button id="reset">Reset review</button></div><div class="grid" id="cards"></div>${verdict("Keep a structural cue in every Expression. Remove the illustrations and a continuous line, two frames, an attributed exchange and a reading passage still differ. Decoration alone collapses to one layout. Recognition by people remains untested.")}`;
  let blind = false,
    state = "Pending";
  function draw() {
    const mode = number(el, "language");
    const decorative = number(el, "version");
    const lines = [
      "One word changes the sentence.",
      "Your edit stays private until you share it.",
      "Your editor is waiting for a decision.",
    ];
    query(el, "cards").innerHTML = expressions
      .map((n, i) => {
        const variant = decorative ? 4 : i;
        const before = "<span>Draft · The train left at six.</span>";
        const after =
          "<span>Editor · The <b>last</b> train left at six.</span>";
        const frame = [
          "Follow the line",
          "Compare the panels",
          "Answer the editor",
          "Read the revision",
        ];
        return `<section class="box stack e${variant}">${blind ? "" : `<div class="row between"><h2>${n}</h2><small>${frame[i]}</small></div><div class="strip" style="background-image:url(${["train", "coast", "sky", "train"][i]}.svg)"></div>`}<strong>${lines[mode]}</strong><div class="edit">${before + after}</div><p>${state === "Pending" ? "Applying changes your private draft. The editor sees your decision." : state}</p><div class="row">${["Apply edit", "Decline", "Later"].map((action, j) => `<button data-index="${i}" data-choice="${j}" class="${j === 0 ? "primary" : ""}">${action}</button>`).join("")}</div></section>`;
      })
      .join("");
    for (const a of el.querySelectorAll("#cards button"))
      a.disabled = state !== "Pending";
  }
  el.onchange = draw;
  query(el, "cards").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state = [
      "Private draft updated · Editor notified",
      "Original kept · Editor notified",
      "Decision deferred · No reply sent",
    ][b.dataset.choice];
    for (const p of el.querySelectorAll("#cards p")) p.textContent = state;
    query(el, "reset").setAttribute("aria-label", state + ". Reset review");
    for (const a of el.querySelectorAll("#cards button")) a.disabled = true;
    query(el, "reset").focus();
  };
  query(el, "reset").onclick = () => {
    state = "Pending";
    query(el, "reset").removeAttribute("aria-label");
    draw();
  };
  query(el, "blind").onclick = (e) => {
    blind = !blind;
    e.currentTarget.setAttribute("aria-pressed", blind);
    draw();
  };
  draw();
}
