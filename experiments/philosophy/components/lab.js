const $ = (id) => document.getElementById(id);
const languages = ["Manuscript", "Threshold", "Exchange"];
const expressions = ["Continuity", "Composition", "Dialogue", "Narration"];
const colors = [
  ["Megumi", "e85078", "b63c5c"],
  ["Utaha", "e03028", "b4221b"],
  ["Izumi", "4090d0", "306d9d"],
  ["Michiru", "b878b0", "885882"],
  ["Eriri", "c8e018", "566700"],
  ["Tomoya", "5870f8", "4055c4"],
];
const paths = [
  "M3 4h18v16H3zM8 4v16m4-11h5m-5 5h3",
  "M3 4h18v16H3zM3 12h18m-9-3 3 3-3 3",
  "M3 4h14v10H8l-4 3v-3H3zM20 9h1v10h-3v2l-4-2H9v-2",
  "M2 17C9 17 9 7 16 7h5m-4-4 4 4-4 4",
  "M3 4h18v16H3zM13 4l-4 16m3-8h9",
  "M3 4h18v13H11l-5 4v-4H3zM7 10h1m3 0h1m3 0h1",
  "M3 4q6-1 9 2 3-3 9-2v15q-6-1-9 2-3-3-9-2zM12 6v15",
  "M4 20l1-5L17 3l4 4L9 19zM14 6l4 4",
  "M3 7h18v13H3zM8 7V4h8v3m-13 6h18m-9-1v3",
  "M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M8 15h2m4 0h2",
  "M4 4v6h6M4 10a8 8 0 1 1 1 7",
  "M13 2L4 14h7l-1 8 10-13h-8z",
];
const icon = (i) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[i]}"/></svg>`;
const body = document.body;
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const modal = document.querySelector("dialog");
const samples = [...document.querySelectorAll(".sample")];
const tabs = [...document.querySelectorAll("[role=tab]")];

const notes = [
  [
    "Keep the work in view",
    "A margin line connects the field, card and review. The title stays with the work. Change it and watch the other components. Can you still identify the saved version?",
  ],
  [
    "Show the consequence",
    "A dividing line separates the current chapter from the action that changes it. Try sending to the team. Can you predict who will see the draft before you confirm?",
  ],
  [
    "Make room for a reply",
    "A speaker label introduces each decision. The reply has its own shape and names the next person. Can you tell who owes whom feedback?",
  ],
];
const voices = [
  "You",
  "Author",
  "Reviewer",
  "Reader",
  "Chapter",
  "Reader",
  "Author",
  "System",
];
const context = [
  "Draft",
  "Title",
  "Access",
  "Details",
  "Preview",
  "Reading",
  "Sharing",
  "Updates",
];
const expressionsHelp = [
  "Stay with a moving point as the state changes.",
  "Two edges close around the new state.",
  "An answer follows the action in two beats.",
  "An underline traces the reading direction.",
];
let lang = 0,
  exp = 0,
  palette = 0,
  blind = false,
  dark = false,
  motion = true;
