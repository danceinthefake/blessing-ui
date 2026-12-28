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
const scenes = [
  {
    tab: "Studio",
    title: "The last train",
    label: "Chapter 04",
    who: "Maya",
    role: "Editor",
    item: "opening line",
    old: "The train left at six.",
    next: "The <mark>last</mark> train left at six.",
    other: "The train left at dusk.",
    why: "“Last” makes the departure feel final.",
    receipt: "Revision 4 received",
    local: "Private draft 5",
    question: "What will Maya see?",
    effect: "Maya keeps revision 4. Only your private draft changes.",
    action: "Apply to draft 5",
    done: "Draft 5 updated locally",
    nextStep: "Send revision 5",
    sent: "Revision 5 received",
    review: "Review has begun. You can still suggest a correction.",
    offer: "Propose correction",
    hint: "A writer catches a mistake just after sending a chapter.",
  },
  {
    tab: "Payroll",
    title: "Friday shift",
    label: "Payroll · 12–18 April",
    who: "Noah",
    role: "Manager",
    item: "clock-out time",
    old: "09:00 – 16:00 · 7 hours",
    next: "09:00 – <mark>17:00</mark> · 8 hours",
    other: "09:00 – 16:30 · 7.5 hours",
    why: "Please check the revised clock-out time.",
    receipt: "7 hours submitted",
    local: "Private timesheet",
    question: "Will this change my pay?",
    effect: "Only your draft changes. Submit by Friday at noon for approval.",
    action: "Update hours",
    done: "8 hours saved locally",
    nextStep: "Submit 8 hours",
    sent: "8 hours awaiting approval",
    review: "Payroll has closed. Request a correction for the next period.",
    offer: "Request correction",
    hint: "An employee spots a missing hour before payroll closes.",
  },
  {
    tab: "Family",
    title: "A day by the lake",
    label: "Family calendar",
    who: "Rin",
    role: "Organizer",
    item: "outing date",
    old: "Saturday, 17 April",
    next: "<mark>Sunday</mark>, 18 April",
    other: "Monday, 19 April",
    why: "Everyone can join on Sunday.",
    receipt: "Saturday saved",
    local: "Private plan",
    question: "Who gets the new date?",
    effect: "Only your plan changes. Send an invitation to update the family.",
    action: "Choose Sunday",
    done: "Sunday saved locally",
    nextStep: "Invite family",
    sent: "Sunday invitation sent",
    review: "The original invitation is out. Send a new date separately.",
    offer: "Suggest another date",
    hint: "A family moves a trip so everyone can join.",
  },
];
let lang = 0,
  exp = 0,
  palette = 0,
  index = 0;
const states = scenes.map(() => ({ phase: "open" }));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const root = document.body;
function group(id, items, current, choose) {
  const el = $(id);
  el.innerHTML = items
    .map(
      (html, i) => `<button aria-pressed="${i === current}">${html}</button>`,
    )
    .join("");
  Array.from(el.children).forEach(
    (btn, i) =>
      (btn.onclick = () => {
        for (const sibling of el.children)
          sibling.setAttribute("aria-pressed", String(sibling === btn));
        choose(i);
        render();
      }),
  );
}
group(
  "directions",
  languages.map(
    (n, i) => icon(i) + n + "<small>" + ["A", "B", "C"][i] + "</small>",
  ),
  lang,
  (i) => (lang = i),
);
group(
  "expressions",
  expressions.map((n, i) => icon(i + 3) + n),
  exp,
  (i) => (exp = i),
);
group(
  "colors",
  colors.map(
    ([n, c]) =>
      `<span title="${n}" style="background:#${c}"><em class="sr">${n}</em></span>`,
  ),
  palette,
  (i) => (palette = i),
);
group(
  "scenarios",
  scenes.map((s, i) => icon(i + 7) + s.tab),
  index,
  (i) => (index = i),
);
for (const [id, i] of [
  ["reset", 10],
  ["challenge", 11],
  ["guide", 6],
])
  $(id).insertAdjacentHTML("afterbegin", icon(i));
