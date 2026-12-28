# Design tokens and Expression architecture

**Phase 12 · Shared foundations for the development build.** The [pilot](pilot/README.md) established the interaction. The [migration](migration.md) put the resolver in the Svelte package. The pilot and the library now use the same tokens.

A writer selects Narration for a chapter. The review section uses Composition to compare versions. The reply control uses Dialogue. While a reply is pending, the writer turns off its animation.

Only the movement stops. The control still uses Dialogue. The comparison stays in place. The application still owns the same delivery request.

## What the choice has to protect

The writer can decline Maya’s suggestion. Bayu can return Rina’s correction. Both alternatives need to be easy to find beside a stronger primary action. In both stories, changing the presentation during a reply must leave the work intact.

| Moment and thread | Lead and reason | Supporting roles |
| --- | --- | --- |
| Can I see what changed? · Comparison and self-worth | Manuscript keeps the sentence or hours readable in context. | Threshold keeps the alternatives nearby. Exchange identifies whose suggestion this is. |
| Can I say no? · Belonging and voice | Threshold gives the secondary action a clear boundary and enough room to choose it. | Manuscript identifies the item. Exchange names who will see the decision. |
| Did my answer arrive? · Possibility and commitment | Exchange keeps the status readable even if the cue stops halfway through. | Manuscript preserves the version. Threshold limits a retry to the missing reply. |

Use the [four treatments](expressions.md) for these same facts. The block supplies the people, comparison and status. The button carries the specific action and the cue must leave its label and target in place.

## Separate the decisions

The [shared design language](README.md) determines what the person needs to know. The [Expression](expressions.md) arranges those facts. A design token gives a reusable value a name.

| Decision | Owner | Scope |
| --- | --- | --- |
| Manuscript, Threshold, Exchange | Contributor during design review | Record the lead and its reason in the review. Expose no runtime switch. |
| Draft, permission, request, receipt | Application | Preserve these through every appearance change. |
| Mood and palette | Existing [useTheme](../packages/svelte/src/runes/useTheme.svelte.ts) | Keep the document attributes and saved preferences. Megumi remains the default. |
| Expression | Svelte context and component input | Use the nearest explicit choice. Start with Continuity. |
| Expression animation | Independent input along the same path | Default to enabled. Respect system reduced motion at all times. |

Keep Expression local to the component tree. Two previews on one documentation page can show different Expressions with the same palette. A document variable cannot distinguish them.

## Resolve a single path

The [resolver](../packages/svelte/src/runes/useExpression.svelte.ts) combines a parent value with one local choice. An omitted value inherits. Explicit `false` disables Expression motion. An explicit `true` can override an inherited `false`. System reduced motion still wins.

1. Call `provideExpression` during initialization at the application or section boundary.
2. Call `useExpression` during component initialization. Pass a function that reads the current inputs.
3. Read the result inside a Svelte derived value. The context reader reads each parent again when its inputs change.
4. Apply `expressionAttributes` to the existing component root. Consume both inputs before forwarding other attributes.
5. Keep child content in the same DOM nodes. Use layout and decorative elements for the four treatments.

Only a provider changes descendant defaults. A component override affects its own treatment. If a block must change independent child components, give the block a section boundary.

These snippets use the **development build**. A section can set defaults around its children.

```svelte
<script lang="ts">
  import type { Snippet } from "svelte";
  import { provideExpression } from "blessing-ui";

  let { children }: { children: Snippet } = $props();
  provideExpression(() => ({ expression: "composition", expressionMotion: false }));
</script>

{@render children()}
```

A library button can opt into Dialogue and inherit the section’s disabled motion.

```svelte
<BlessButton expression="dialogue" onclick={retry}>Retry reply</BlessButton>
```

For a custom control, expose the same choices and put the resolved attributes on its own root. This example shows the wiring. The control still needs its own treatment.

```svelte
<script lang="ts">
  import { expressionAttributes, useExpression } from "blessing-ui";
  import type { BlessExpressionOptions } from "blessing-ui";

  let { expression, expressionMotion, retry }:
    BlessExpressionOptions & { retry: () => void } = $props();
  const read = useExpression(() => ({ expression, expressionMotion }));
  const attributes = $derived(expressionAttributes(read()));
</script>

<button {...attributes} type="button" onclick={retry}>Retry reply</button>
```

Remove the Expression override to return to Composition. A component must never restart a request when the attributes change.

### Server rendering and overlays

Use the same initial inputs on the server and client. Store the reader in Svelte context for each tree. Share only immutable defaults across requests. Let CSS respond to the system preference without a client script.

For an overlay outside the section DOM, carry the resolved attributes to its visible root. Preserve the originating calm preference if the overlay leaves a calm container. Test focus return when the overlay closes.

## Give each token one job

