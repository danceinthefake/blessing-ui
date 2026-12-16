// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, it } from "vitest";

const compDir = resolve(import.meta.dirname, "components");

/**
 * State initialized directly from a prop in Svelte 5 does not update when the prop changes.
 * Any component that intentionally snapshots an initial prop into `$state(...)` must be listed here.
 */
const ALLOWED_PROP_COPIES: Record<string, string> = {
  "BlessConsentBanner:ready": "The banner waits until storage is read, unless persistence is off.",
  "BlessDateTimePicker:date":
    "The date field keeps its own text while an effect follows the model.",
  "BlessDateTimePicker:time":
    "The time field keeps its own text while an effect follows the model.",
  "BlessInputOTP:chars": "Cells stay editable while an effect copies a new model value in.",
  "BlessMeasureConverter:typed":
    "The typed amount stays local until the user commits a conversion.",
  "BlessPlaceSearch:query":
    "The field keeps the typed text while an effect follows the chosen place.",
  "BlessRangeCalendar:shown":
    "The visible month starts from the selected range and then moves on its own.",
  "BlessReasoning:shown":
    "The panel starts open from the streaming flag and then follows the user.",
  "BlessRequestInspector:tab": "The inspector opens on the response tab.",
  "BlessStreamingText:shown":
    "The visible text catches up to the incoming text at the configured pace.",
  "BlessTimeTracker:task":
    "The task box keeps the typed text while an effect follows the running timer.",
  "BlessTreeTable:local": "Expanded rows start from defaultExpanded and then follow the user.",
};

it("every Svelte $state initialized from a prop has a documented reason", () => {
  const found: string[] = [];
  for (const f of readdirSync(compDir).filter((x) => x.endsWith(".svelte"))) {
    const src = readFileSync(resolve(compDir, f), "utf8");
    const propsMatch = src.match(/let\s*\{([\s\S]*?)\}(?:\s*:\s*[^=]+)?\s*=\s*\$props\(/);
    if (!propsMatch) continue;
    const propNames = [...propsMatch[1]!.matchAll(/(?:^|,)\s*(?:\w+\s*:\s*)?(\w+)/g)]
      .map((m) => m[1]!)
      .filter((n) => n !== "rest");
    if (!propNames.length) continue;
    const propRe = new RegExp(`\\b(${propNames.join("|")})\\b`);
    // an untrack(() => …) wrapper marks the copy as intended; it still needs a reason here
    const states =
      /\blet\s+(\w+)\s*=\s*\$state(?:<[^>]*>)?\(\s*(?:untrack\(\(\)\s*=>\s*)?([^)]+)\)/g;
    for (const m of src.matchAll(states)) {
      if (propRe.test(m[2]!)) found.push(`${f.replace(".svelte", "")}:${m[1]}`);
    }
  }
  expect(found.filter((k) => !ALLOWED_PROP_COPIES[k])).toEqual([]);
  expect(Object.keys(ALLOWED_PROP_COPIES).filter((k) => !found.includes(k))).toEqual([]);
});