let saved, shared, pages, activity, tab, revision;
const audience = () => ($("team").checked ? "team" : "editor");
const title = () => $("title").value.trim();
const valid = () => !!title();
const enabled = () => motion && !reduce.matches;
function init() {
  paths.push(
    "M2 12Q12-3 22 12 12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    "M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12",
    "M3 5h18v15H3zM7 5V2m10 3V2M7 12l3 3 6-6",
    "M4 12l5 5L20 6",
    "M2 11 22 3l-7 18-4-7zM11 14 22 3",
    "M12 3v18M3 12h18M6 6l12 12M6 18 18 6",
  );
  $("reset").innerHTML = icon(10);
  $("save").innerHTML = icon(14) + "Save draft";
  $("review").innerHTML = icon(16) + "Send for review";
  $("symbol").innerHTML = icon(15);
  $("notes").innerHTML = icon(6) + "Design notes";
  samples.forEach((sample, i) => {
    const head = sample.previousElementSibling;
    const name = head.textContent;
    head.innerHTML = `<span>0${i + 1}</span>${name}<button aria-label="${name} motion" title="Toggle motion for ${name}" aria-pressed="true">${icon(11)}</button>`;
    const btn = head.querySelector("button");
    btn.onclick = () => {
      sample.classList.toggle("still");
      btn.setAttribute("aria-pressed", !sample.classList.contains("still"));
      animate(sample);
    };
    sample.parentElement.addEventListener("click", (e) => {
      if (e.target.closest(".sample button, .sample input")) animate(sample);
    });
  });
  group(
    "languages",
    languages.map((n, i) => icon(i) + n),
    (i) => (lang = i),
  );
  group(
    "expressions",
    expressions.map((n, i) => icon(i + 3) + n),
    (i) => (exp = i),
  );
  group(
    "swatches",
    colors.map(([, c]) => `<span style="background:#${c}"></span>`),
    (i) => (palette = i),
  );
  $("theme").onclick = () => {
    dark = !dark;
    style();
  };
  $("blind").onclick = () => {
    blind = !blind;
    style();
  };
  $("motion").onclick = () => {
    motion = !motion;
    style();
  };
  reduce.onchange = style;
  $("reset").onclick = reset;
  $("title").oninput = () => {
    update();
    animate(samples[1]);
  };
  $("team").parentElement.parentElement.onchange = update;
  $("feedback").onchange = update;
  $("save").onclick = save;
  $("restore").onclick = () => {
    $("title").value = saved;
    update();
    notify("Draft restored", saved);
  };
  $("review").onclick = () => open("review");
  $("card").onclick = () => open("card");
  $("notes").onclick = () => open("guide");
  $("close").onclick = () => modal.close();
  $("dismiss").onclick = () => {
    $("notice").hidden = true;
    $("replay").focus();
  };
  $("replay").onclick = () =>
    notify($("message").textContent, $("detail").textContent);
  $("advance").onclick = () => {
    pages = pages === 8 ? 0 : pages + 1;
    update();
    $("live").textContent = $("page").textContent;
  };
  tabs.forEach((button, i) => {
    button.setAttribute("aria-controls", "panel");
    button.onclick = () => {
      tab = i;
      update();
    };
    button.onkeydown = (e) => {
      const next = {
        ArrowRight: (i + 1) % 3,
        ArrowLeft: (i + 2) % 3,
        Home: 0,
        End: 2,
      }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    };
  });
  reset();
  style();
}
function group(id, items, select) {
  $(id).innerHTML = items
    .map((label, i) => `<button aria-pressed="${!i}">${label}</button>`)
    .join("");
  Array.from($(id).children).forEach(
    (el, i) =>
      (el.onclick = () => {
        for (const item of $(id).children)
          item.setAttribute("aria-pressed", item === el);
        select(i);
        style();
      }),
  );
}
function style() {
  if (!enabled()) $("inside").classList.remove("playing");
  body.dataset.lang = languages[lang];
  body.dataset.exp = expressions[exp];
  body.classList.toggle("blind", blind);
  body.classList.toggle("dark", dark);
  const [name, color, ink] = colors[palette];
  body.style.setProperty("--color", "#" + color);
  body.style.setProperty("--ink", "#" + ink);
  $("name").textContent = blind ? String(palette + 1) : name;
  Array.from($("swatches").children).forEach((el, i) => {
    el.title = blind ? "Palette " + (i + 1) : colors[i][0];
    el.setAttribute("aria-label", el.title);
  });
  $("blind").innerHTML = icon(12) + (blind ? "Show identity" : "Hide identity");
  $("blind").setAttribute("aria-pressed", blind);
  $("theme").innerHTML = icon(13) + "Dark";
  $("theme").setAttribute("aria-pressed", dark);
  $("motion").textContent = reduce.matches ? "Reduced" : motion ? "On" : "Off";
  $("motion").setAttribute("aria-checked", enabled());
  $("motion").disabled = reduce.matches;
  samples.forEach((sample, i) => {
    sample.dataset.voice = lang === 2 ? voices[i] : context[i];
    sample.previousElementSibling.querySelector("button").disabled = !enabled();
    animate(sample);
  });
  update();
}
function reset() {
  saved = "After the rain";
  shared = null;
  revision = 1;
  pages = 5;
  tab = 0;
  activity = "Draft created. No copy has been shared.";
  $("title").value = saved;
  $("team").checked = false;
  document.querySelector("[name=who]").checked = true;
  $("feedback").checked = true;
  update();
  notify("Draft ready", "Only you can see this chapter.");
}
function update() {
  const dirty = title() !== saved;
  $("saveStatus").textContent = !valid()
    ? "Add a title to save."
    : dirty
      ? "Unsaved · " + saved
      : "Saved locally · Revision " + revision;
  $("restore").disabled = !dirty;
  $("save").disabled = !valid();
  $("review").disabled = !valid();
  $("review").innerHTML =
    icon(16) +
    (lang === 1
      ? "Review before sending"
      : lang === 2
        ? "Ask the " + audience()
        : "Send for review");
  $("title").setAttribute("aria-invalid", !valid());
  $("title").setAttribute("aria-describedby", "error");
  $("count").textContent = $("title").value.length + "/40";
  $("error").textContent = valid() ? "" : "Give this chapter a title.";
  $("cardTitle").textContent = title() || "Untitled";
  $("cardState").textContent = dirty
    ? "Unsaved changes"
    : shared?.rev === revision
      ? "Sent to " + shared.to
      : "Private draft";
  $("audience").textContent =
    "To the " +
    audience() +
    ($("feedback").checked ? " · Feedback requested" : " · Read only");
  $("percent").textContent = Math.round((100 * pages) / 8) + "%";
  $("page").textContent = pages + " of 8 pages";
  $("track").value = pages;
  $("advance").textContent = pages === 8 ? "Read again" : "Next page";
  tabs.forEach((b, i) => {
    b.tabIndex = tab === i ? 0 : -1;
    b.setAttribute("aria-selected", tab === i);
  });
  $("panel").setAttribute("aria-labelledby", tabs[tab].id);
  $("panel").textContent = [
    (title() || "Untitled") + " · " + pages + " of 8 pages read.",
    activity,
    shared
      ? "Last shared with the " + shared.to + " · " + shared.mode
      : "A private draft stays yours until you confirm sharing.",
  ][tab];
}
function save() {
  if (!valid()) return;
  if (title() !== saved) revision++;
  saved = title();
  activity = "Saved revision " + revision + " · " + saved;
  update();
  notify("Saved locally", saved + " · Revision " + revision);
}
function open(type) {
  const review = type === "review";
  const guide = type === "guide";
  const mode = $("feedback").checked ? "Feedback requested" : "Read only";
  const dirty = title() !== saved;
  const heading = guide
    ? notes[lang][0]
    : review
      ? "Share with the " + audience() + "?"
      : title() || "Untitled";
  const lead = [
    "A copy of “" + title() + "” goes to the " + audience() + ". ",
    "After sending, the " + audience() + " can read this version. ",
    "The " +
      audience() +
      ($("feedback").checked
        ? " will be asked for feedback. "
        : " will receive a read-only copy. "),
  ][lang];
  const text = guide
    ? notes[lang][1]
    : review
      ? lead +
        (dirty
          ? "Your changes will be saved first. "
          : "Revision " + revision + ". ") +
        (lang === 2 ? "" : mode + ". ") +
        "A sent copy cannot be withdrawn."
      : $("cardState").textContent +
        " · " +
        $("page").textContent +
        " read. " +
        (shared
          ? "Last sent to the " + shared.to + " as “" + shared.title + "”."
          : "No copy has been sent.");
  $("inside").innerHTML =
    '<small></small><h2 id="heading"></h2><strong></strong><p></p><div class="row"><button id="cancel"></button></div>';
  const find = (sel) => $("inside").querySelector(sel);
  find("small").textContent = guide
    ? languages[lang] + " · " + expressions[exp]
    : "Chapter 04";
  $("heading").textContent = heading;
  find("strong").textContent = review
    ? title()
    : guide
      ? expressionsHelp[exp]
      : "";
  find("p").textContent = text;
  $("cancel").textContent = review ? "Cancel" : "Done";
  $("cancel").onclick = () => modal.close();
  if (guide) {
    find(".row").insertAdjacentHTML(
      "beforebegin",
      `<ul>
 <li><b>Art and love.</b> Ask for feedback on a specific draft. Keep the writer’s private copy intact.</li>
 <li><b>Archetype and authenticity.</b> The card identifies the work. Switch between overview, activity and notes to see it from different roles.</li>
 <li><b>Possibility and commitment.</b> Saving is local. Opening the dialog previews a commitment. Only confirmation shares the copy.</li>
 <li><b>Consumer becoming creator.</b> Change the title. Watch the card become your own before you save.</li>
 <li><b>Belonging and voice.</b> Choose who sees the work and whether you want feedback. Check the recipient in the dialog and the toast.</li>
 <li><b>Comparison and self-worth.</b> Advance through eight pages at your own pace. Progress measures the reading, not the reader.</li>
 </ul><p>Use the lightning switch on each component to isolate its motion. Hide identity removes the artwork, logo and character names.</p>`,
    );
  }
  if (review) {
    const send = document.createElement("button");
    send.className = "main";
    send.textContent = dirty ? "Save and send" : "Send copy";
    send.onclick = () => {
      if (dirty) save();
      shared = { rev: revision, title: saved, to: audience(), mode };
      activity = "Sent revision " + revision + " to the " + shared.to + ".";
      modal.close();
      update();
      notify("Copy sent", activity);
    };
    find(".row").append(send);
  }
  modal.showModal();
  $("cancel").focus();
  $("inside").classList.toggle(
    "still",
    samples[review ? 6 : 4].classList.contains("still"),
  );
  animate($("inside"));
}
function notify(message, detail) {
  $("notice").hidden = false;
  $("message").textContent = message;
  $("detail").textContent = detail;
  $("live").textContent = message + ". " + detail;
  animate(samples[7]);
}
function animate(el) {
  el.classList.remove("playing");
  if (!enabled() || el.classList.contains("still")) return;
  void el.offsetWidth;
  el.classList.add("playing");
}
init();
