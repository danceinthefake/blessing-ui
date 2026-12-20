import {
  expressions,
  languages,
  select,
  number,
  query,
  verdict,
} from "./ui.js";
export const name = "Applications",
  title = "Six people press Send",
  lead =
    "A writer, an operator and a parent all need a different answer after a click. Try each task. Interrupt the receipt and recover it without repeating the action.";
const cases = [
  {
    app: "Studio",
    title: "A summer detour",
    eyebrow: "Chapter 04 · Private draft 5",
    owner: "Maya · Editor",
    note: "I can review the last line before noon.",
    prompt: "Which ending should Maya read?",
    choices: ["The train left at six.", "The last train left at six."],
    action: "Send revision 5",
    effect: "Maya receives this copy. Your working draft stays private.",
    done: "Revision 5 delivered",
    next: "Follow the review in Activity.",
    art: "train",
    facts: [
      ["Current copy", "Revision 4"],
      ["Working copy", "Revision 5"],
    ],
  },
  {
    app: "Operations",
    title: "Service desk",
    eyebrow: "Morning watch · 09:30",
    owner: "Service desk · On call",
    note: "The queue is growing. Which incident needs an owner?",
    prompt: "Assign an incident to the on-call desk",
    choices: [
      "INC-81 · Checkout delay",
      "INC-82 · Search timeout",
      "INC-83 · Export queue",
    ],
    action: "Assign incident",
    effect: "The on-call desk takes ownership. The incident stays open.",
    done: "Assigned to service desk",
    next: "Wait for acknowledgment before closing the incident.",
    facts: [
      ["Open", "12"],
      ["Unassigned", "3"],
      ["Due soon", "2"],
    ],
  },
  {
    app: "Payroll",
    title: "Friday timesheet",
    eyebrow: "12–18 April · Due Friday at noon",
    owner: "Noah · Manager",
    note: "Check the end of your shift before I approve it.",
    prompt: "Correct the shift that began at 09:00",
    choices: ["16:30 · 7.5 hours", "17:00 · 8 hours", "17:30 · 8.5 hours"],
    action: "Submit correction",
    effect: "Noah sees the corrected hours. Pay changes only after approval.",
    done: "Awaiting manager approval",
    next: "Check the approval record before payroll closes.",
    facts: [
      ["Submitted", "7 hours"],
      ["Recorded end", "16:00"],
    ],
  },
  {
    app: "Shop",
    title: "Coastal sketchbook",
    eyebrow: "Order 104 · Exchange",
    owner: "Store · Returns team",
    note: "Your exchange is eligible until Friday.",
    prompt: "Select a replacement cover",
    choices: ["Seaside blue", "Sunset pink", "Forest green"],
    action: "Request exchange",
    effect: "The store receives a request. No payment or shipment occurs.",
    done: "Exchange requested",
    next: "Wait for a return label before posting your book.",
    art: "coast",
    facts: [
      ["Quantity", "1 book"],
      ["Extra cost", "$0.00"],
    ],
  },
  {
    app: "Family",
    title: "Picnic by the lake",
    eyebrow: "Family calendar · April",
    owner: "Rin · Organizer",
    note: "Which days work for you? Pick as many as you like.",
    prompt: "Share your available dates",
    choices: ["Saturday 17", "Sunday 18", "Saturday 24"],
    multi: true,
    action: "Share dates",
    effect: "The family sees your availability. Rin still chooses the date.",
    done: "Availability shared",
    next: "Look for Rin’s invitation when the family chooses a date.",
    art: "coast",
    facts: [
      ["Replied", "3 of 5"],
      ["Date", "Undecided"],
    ],
  },
  {
    app: "Learning",
    title: "Reading the night sky",
    eyebrow: "Lesson 03 · Practice",
    owner: "Teacher · Private exercise",
    note: "Which object reflects sunlight as it orbits Earth?",
    prompt: "Choose an answer",
    choices: ["The Moon", "The Sun", "Polaris"],
    action: "Check answer",
    effect: "Only you see the result. Practice never changes your grade.",
    done: "Correct · The Moon reflects sunlight.",
    next: "Explain the difference between a star and a moon.",
    art: "sky",
    facts: [
      ["Lesson", "3 of 6"],
      ["Attempts", "Unlimited"],
    ],
  },
];
export function mount(el) {
  const states = cases.map(() => ({
    selected: new Set(),
    phase: "edit",
    lost: false,
  }));
  el.innerHTML = `<div class="row tools">${select(
    "case",
    "Application",
    cases.map((c) => c.app),
  )}${select("lang", "Language", languages)}${select("exp", "Expression", expressions)}<button id="restart">Restart task</button></div><div id="app"></div>${verdict("Use Manuscript when comparing content, Threshold before a consequential action, and Exchange when responsibility passes to someone else. In a private exercise, a named recipient can suggest unintended disclosure. Keep the actual audience explicit.")}`;
  const app = query(el, "app"),
    idx = () => number(el, "case"),
    current = () => states[idx()];
  function draw() {
    const c = cases[idx()],
      s = current(),
      lang = number(el, "lang"),
      exp = number(el, "exp");
    const facts = c.facts
      .map(
        ([key, value]) => `<div><small>${key}</small><h3>${value}</h3></div>`,
      )
      .join("");
    const owner = `<div class="owner"><b>${c.owner}</b><p>${c.note}</p></div>`;
    const change = `<div class="change"><small>What changes</small><p>${c.effect}</p></div>`;
    const subject = `<div class="row facts">${facts}</div>`;
    const chosen = [...s.selected].map((i) => c.choices[i]).join(" · ");
    const pending = s.phase === "unknown",
      done = s.phase === "done",
      wrong = idx() === 5 && !s.selected.has(0);
    const result = wrong
      ? "Try again · A star produces its own light."
      : c.done;
    const edit = `<fieldset><legend>${c.prompt}</legend>${c.choices.map((x, i) => `<label><input type="${c.multi ? "checkbox" : "radio"}" name="pick" value="${i}" ${s.selected.has(i) ? "checked" : ""}>${x}</label>`).join("")}</fieldset><label><input id="lose" type="checkbox" ${s.lost ? "checked" : ""}>Simulate a lost reply</label>`;
    const recap = `<div class="stack"><small>Your selection</small><h3>${chosen}</h3><p>${c.effect}</p></div>`;
    const final = pending
      ? "No reply arrived. Check the original request before trying again."
      : done
        ? wrong
          ? "Return to the question and try another answer."
          : c.next
        : "";
    const action = pending
      ? "Check status"
      : done
        ? wrong
          ? "Try again"
          : "Start over"
        : s.phase === "preview"
          ? c.action
          : "Review choice";
    app.innerHTML = `<article class="box stack e${exp} task"><div><small>${c.eyebrow}</small><h2 tabindex="-1" id="taskTitle">${c.title}</h2></div>
 ${c.art ? `<div class="strip" style="background-image:url(${c.art}.svg)"></div>` : ""}
 <div class="grid"><div class="stack context">${[
   [subject, owner, change],
   [change, subject, owner],
   [owner, change, subject],
 ][lang].join("")}</div>
 <div class="stack decision">${s.phase === "edit" ? edit : recap}
 <div role="status"><strong>${pending ? "Receipt unknown" : done ? result : s.phase === "preview" ? "Check before confirming" : ""}</strong><p>${final}</p></div>
 <div class="row"><button id="act" class="primary" ${!s.selected.size ? "disabled" : ""}>${action}</button>${s.phase === "preview" ? '<button id="back">Edit choice</button>' : ""}</div></div></div></article>`;
  }
  function transition(phase) {
    current().phase = phase;
    draw();
    const target = app.querySelector("[role=status]");
    if (phase === "edit") {
      app.querySelector("[name=pick]").focus();
      return;
    }
    target.tabIndex = -1;
    target.focus();
  }
  app.onchange = (e) => {
    const s = current(),
      input = e.target;
    if (input.id === "lose") {
      s.lost = input.checked;
      return;
    }
    if (!cases[idx()].multi) s.selected.clear();
    if (input.checked) s.selected.add(+input.value);
    else s.selected.delete(+input.value);
    query(app, "act").disabled = !s.selected.size;
  };
  function restart() {
    states[idx()] = { selected: new Set(), phase: "edit", lost: false };
    transition("edit");
  }
  app.onclick = (e) => {
    if (e.target.id === "back") return transition("edit");
    if (e.target.id !== "act") return;
    const s = current();
    if (s.phase === "done") return restart();
    transition(
      s.phase === "edit"
        ? "preview"
        : s.phase === "preview" && s.lost
          ? "unknown"
          : "done",
    );
  };
  query(el, "restart").onclick = restart;
  el.querySelector(".tools").onchange = draw;
  draw();
}