$("motion").onchange = render;
reduced.onchange = render;
$("reset").onclick = () => {
  states[index] = { phase: "open" };
  render();
  $("announce").textContent = "Scene reset";
};
$("challenge").onclick = () => show(true);
$("guide").onclick = () => show(false);

function render() {
  const s = scenes[index],
    state = states[index];
  const [name, swatch, ink] = colors[palette];
  $("name").textContent = name;
  root.style.setProperty("--color", "#" + swatch);
  root.style.setProperty("--accent", "#" + ink);
  root.dataset.exp = expressions[exp];
  root.dataset.lang = languages[lang];
  root.dataset.scenario = index;
  root.classList.toggle("animate", $("motion").checked && !reduced.matches);
  $("motion").disabled = reduced.matches;
  $("reduced").textContent = reduced.matches
    ? "System reduced motion is on."
    : "";
  const status =
    state.phase === "unknown"
      ? "Receipt unconfirmed"
      : state.phase === "sent"
        ? s.sent
        : state.phase === "locked" || state.phase === "requested"
          ? "Changes closed"
          : s.receipt;
  $("scene").innerHTML =
    `<div class="cover"><div class="eyebrow">${s.label}</div><h1>${s.title}</h1><span class="status">${status}</span></div>
 <div class="body"><div class="meta"><b>${state.phase === "sent" ? "Shared" : s.local}</b><span>${languages[lang]} · ${expressions[exp]}</span></div>
 <div class="beat">${content(s, state)}</div></div>`;
}
const button = (event, text, style = "") =>
  `<button class="${style}" data-action="${event}">${text}</button>`;
const actions = (...parts) =>
  '<div class="actions">' + parts.join("") + "</div>";
