export const expressions = [
  "Continuity",
  "Composition",
  "Dialogue",
  "Narration",
];
export const languages = ["Manuscript", "Threshold", "Exchange"];
export const names = ["Megumi", "Utaha", "Izumi", "Michiru", "Eriri", "Tomoya"];
export const options = (items) =>
  items.map((n, i) => `<option value="${i}">${n}</option>`).join("");
export const select = (key, label, items) =>
  `<label>${label}<select id="${key}">${options(items)}</select></label>`;
export const query = (el, id) => el.querySelector("#" + id);
export const number = (el, id) => +query(el, id).value;
export const verdict = (text) =>
  `<div class="verdict"><small>Judgment</small><p>${text}</p></div>`;
