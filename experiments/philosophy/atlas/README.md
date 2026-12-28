# Field notes · Experiments 06–12

Run `node experiments/philosophy/atlas/serve.mjs` from the repository root. Open [Field notes](http://127.0.0.1:4288/) and choose a numbered study. Run `node experiments/philosophy/atlas/check.mjs` with Playwright Chromium installed to start an isolated server for the checks.

The experiments use local examples and in-memory data. Switching study starts a fresh example. Decisions apply across comparison cards so the underlying facts stay identical.

## 06 · Expression

Compare Structure with Decoration only, then hide cues. In the control condition all four cards reduce to the same layout. With structure, each keeps a different relationship between the same two sentences. The test demonstrates visible variation. A participant would need to identify each Expression without labels to establish recognition.

## 07 · Motion

Try rapid save and undo, then disable one response. The demonstration cancels in-flight animations and updates text synchronously. The check counts five animations across four Expressions because Dialogue moves two elements. The 140 and 240 ms choices are trial timings. No response-time preference is inferred.

## 08 · Color

Switch between raw and tuned accents. Each surface uses the same pair in opposite directions for the sample action and label. The ratio compares sRGB relative luminance. The first 1% step toward black or white reaching 7:1 wins. This simple method does not guarantee perceptually uniform spacing. The samples are exploratory tokens, separate from the library.

## 09 · Type and icons

At a fixed column width, compare the cost of different labels with identical icons. The action row count reflects rendered layout in the current browser. Activate an icon to reveal its simulated action. Accessible names stay present with labels hidden. Measuring fit cannot establish comprehension.

## 10 · Applications

Complete one bounded workflow in each setting. Choose an option, inspect the consequence and edit it. Lose the receipt, switch Expression, and recover without resubmitting. The six examples share a local state model. Real delivery, permissions, payroll, billing and grading are outside the prototype. The application states survive switching within this study. Test approval separately from receipt.

## 11 · Documentation

Try the guided path from Home, then jump to the API during a pending example and return. Search filters page names and curated terms. The HTML example simulates the documented Button states. It does not run Svelte. Source material comes from [Button](../../../apps/docs/components/button.md), [Install](../../../apps/docs/guide/install.md), and [the basic demo](../../../apps/docs/demos/ButtonBasic.svelte).

## 12 · Convergence

Preview, apply, then change the Expression while delivery is interrupted. Only the reply should be retried. The browser check exercises all 100 inheritance configurations during the failure, then all 72 palette, mood and Expression combinations at two widths with inheritance restored. It also checks the uninterrupted path. The receipt is local and cannot establish exactly-once delivery by a real service.

## Offline copy

Run `node experiments/philosophy/atlas/offline.mjs` to generate and test one self-contained HTML file in `atlas/dist/field-notes.html`. The script uses the same shared assets as the server, embeds the local ES modules and verifies navigation through all seven studies with Chromium offline. The generated file is ignored by Git. The [decision report](../REPORT.md) explains the reasoning and limitations.
