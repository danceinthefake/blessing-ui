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
const traits = {
  Geometry: ["Soft", "Sharp", "Asymmetric", "Sculpted"],
  Typography: ["Hybrid", "Editorial", "Modern sans", "Expressive"],
  Depth: ["Layered", "Flat", "Offset", "Luminous"],
  Color: ["Tonal", "Restrained", "Expressive"],
  Iconography: ["Rounded", "Geometric", "Hand-drawn"],
  Signature: ["Accent line", "Lean", "Framing", "Petal", "None"],
  Motion: ["Subtle", "Cinematic", "Sequential", "Immediate"],
};
const icons = {
  eye: "M2 12Q12-4 22 12Q12 28 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  folder: "M3 19V5h7l2 3h9v11H3ZM3 10h18",
  moon: "M21 14A9 9 0 0 1 10 3a8 8 0 0 0 11 11Z",
  save: "M6 3h12v18l-6-4-6 4Z",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  swap: "M3 8h17l-4-4M21 16H4l4 4",
  copy: "M8 8h12v13H8zM4 16H3V3h12v1",
  reset: "M3 4v6h6M4 10a8 8 0 1 1 1 7",
  undo: "M4 9h11a6 6 0 0 1 6 6v3M9 4 4 9l5 5",
  replay: "M9 7l8 5-8 5V7ZM22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
  close: "M5 5l14 14M19 5 5 19",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  Geometry: "M4 4h16v16H4zM4 10Q4 4 10 4",
  Typography: "M3 19 9 4l6 15M6 14h6m9-4v9m0-7a4 4 0 1 0 0 5",
  Depth: "m2 8 10-5 10 5-10 5zM3 12l9 5 9-5M3 16l9 5 9-5",
  Color: "M12 2C9 7 5 10 5 14a7 7 0 0 0 14 0c0-4-4-7-7-12ZM8 14q0 4 4 4",
  Iconography:
    "M3 3h7v7H3zM3 14h7v7H3zM14 14h7v7h-7zM21 6.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",
  Signature: "M12 2q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10Z",
  Motion: "M3 8h6M2 12h5m-4 4h6m1-3 5-10-1 7h7L11 21l2-8z",
};
const keys = Object.keys(traits);
const initial = () => ({
  pair: [keys.map(() => 0), keys.map((_, i) => (i === 0 ? 2 : 0))],
  language: 0,
  expression: 0,
  palette: 0,
});
let config = initial(),
  side = 1,
  page = 0,
  marked = false,
  blind = false,
  dark = false;
const history = [],
  reduce = matchMedia("(prefers-reduced-motion: reduce)"),
  dialog = document.querySelector("dialog");
