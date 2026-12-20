import * as study12 from "./12.js";
import * as study11 from "./11.js";
import * as study10 from "./10.js";
import * as study9 from "./09.js";
import * as study8 from "./08.js";
import * as study7 from "./07.js";
import * as six from "./06.js";
let cleanup;
const studies = [six, study7, study8, study9, study10, study11, study12];
function render() {
  const i = Math.max(
    0,
    studies.findIndex((s, i) => location.hash === "#" + (6 + i)),
  );
  const s = studies[i];
  document.querySelector("nav").innerHTML = studies
    .map(
      (m, j) =>
        `<a href="#${6 + j}" ${i === j ? 'aria-current="page"' : ""}><b>${String(6 + j).padStart(2, "0")}</b> ${m.name}</a>`,
    )
    .join("");
  document.title = s.name + " · Blessing UI";
  document.querySelector("#intro").innerHTML =
    `<small>Experiment / ${String(i + 6).padStart(2, "0")}</small><h1>${s.title}</h1><p>${s.lead}</p>`;
  const area = document.createElement("div");
  area.id = "study";
  document.querySelector("#study").replaceWith(area);
  area.innerHTML = "";
  cleanup?.();
  cleanup = s.mount(area);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);
render();
