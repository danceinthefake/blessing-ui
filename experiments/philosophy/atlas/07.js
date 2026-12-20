import { expressions, select, query, number, verdict } from "./ui.js";
export const name = "Motion",
  title = "Before the ink settles",
  lead =
    "Save a paragraph and immediately undo it. What should the interface say while the animation is still running?";
export function mount(el) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const labels = [
    "Follow the change",
    "Close the frame",
    "Answer in sequence",
    "Trace the line",
  ];
  el.innerHTML = `<div class="row tools">${select("pace", "Pace", ["Quiet · 140 ms", "Full · 240 ms", "Instant"])}<button id="toggle" class="primary">Save draft</button><button id="replay">Replay</button><output id="out"></output></div><div class="grid">${expressions.map((n, i) => `<section class="box stack e${i}"><div class="row between"><h2>${n}</h2><label><input type="checkbox" checked>Motion</label></div><div class="demo"><small>Chapter 04</small><h3>A summer detour</h3><p></p><i aria-hidden="true"></i></div><p>${labels[i]}</p></section>`).join("")}</div>${verdict("Use the quiet response for repeated actions. Give an occasional transition up to 240 ms. The result must be readable on the first frame. A late animation must never overwrite an undo.")}`;
  let saved = false;
  function play() {
    const ms = reduce.matches ? 0 : [140, 240, 0][number(el, "pace")];
    const status = saved ? "Saved locally" : "Unsaved changes";
    query(el, "out").textContent =
      status + (reduce.matches ? " · Reduced motion" : "");
    query(el, "toggle").textContent = saved ? "Undo save" : "Save draft";
    el.querySelectorAll(".demo").forEach((d, i) => {
      d.querySelector("p").textContent = status;
      d.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      if (!ms || !d.parentNode.querySelector("input").checked) return;
      respond(d, i, ms);
    });
  }
  query(el, "toggle").onclick = () => {
    saved = !saved;
    play();
  };
  query(el, "replay").onclick = play;
  el.onchange = play;
  reduce.addEventListener("change", play);
  play();
  return () => reduce.removeEventListener("change", play);
}

export function respond(d, i, ms) {
  const frames = [
    { left: ["0%", "96%"] },
    { transform: ["scaleX(1.06)", "scaleX(1)"] },
    { transform: ["translateY(6px)", "translateY(0)"] },
    { transform: ["scaleX(0)", "scaleX(1)"] },
  ];
  const run = (target, frames, duration, delay = 0) =>
    target.animate(frames, { duration, delay, easing: "ease-out" });
  if (i === 2) {
    run(d.querySelector("h3,h2"), frames[i], ms * 0.6);
    run(d.querySelector("p"), frames[i], ms * 0.65, ms * 0.35);
  } else run(d.querySelector("i"), frames[i], ms);
}