const storageKey = "blessing.visual.v1";
const passages = [
  [
    "A summer detour",
    "The train doors opened to a chorus of cicadas. Beyond the platform, the sea stretched all the way to the sky.",
  ],
  [
    "One stop early",
    "I checked the sign twice. This was the wrong station. On the other side of the tracks, a narrow road led to the water.",
  ],
  [
    "The longer way",
    "I folded the timetable into my pocket. The next train could wait. For the first time all week, I had nowhere else to be.",
  ],
];
function sampleIcon(k, style) {
  if (!style) return icon(k);
  const path =
    style === 1
      ? { arrow: "M2 12H21L14 5M21 12L14 19", save: "M4 3H20V21L12 14 4 21Z" }
      : {
          arrow:
            "M2 13Q9 10 22 11M14 5Q17 9 22 11Q18 13 14 19M5 14Q10 12 15 13",
          save: "M5 21Q4 12 6 3Q13 2 19 4L18 21Q12 15 11 15L5 21M7 5L16 5",
        };
  return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path[k]}"/></svg>`;
}
const icon = (k) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`;
const options = (arr) =>
  arr.map((item, i) => `<option value="${i}">${item}</option>`).join("");
const letter = (i) => (i ? "B" : "A");
const diffs = () =>
  keys.filter((_, i) => config.pair[0][i] !== config.pair[1][i]);
function expand(open) {
  $("expand").setAttribute("aria-expanded", open);
  $("expand").textContent = open ? "Close settings" : "Adjust";
  document.querySelector("aside").classList.toggle("open", open);
}
function setup() {
  $("expand").onclick = () =>
    expand($("expand").getAttribute("aria-expanded") !== "true");

  document
    .querySelectorAll("[data-icon]")
    .forEach((b) => b.insertAdjacentHTML("afterbegin", icon(b.dataset.icon)));
  for (const [id, list] of [
    ["language", languages],
    ["expression", expressions],
  ]) {
    $(id).innerHTML = options(list);
    $(id).onchange = (e) => change(() => (config[id] = +e.target.value));
  }
  $("colors").innerHTML = colors
    .map(
      ([, color]) =>
        `<button><span style="background:#${color}"></span></button>`,
    )
    .join("");
  each(
    "colors",
    (b, i) => (b.onclick = () => change(() => (config.palette = i))),
  );
  each(
    "side",
    (b, i) =>
      (b.onclick = () => {
        side = i;
        paint();
      }),
  );
  $("fields").innerHTML = keys
    .map(
      (k, i) =>
        `<label>${icon(k)}${k}<select id="field${i}">${options(traits[k])}</select></label>`,
    )
    .join("");
  keys.forEach(
    (_, i) =>
      ($("field" + i).onchange = (e) =>
        change(() => (config.pair[side][i] = +e.target.value))),
  );
  $("match").onclick = () =>
    change(() => (config.pair[side] = [...config.pair[1 - side]]));
  $("swap").onclick = () => change(() => config.pair.reverse());
  $("reset").onclick = () =>
    change(() => {
      config = initial();
      side = 1;
    });
  $("undo").onclick = () => {
    const prior = history.pop();
    config = prior.config;
    dark = prior.dark;
    paint();
  };
  $("blind").onclick = () => {
    blind = !blind;
    paint();
  };
  $("dark").onclick = () => {
    dark = !dark;
    paint();
  };
  $("save").onclick = savePair;
  $("guide").onclick = guide;
  $("library").onclick = library;
  $("close").onclick = () => dialog.close();
  $("replay").onclick = replay;
  reduce.onchange = paint;
  $("pair").onclick = (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    const n = button.closest("article").dataset.side;
    const action = button.dataset.action;
    if (action === "edit") {
      side = +n;
      paint();
      expand(true);
      $("field0").focus();
      return;
    }
    if (action === "mark") marked = !marked;
    else page = (page + 1) % passages.length;
    cards();
    $("pair")
      .children[n].querySelector("[data-action=" + action + "]")
      .focus({ preventScroll: true });
    report(
      action === "mark"
        ? marked
          ? "Chapter bookmarked."
          : "Bookmark removed."
        : passages[page][0],
    );
    replay();
  };
  paint();
}
function each(id, fn) {
  Array.from($(id).children).forEach(fn);
}
function change(fn) {
  history.push({ config: structuredClone(config), dark });
  if (history.length > 60) history.shift();
  fn();
  paint();
  replay();
}
function report(msg) {
  $("status").textContent = msg;
}
function paint() {
  document.body.classList.toggle("blind", blind);
  document.body.classList.toggle("dark", dark);
  $("blind").innerHTML =
    icon("eye") + (blind ? "Show identity" : "Hide identity");
  $("blind").setAttribute("aria-pressed", blind);
  $("dark").setAttribute("aria-pressed", dark);
  $("language").value = config.language;
  $("expression").value = config.expression;
  const [name, color, ink] = colors[config.palette];
  document.body.style.setProperty("--petal", "#" + color);
  document.body.style.setProperty("--ink", "#" + ink);
  $("paletteName").textContent = blind
    ? "Palette " + (config.palette + 1)
    : name;
  each("colors", (b, i) => {
    b.title = blind ? "Palette " + (i + 1) : colors[i][0];
    b.setAttribute("aria-label", b.title);
    b.setAttribute("aria-pressed", i === config.palette);
  });
  each("side", (b, i) => b.setAttribute("aria-pressed", i === side));
  const different = diffs();
  keys.forEach((key, i) => {
    const field = $("field" + i);
    field.value = config.pair[side][i];
    field.parentElement.classList.toggle("changed", different.includes(key));
  });
  $("match").innerHTML =
    icon("copy") + "Copy " + letter(1 - side) + " to " + letter(side);
  $("match").disabled = !different.length;
  $("different").textContent = different.length
    ? different.length + " difference" + (different.length === 1 ? "" : "s")
    : "Matched pair";
  $("chips").textContent = different.length
    ? different
        .map((key) => {
          const i = keys.indexOf(key);
          return (
            key + " · " + config.pair.map((a) => traits[key][a[i]]).join(" vs ")
          );
        })
        .join("   /   ")
    : "Change one setting to compare.";
  $("undo").disabled = !history.length;
  $("replay").disabled = reduce.matches || config.pair.every((a) => a[6] === 3);
  $("motionNote").textContent = reduce.matches
    ? "System reduced motion is active."
    : "";
  $("count").textContent = load().length;
  report("");
  cards();
}
function cards() {
  $("pair").innerHTML = config.pair
    .map((values, i) => {
      const [title, copy] = passages[page];
      const [geometry, font, depth, color, icons, signature, motion] = values;
      const language = config.language,
        exp = config.expression;
      const caption = ["Chapter 04", "Reading choice", "From the author"][
        language
      ];
      const action =
        page === 2
          ? "Read again"
          : ["Continue reading", "Next page", "Read on"][language];
      const progress = `<div class="reading"><span>Page ${page + 1} of 3</span><progress value="${page + 1}" max="3" aria-label="Reading progress"></progress></div>`;
      const details = `<div class="passage"><small>${caption}</small><h2>${title}</h2><p>${copy}</p></div>`;
      const name =
        diffs().length === 1
          ? traits[diffs()[0]][values[keys.indexOf(diffs()[0])]]
          : i
            ? "Variation"
            : "Reference";
      const note = [
        "",
        '<div class="hint">' +
          (page === 2
            ? "Restart at page one."
            : "Your place is saved in this tab.") +
          "</div>",
        '<div class="hint">A note from the writer · 2 min read</div>',
      ][language];
      return `<article aria-label="Design ${letter(i)}" data-side="${i}" data-g="${geometry}" data-f="${font}" data-d="${depth}" data-c="${color}" data-i="${icons}" data-s="${signature}" data-m="${motion}" data-e="${exp}" data-l="${language}">
 <button class="caption" data-action="edit" aria-pressed="${i === side}"><b>${letter(i)}</b> ${name}<span>${i === side ? "Editing" : "Edit"}</span></button>
 <div class="sample"><div class="art"></div><div class="content">
 ${language === 2 ? note : ""}${language === 1 ? progress : ""}${details}${language === 1 ? note : progress}
 <div class="actions"><button data-action="read">${action}${sampleIcon("arrow", icons)}</button><button data-action="mark" aria-label="Bookmark chapter" aria-pressed="${marked}">${sampleIcon("save", icons)}</button></div>
 </div></div></article>`;
    })
    .join("");
}
function replay() {
  if (reduce.matches) return;
  for (const card of document.querySelectorAll("article")) {
    const motion = +card.dataset.m;
    if (motion === 3) continue;
    const frames = [
      { translate: "-8px 0" },
      { clipPath: "inset(5% 5%)" },
      { translate: "0 6px" },
      { transform: "scaleX(.96)", transformOrigin: "left" },
    ];
    card.querySelectorAll(".passage,.reading,.actions").forEach((el, i) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate(
        [
          { ...frames[config.expression], opacity: 0.65 },
          {
            translate: "0 0",
            clipPath: "inset(0)",
            transform: "scaleX(1)",
            opacity: 1,
          },
        ],
        {
          duration: [140, 240, 150][motion],
          delay: motion === 2 ? i * 40 : 0,
          easing: "ease-out",
          fill: "backwards",
        },
      );
    });
  }
}
function openPanel(title, html) {
  $("inside").innerHTML = '<h2 id="dialogTitle">' + title + "</h2>" + html;
  if (!dialog.open) dialog.showModal();
}
function isPair({ name, config, dark }) {
  if (typeof name !== "string" || typeof dark !== "boolean" || !config)
    return false;
  const inRange = (v, max) => Number.isInteger(v) && v >= 0 && v < max;
  return (
    inRange(config.palette, 6) &&
    inRange(config.language, 3) &&
    inRange(config.expression, 4) &&
    Array.isArray(config.pair) &&
    config.pair.length === 2 &&
    config.pair.every(
      (values) =>
        Array.isArray(values) &&
        values.length === keys.length &&
        values.every((v, i) => inRange(v, traits[keys[i]].length)),
    )
  );
}
function load() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || "[]").filter(isPair);
  } catch {
    return [];
  }
}
function store(list) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(list));
    $("count").textContent = list.length;
    return true;
  } catch {
    $("issue").textContent =
      "Browser storage unavailable. Pair was not changed.";
    return false;
  }
}
function savePair() {
  openPanel(
    "Save pair",
    '<form><label>Pair name<input id="label" maxlength="54" required></label><p>Save both designs and the shared settings in this browser.</p><p id="issue" role="alert"></p><button class="solid">Save pair</button></form>',
  );
  $("label").value =
    languages[config.language] + " · " + (diffs().join(" + ") || "Matched");
  $("label").select();
  $("inside").querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const name = $("label").value.trim();
    if (!name) {
      $("issue").textContent = "Enter a name.";
      return;
    }
    if (store([{ name, config, dark }, ...load()])) {
      dialog.close();
      report("Saved “" + name + "” in this browser.");
    }
  };
}
function library() {
  const list = load();
  openPanel(
    "Saved pairs",
    '<p id="issue" role="alert"></p>' +
      (!list.length ? "<p>Save a comparison to return to it here.</p>" : ""),
  );
  for (const [i, item] of list.entries()) {
    const row = document.createElement("div");
    row.className = "entry";
    row.innerHTML = "<button></button><button>Remove</button>";
    row.firstChild.textContent = item.name;
    row.firstChild.onclick = () => {
      change(() => {
        config = structuredClone(item.config);
        dark = item.dark;
      });
      dialog.close();
    };
    row.lastChild.onclick = () => {
      if (store(list.filter((_, j) => i !== j))) library();
    };
    $("inside").append(row);
  }
}
function guide() {
  openPanel(
    "What feels like Blessing UI?",
    `<p>Both cards share the same chapter. Turn on Hide identity, then change one setting on B. Try reading and bookmarking. Swap the cards and check whether your preference holds.</p>
 <h3>Six questions for the pair</h3><ol>
 <li><b>Art and love.</b> Does the treatment give the writer’s words room to breathe?</li>
 <li><b>Archetype and authenticity.</b> Can the same work feel at home in different Expressions?</li>
 <li><b>Possibility and commitment.</b> Can you predict which action changes your place?</li>
 <li><b>Consumer becoming creator.</b> Can you shape and save a version of the reading experience yourself?</li>
 <li><b>Belonging and voice.</b> Can you keep your place privately?</li>
 <li><b>Comparison and self-worth.</b> Can you see your own progress without a ranking?</li></ol>
 <p>Choose the language for what leads, the Expression for how it unfolds, and the palette for the accent. Save both sides together to compare later. This is a local study.</p>`,
  );
}
setup();
