import { respond } from "./07.js";
import { expressions, names, select, query, number, verdict } from "./ui.js";
import { petals, moods, tone } from "./08.js";
export const name = "Convergence",
  title = "The sentence that stayed",
  lead =
    "A writer accepts one word. The draft is saved, but the editor’s notification fails. Can the writer finish the conversation without editing the sentence twice?";
export function mount(el) {
  const inherited = ["Inherit", ...expressions];
  el.innerHTML = `<div class="row tools">${select("root", "Application", expressions)}${select("section", "Section", inherited)}${select("local", "Component", inherited)}${select("palette", "Palette", names)}${select("light", "Mood", ["Daylight", "Golden hour", "Night"])}<label><input type="checkbox" id="illustration" checked>Artwork</label><label><input id="animate" type="checkbox" checked>Motion</label></div>
<div id="proof"></div><div class="tools row"><label><input type="checkbox" id="fail" checked>Interrupt the first reply</label><button id="again">Reset review</button><output id="counts"></output></div>
${verdict("Keep one foundation. Use Manuscript for the work, Threshold for commitment and Exchange for the reply. Only Expression inherits. A different atmosphere or response style must never change the version, permissions or delivery record.")}`;
  let step = 0,
    edits = 0,
    attempts = 0,
    deferred = false,
    decline = false;
  const proof = query(el, "proof");
  function draw() {
    const root = number(el, "root"),
      section = number(el, "section") - 1,
      local = number(el, "local") - 1;
    const scope = section < 0 ? root : section,
      component = local < 0 ? scope : local;
    const [paper, ink] = moods[number(el, "light")],
      accent = tone(petals[number(el, "palette")], paper);
    const labels = [
      "Preview edit",
      "Apply and reply",
      "Retry reply",
      "View receipt",
      "Back to chapter",
    ];
    const results = [
      "Maya suggested one word.",
      "Your private draft changes. Maya receives only your decision.",
      "Draft 5 saved. The notification failed. Retry sends only your reply.",
      "Reply delivered. Maya still has revision 4.",
      "One edit · One reply delivered · No draft shared.",
    ];
    if (decline) {
      labels[1] = "Decline and reply";
      results[1] =
        "Your sentence stays unchanged. Maya receives your decision.";
      results[2] =
        "Original kept. The notification failed. Retry sends only your reply.";
      results[4] = "No edit · One reply delivered · No draft shared.";
    }
    const passage =
      "The " + (edits ? "<b>last</b> " : "") + "train left at six.";
    proof.innerHTML = `<article class="final stack box" style="--paper:${paper};--text:${ink};--accent:${accent};--on:${paper};--muted:${ink}">
<div class="row between"><small>Chapter 04 / ${expressions[root]}</small><span>With Maya · Revision 4</span></div>
${query(el, "illustration").checked ? '<div class="strip"></div>' : ""}
<div class="grid"><section class="style${scope} work stack" data-section="${scope}"><small>Manuscript · ${expressions[scope]}</small><h2>Private draft 5</h2><div class="pass">${passage}</div>${edits ? "<p>Original · The train left at six.</p>" : "<p>Suggestion · The <b>last</b> train left at six.</p>"}</section>
<section class="style${component} work stack" data-component="${component}"><small>${step < 2 ? "Threshold" : "Exchange"} · ${expressions[component]}</small><h2 tabindex="-1">${deferred ? "Saved for later" : ["One suggestion", "Ready to apply?", "Reply failed", "Maya notified", "Receipt"][step]}</h2><p>${deferred ? "The original is unchanged. No reply has been sent." : results[step]}</p>
<div class="row"><button id="next" class="primary">${deferred ? "Resume" : labels[step]}</button>${step === 0 && !deferred ? '<button id="decline">Preview decline</button>' : ""}${step === 1 && !deferred ? '<button id="revise">Go back</button>' : ""}${step < 2 && !deferred ? '<button id="later">Decide later</button>' : ""}</div><i aria-hidden="true"></i></section></div></article>`;
    query(el, "counts").textContent =
      "Local edits · " + edits + "　Reply attempts · " + attempts;
    query(el, "fail").disabled = step >= 2;
  }
  proof.onclick = (e) => {
    if (!e.target.matches("button")) return;
    if (e.target.id === "revise") {
      step = 0;
      decline = false;
    } else if (e.target.id === "decline") {
      step = 1;
      decline = true;
    } else if (e.target.id === "later") deferred = true;
    else if (deferred) deferred = false;
    else if (step === 1) {
      if (!decline) edits++;
      attempts++;
      step = query(el, "fail").checked ? 2 : 3;
    } else if (step === 2) {
      attempts++;
      step = 3;
    } else if (step === 4) step = 3;
    else step++;
    draw();
    const response = proof.querySelector("[data-component]");
    if (!reduce.matches && query(el, "animate").checked)
      respond(response, +response.dataset.component, 140);
    proof.querySelector("[tabindex]").focus();
  };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  el.onchange = draw;
  query(el, "again").onclick = () => {
    step = edits = attempts = 0;
    deferred = false;
    decline = false;
    draw();
  };
  draw();
  reduce.addEventListener("change", draw);
  return () => reduce.removeEventListener("change", draw);
}
