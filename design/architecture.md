# Design tokens and Expression architecture

**Phase 5.** This [working prototype](pilot/) stays outside the published packages. It defines the starting point for the Svelte pilot. The names below are provisional.

A writer selects Narration for a chapter. The review section uses Composition to compare versions. The reply control uses Dialogue. While a reply is pending, the writer turns off its animation.

Only the movement stops. The control still uses Dialogue. The comparison stays in place. The application still owns the same delivery request.

## Separate the decisions

The [shared design language](README.md) determines what the person needs to know. The [Expression](expressions.md) arranges those facts. A design token gives a reusable value a name.

| Decision | Owner | Scope |
| --- | --- | --- |
| Manuscript, Threshold, Exchange | Contributor during design review | Record the lead and its reason in the review. Expose no runtime switch. |
| Draft, permission, request, receipt | Application | Preserve these through every appearance change. |
| Mood and palette | Existing [useTheme](../packages/svelte/src/runes/useTheme.svelte.ts) | Keep the document attributes and saved preferences. Megumi remains the default. |
| Expression | Svelte context and component input | Use the nearest explicit choice. Start with Continuity. |
| Expression animation | Independent input along the same path | Default to enabled for the pilot. Respect system reduced motion at all times. |

Keep Expression local to the component tree. Two previews on one documentation page can show different Expressions with the same palette. A document variable cannot distinguish them.

## Resolve a single path

The [resolver](pilot/expression.ts) combines a parent value with one local choice. An omitted value inherits. Explicit `false` disables Expression motion. An explicit `true` can override an inherited `false`. System reduced motion still wins.

1. Call `provideExpression` during initialization at the application or section boundary.
2. Call `useExpression` during component initialization. Pass a function that reads the current inputs.
3. Read the result inside a Svelte derived value. The [context helper](pilot/context.ts) reads each parent again when its inputs change.
4. Apply `expressionAttributes` to the existing component root. Consume both inputs before forwarding other attributes.
5. Keep child content in the same DOM nodes. Use layout and decorative elements for the four treatments.

Only a provider changes descendant defaults. A component override affects its own treatment. If a block must change independent child components, give the block a section boundary.

For example, a section can use this pattern around its children.

```svelte
<script lang="ts">
  import type { Snippet } from "svelte";
  import { provideExpression } from "./context.ts";

  let { children }: { children: Snippet } = $props();
  provideExpression(() => ({ expression: "composition", expressionMotion: false }));
</script>

{@render children()}
```

Pass `expression="dialogue"` to the reply control to select Dialogue. Omit `expressionMotion` to inherit the disabled motion.

```svelte
<script lang="ts">
  import { expressionAttributes, useExpression } from "./context.ts";
  import type { ExpressionOptions } from "./expression.ts";

  let { expression, expressionMotion, retry }:
    ExpressionOptions & { retry: () => void } = $props();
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

Load [core tokens](../packages/core/tokens.css) first. Load the [pilot aliases](pilot/tokens.css) second. Keep new names private until the pilot demonstrates a repeated need. Existing components keep their current CSS.

| Pilot tokens | Source and use |
| --- | --- |
| `--pilot-content`, `--pilot-surface`, `--pilot-error` | Use the current text, surface, and danger text colors for the message. |
| `--pilot-action`, `--pilot-action-label` | Pair the accent fill with its foreground. |
| `--pilot-focus` | Use accent text for a separate focus outline against the surface. Leave a gap around filled controls. |
| `--pilot-label-font`, `--pilot-reading-font` | Reuse sans serif for controls and serif for reading. Keep figures aligned in the payroll example. |
| `--pilot-within`, `--pilot-between` | Reuse spacing steps 2 and 4. Group the message with its action before the next decision. |
| `--pilot-target` | Start at 32 px. Use 44 px when any pointer is coarse. |
| `--pilot-feedback`, `--pilot-emphasis` | Start at 140 and 240 ms. Calm limits both to 140 ms. Disabled or reduced motion sets both to zero. |

Each component styles its own resolved root. Avoid selectors that match every descendant of an Expression. They can leak an outer treatment into an inner override.

| Root value | Structure to preserve | Optional cue |
| --- | --- | --- |
| `continuity` | Stable subject and status position | Follow the change with one point. |
| `composition` | Separate related regions in reading order | Close the edges around the result. |
| `dialogue` | Prompt followed by the response | Split one duration across both beats. |
| `narration` | Sentence followed by a short action | Trace the changed phrase in reading order. |

If a duration is zero, omit the animation. Cancel movement when the state or preference changes. Keep announcements independent of animation events. The pilot leaves existing base transitions and the global motion system intact.

## Reproduce the checks

From the repository root, run the following commands.

```sh
node design/pilot/check.mjs
pnpm exec tsc --ignoreConfig --strict --noEmit --allowImportingTsExtensions --module preserve --target es2022 --skipLibCheck design/pilot/*.ts
```

- The resolver covers 3,375 combinations. Each of three levels has five Expression choices and three motion choices, including inheritance.
- Chromium reads four contrast pairs across 72 combinations of Expression, palette, and mood. The pairs cover content, error, and focus against the surface, plus the action label against its fill.
- Eight cases combine local motion, calm, and system reduced motion. They measure CSS durations.

These tests cover the resolver and computed tokens. The next phase must exercise live Svelte context, hydration, focus, overlays, and animation interruption. It must also measure rendered states on real backgrounds. Use the [acceptance tests](expressions.md#acceptance-tests) for both review and payroll.
