import { query, select, expressions, number, verdict } from "./ui.js";
export const name = "Documentation",
  title = "Two doors into the same chapter",
  lead =
    "One reader is making their first button. Another needs the default type during a release. Try both journeys without losing the example.";
const titles = [
  "Home",
  "Get started",
  "Button",
  "Playground",
  "Blocks",
  "API reference",
];
const tags = [
  "welcome chapter overview",
  "install pnpm import svelte",
  "submit action intent",
  "edit variant loading demo",
  "gallery article billing calendar",
  "button type submit variant loading disabled",
];
export function mount(el) {
  let requests = 0;
  let page = 0,
    variant = 0,
    busy = false,
    message = "Try sending a draft.";
  el.innerHTML = `<div class="tools row"><label>Find a page<input type="search" id="search" placeholder="Try loading or install"></label>${select("expression", "Expression", expressions)}<button id="direct">Button API</button></div><div class="docs"><div class="stack" id="links"></div><article id="reader" class="box"></article></div>${verdict("Give each topic a guided path and a stable reference shortcut. A story earns its place by helping someone predict a result. Returning readers should reach the default value in one action.")}`;
  const reader = query(el, "reader");
  function links() {
    const q = query(el, "search").value.trim().toLowerCase();
    query(el, "links").innerHTML =
      titles
        .map((t, i) =>
          (t + " " + tags[i]).toLowerCase().includes(q)
            ? `<button data-page="${i}" aria-pressed="${page === i}">${t}</button>`
            : "",
        )
        .join("") || '<p role="status">No matches. Try “type”.</p>';
  }
  function draw() {
    const next = (i, label) => `<button data-page="${i}">${label} →</button>`;
    const data = [
      `<div class="strip"></div><h3>Told like a Story · For Everyone</h3><p>A writer presses Send twice on a slow connection. Can one button help avoid a second submission?</p><div class="row">${next(1, "Build the example")}${next(5, "Look up a prop")}</div>`,
      `<p>In a Svelte 5 project, install the library and import the component.</p><pre>pnpm add blessing-ui</pre><pre>&lt;script&gt;\n  import { BlessButton } from "blessing-ui";\n&lt;/script&gt;\n\n&lt;BlessButton&gt;Send draft&lt;/BlessButton&gt;</pre>${next(2, "Choose what the button does")}`,
      `<h3>Should this submit a form?</h3><p>By default, BlessButton uses type="button". Use type="submit" for the action that submits a form. A preview button can keep the default.</p><h3>What if delivery takes a moment?</h3><p>Set loading while the request is in flight. The button keeps focus and ignores extra clicks. The application still needs to track delivery.</p>${next(3, "Try two clicks")}`,
      `<p>Send a simulated request. Press the same button again before confirming the reply. The accepted request count should stay at one.</p>${select("variant", "Variant", ["solid", "outline", "ghost"])}<div class="row"><button id="send"></button><button id="reply">Confirm receipt</button></div><output role="status" id="delivery"></output><pre id="source"></pre><p>This HTML mock illustrates the documented states. The code shows the corresponding Svelte props.</p>${next(4, "See it in a block")}`,
      `<p>One component, three reasons to use it. Select a block to see the action and what follows.</p><div class="grid">${[
        ["Article", "Send revision", "Editor receives a copy."],
        ["Billing", "Request invoice", "Billing receives your request."],
        ["Calendar", "Invite family", "Your family receives the date."],
      ]
        .map(
          ([label, cta, result], i) =>
            `<details><summary><div class="strip" style="background-image:var(--${["train", "sky", "coast"][i]})"></div>${label}</summary><b>${cta}</b><p>${result}</p></details>`,
        )
        .join("")}</div>${next(5, "Check the API")}`,
      `<h3>BlessButton · Selected props</h3><dl>${[
        ["type", "Default button. Set submit to submit a form."],
        ["variant", "solid, outline or ghost."],
        ["loading", "Shows busy state, keeps focus and ignores clicks."],
        ["disabled", "Prevents activation."],
      ]
        .map(([key, text]) => `<dt><code>${key}</code></dt><dd>${text}</dd>`)
        .join("")}</dl>${next(3, "Return to the playground")}`,
    ];
    reader.className = "box stack e" + number(el, "expression");
    reader.innerHTML =
      `<small>Volume 01 / 0${page + 1}</small><h2 tabindex="-1">${titles[page]}</h2>` +
      data[page];
    if (page === 3) {
      query(el, "variant").value = variant;
      sync();
    }
    links();
  }
  function sync() {
    const button = query(el, "send"),
      value = ["solid", "outline", "ghost"][variant];
    button.className = value;
    button.textContent = busy ? "Sending…" : "Send draft";
    button.setAttribute("aria-busy", busy);
    query(el, "reply").disabled = !busy;
    query(el, "delivery").textContent = message;
    query(el, "source").textContent =
      '<BlessButton variant="' +
      value +
      '" loading={' +
      busy +
      "}>Send draft</BlessButton>";
  }
  el.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.id === "send" && !busy) {
      busy = true;
      requests++;
      message = requests + " pending request";
      sync();
    }
    if (b.id === "reply") {
      busy = false;
      message = requests + " receipt confirmed";
      requests = 0;
      sync();
      query(el, "send").focus();
    }
    if (b.dataset.page || b.id === "direct") {
      page = b.id === "direct" ? 5 : +b.dataset.page;
      query(el, "search").value = "";
      draw();
      reader.querySelector("h2").focus();
    }
  };
  el.onchange = (e) => {
    if (e.target.id === "variant") {
      variant = +e.target.value;
      sync();
    }
    if (e.target.id === "expression") draw();
  };
  query(el, "search").oninput = links;
  draw();
}