Load `blessing-ui/tokens.css` once when using component imports. The complete `blessing-ui/style.css` bundle already includes it. The studio reads the [same source](../packages/core/tokens.css) directly. Keep the palette and mood on the document. Resolve the Expression on each participating root.

| Role | Token and use |
| --- | --- |
| Reading | Pair `--bless-color-text` with `--bless-color-surface`. Use `--bless-font-sans` for controls and `--bless-font-serif` for prose. Narration uses `--bless-reading-measure` (68ch) in cards and reading panels. |
| Grouping | Start with `--bless-space-2` within a group and `--bless-space-4` between groups. Preserve the existing 14 px core radius while the [16 px option](home/surfaces.md) remains a trial. |
| Choice | Pair `--bless-color-accent` with `--bless-color-on-accent` for the filled action. Use `--bless-color-field-edge` around an outlined button. Strengthen the edge to the label color on hover. Keep the separate focus ring. |
| Target | `--bless-target-min` starts at 32 px and becomes 44 px when any pointer is coarse. Button and the Alert close control use it. Keep larger controls at their intended size. |
| Response | `--bless-expression-feedback` starts at 140 ms for controls. `--bless-expression-emphasis` starts at 240 ms for panels. Calm uses the shorter timing for both. |

### Resolve the cue where it plays

A section can silence its cues while a child explicitly enables its own. Reading the section’s zero duration in that child would lose the override. Keep the timing inputs separate from the effective durations. On each resolved root, CSS sets `--bless-cue-feedback` and `--bless-cue-emphasis` to zero unless motion is enabled and the system allows it. A calm container also respects reduced motion for entrance, voice and drawing effects.

The shared stylesheet chooses `--bless-cue-name`. The component decides **when and where** the cue appears. For example, the [control](../packages/core/src/styles/component-expressions.css) can respond to focus within its frame. Button uses keyboard focus, activation or a pending action. A new component using a standard frame needs no entry in a central list of class names.

Each component styles its own resolved root. Avoid selectors that match every descendant of an Expression. They can leak an outer treatment into an inner override.

| Root value | Structure to preserve | Optional cue |
| --- | --- | --- |
| `continuity` | Stable subject and status position | Follow the change with one point. |
| `composition` | Separate related regions in reading order | Close the edges around the result. |
| `dialogue` | Prompt followed by the response | Split one duration across both beats. |
| `narration` | Sentence followed by a short action | Trace the changed phrase in reading order. |

For CSS cues, gate the trigger on `data-expression-motion="on"` inside the no-preference media query. For scripted movement, read the effective duration from the resolved root and skip zero. [Reply](pilot/Reply.svelte) cancels an active cue on a new state, Expression or motion preference. Publish the result independently of animation events.

## What changed for the reader

The [original study](home/contrast.md) found that **Return to Rina** could fade into its panel. Fixing the preview alone left the same button hard to find elsewhere. The development Button now owns the outline. Chapter, Timesheet and the studio use it without a local border override.

| Smallest sampled ratio | Earlier behavior | Shared treatment | Required |
| --- | ---: | ---: | ---: |
| Neutral outline at rest across three standalone surfaces | 1.25:1 | 3.04:1 | 3:1 |
| Timesheet outline at rest | 1.33:1 | 3.59:1 | 3:1 |
| Eriri accent label on hover in Golden Hour | 3.85:1 | 5.28:1 | 4.5:1 |

The standalone outline has little margin on Golden Hour’s recessed surface. Keyboard focus reached 3.15:1 and the pressed label reached 4.51:1 at their lowest. Remeasure after any change to a fill, foreground or surrounding surface.

## Reproduce the checks

From the repository root, build first so the standalone check reads the current packaged CSS.

```sh
pnpm --filter blessing-ui build
node design/pilot/check.mjs
node design/pilot/interaction.mjs
node design/home/check-button.mjs
node design/home/check-contrast.mjs
node design/home/check-inheritance.mjs
node design/home/check-motion.mjs
```

- The resolver covers 3,375 combinations of application, section and component choices. Chromium checks 72 Expression, palette and mood combinations and eight combinations of child motion, calm and system preference under a quiet parent.
- The [standalone check](home/check-button.mjs) takes the Chapter button’s markup into a clean document with only the built stylesheet. It checks three outline colors on three surfaces at rest, focus, hover and press across all 72 combinations. That gives 5,832 text, edge and focus samples. It measures all three icon button sizes with pointer and touch emulation.
- The [embedded check](home/check-contrast.mjs) measures 432 opening layouts in Chapter, Timesheet and correction submission. [Inheritance](home/inheritance.md) and [motion](home/motion.md) cover interrupted work.

This evidence covers Chromium, the sampled solid surfaces and these interactions. Continue with [component reviews](migration.md#review-progress) and the [Expression acceptance tests](expressions.md#acceptance-tests). The inventory establishes wiring. It cannot establish that someone understood the choice.