function content(s, state) {
  const primary = (event, text) => button(event, text, "primary");
  const value = state.accepted ? s.next : state.changed ? s.other : s.old;
  const record =
    state.phase === "unknown" || state.phase === "stale"
      ? ""
      : `<div class="record"><small>${state.phase === "sent" ? "Shared" : "Local copy"}</small><strong>${value}</strong></div>`;
  const result = (title, copy, ...buttons) =>
    `<div class="result"><h3 tabindex="-1">${title}</h3><p>${copy}</p>${record}${actions(...buttons)}</div>`;
  switch (state.phase) {
    case "unknown":
      return result(
        "Did it arrive?",
        "The connection dropped. Check before sending another copy.",
        primary("open", "Check status"),
      );
    case "locked":
      return result(
        "The change window closed",
        s.review,
        primary("requested", s.offer),
      );
    case "requested":
      return result(
        "Correction requested",
        s.who + " received your request. Your private copy is unchanged.",
      );
    case "stale":
      return result(
        "Your copy has changed",
        `Your latest version reads “${s.other}”. The suggestion was based on “${s.old}”`,
        primary("compare", "Compare with latest"),
        button("defer", "Decide later"),
      );
    case "retry":
      return result(
        state.accepted ? s.done : "Original kept",
        s.who +
          " hasn’t received your decision. Retry the reply without changing your work again.",
        primary("retryReply", "Retry reply"),
      );
    case "defer":
      return result(
        "Saved for later",
        "Your choice is still open. No reply was sent.",
        primary("resume", "Resume review"),
      );
    case "decline":
      return result(
        "Original kept",
        s.who + " received your decision. No changes were applied.",
      );
    case "accept":
      return result(
        s.done,
        s.who + " received your decision. Your updated copy is still private.",
        primary("sent", s.nextStep),
        button("later", "Share later"),
      );
    case "later":
      return result(
        "Saved privately",
        "Only you can see the changes.",
        primary("sent", s.nextStep),
      );
    case "sent":
      return result(
        s.sent,
        "The update has been shared. Your review is complete.",
      );
  }
  const current = state.changed ? s.other : s.old;
  const scope = state.changed
    ? `<p>Based on “${s.old}” · Applying replaces your latest value.</p>`
    : "";
  const example =
    exp === 3
      ? `<p class="narrative">${s.who} has a suggestion. Your copy still reads “${current}”</p>`
      : "";
  const answer = exp === 2 ? `<small class="answer">Your reply</small>` : "";
  const comparison =
    lang === 1
      ? `<div class="preview"><small>${state.original ? "Current value" : "After applying"}</small><strong>${state.original ? current : s.next}</strong>${button("switch", state.original ? "Show preview" : "Show original")}</div>`
      : "";
  const speaker = `<div class="speaker"><b>${s.who}</b> · ${s.role} &nbsp; ${s.why}</div>`;
  const diff = `<div class="diff"><div><small>Current</small><strong>${current}</strong></div><div><small>Suggested</small><strong>${s.next}</strong></div></div>`;
  const title = `<h3 tabindex="-1">Review the ${s.item}</h3>`;
  const question = `<h3 tabindex="-1">${s.question}</h3><p>${s.effect}</p>`;
  const review = [
    title + example + scope + diff + speaker,
    question + example + scope + comparison + speaker,
    speaker +
      example +
      scope +
      `<div class="request"><small>Requested change</small><strong>${s.next}</strong></div>` +
      title +
      `<p>Currently “${current}”</p>`,
  ][lang];
  return (
    review +
    answer +
    `<p class="policy">${state.fail ? "Offline test · " : ""}${s.who} sees acceptance or decline. Deferring stays private.</p>` +
    actions(
      primary("accept", s.action),
      button("decline", "Decline"),
      button("defer", "Decide later", "quiet"),
    )
  );
}
function act(event) {
  const state = states[index];
  if (event === "switch") {
    state.original = !state.original;
    render();
    $("scene").querySelector("[data-action=switch]").focus();
    $("announce").textContent =
      $("scene").querySelector(".preview strong").textContent;
    return;
  }
  if (event === "compare") state.compared = true;
  if (event === "resume" && state.changed && !state.compared) event = "stale";
  if (event === "accept" || event === "decline")
    state.accepted = event === "accept";
  if (event === "retryReply") event = state.accepted ? "accept" : "decline";
  else if (state.fail && ["accept", "decline"].includes(event)) event = "retry";
  state.phase = ["compare", "resume"].includes(event) ? "open" : event;
  render();
  const target = $("scene").querySelector(".beat");
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  if (target.getBoundingClientRect().top < 0)
    target.scrollIntoView({ block: "start" });
  $("announce").textContent =
    $("scene").querySelector(".status").textContent +
    " · " +
    target.querySelector("h3").textContent;
}
$("scene").onclick = (e) => {
  const b = e.target.closest("[data-action]");
  if (b) act(b.dataset.action);
};
const dialog = document.querySelector("dialog");
function show(test) {
  const s = scenes[index];
  const copy = [
    [
      "Keep the work in view",
      "Compare the original with the suggestion. Apply it, then check which copy changed. Can you still tell what the recipient has?",
    ],
    [
      "Make the boundary clear",
      "Predict what the other person will see before applying the suggestion. Stop before sharing. Was your prediction right?",
    ],
    [
      "Follow the reply",
      "Decide later, then return and decline. Which action reached the other person? Try the lost reply next.",
    ],
  ][lang];
  $("detail").innerHTML = test
    ? `<h3 id="heading">Try an interruption</h3><p>Start this scene again with a simulated failure.</p>${button("unknown", "Lost receipt")}${button("stale", "Conflicting edit")}${button("locked", "Deadline passed")}${button("offline", "Reply fails after decision")}`
    : `<small>${languages[lang]} / ${expressions[exp]}</small><h3 id="heading">${copy[0]}</h3><p>${s.hint}</p><p>${copy[1]}</p><p>${["Follow one action to its result.", "Read related facts in paired frames.", "Follow the speaker and response.", "Read the change in sequence."][exp]}</p><small>Local simulation · No data is sent</small>`;
  dialog.showModal();
}
$("detail").onclick = (e) => {
  const event = e.target.dataset.action;
  if (!event) return;
  dialog.close();
  states[index] = { fail: event === "offline", changed: event === "stale" };
  act(event === "offline" ? "open" : event);
};
render();
