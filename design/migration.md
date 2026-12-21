# Phase 7 · Svelte component migration

A writer presses **Apply and reply**. The chapter saves before the reply fails. If the card loses the chapter, the writer loses context. If the button repeats the save, it can apply the edit twice. If the alert says only “Failed,” the writer cannot tell which action remains.

The first batch moves these three responsibilities into the same [working example](pilot/README.md). The [Svelte package source](../packages/svelte/src/index.ts) supports Expressions in **BlessCard**, **BlessButton**, **BlessAlert**, and the nine form components below. This work is unreleased. Version 0.16.0 has no Expression props.

## Follow the decision

| Component | Lead and reason | How the other principles help |
| --- | --- | --- |
| BlessCard | Manuscript keeps the source and proposal together for comparison. | Threshold places the action after the relevant facts. Exchange keeps the response with the same subject. |
| BlessButton | Threshold names the exact action that remains. | Manuscript supplies the affected work through the block. Exchange uses pending feedback and prevents a second activation during loading. |
| BlessAlert | Exchange identifies the part that failed and who acts next. | Manuscript retains the saved revision. Threshold limits the retry to delivery. The alert needs no extra button. |

The [six threads](../DESIGN-LANGUAGE.md#the-six-threads) explain why the example separates effort from delivery. Art and love asks us to protect the work. Possibility and commitment asks us to distinguish intention from a receipt. Belonging and voice keeps the draft private.

In the payroll example, the same sequence saves corrected hours and requests approval. Only the manager can approve the request. A successful retry never changes pay.

## Batch 2 · Correct the entry

The time sheet says 25 hours. Rani worked nine. The [correction example](pilot/Correction.svelte) keeps the original entry visible while the person fixes it. The preview stays private. The example accepts whole hours from 1 to 24.

| Components | Lead and reason | How the other principles help |
| --- | --- | --- |
| BlessForm and BlessField | Exchange leads on failure. Focus moves to the first invalid control and the label stays with the error. | Manuscript preserves the original hours. Threshold prevents an invalid preview. |
| BlessInput, BlessTextarea, and BlessSelect | Manuscript keeps the value and the reason available during an edit. | Threshold separates typing from preview. Exchange identifies the range of valid hours. |
| BlessRadioGroup and BlessRadio | Threshold keeps one recipient selected. The group owns the name and the selection. | Manuscript names the audience. Exchange repeats the recipient in the preview. |
| BlessCheckbox and BlessSwitch | Threshold separates the required review from the choice to include a note. | Manuscript labels both choices. Exchange reports when the note stays private. |

**Consumer becoming creator** explains why the original value matters. The person who reads the record can correct it in place. **Belonging and voice** explains why a note stays private until its author chooses to include it.

| Expression | Form and fields | Choices |
| --- | --- | --- |
| Continuity | Keep the label above the writing line. | Keep the indicator beside its text. |
| Composition | Frame the form and separate the label from the control. | Give each option a separate boundary. |
| Dialogue | Mark the prompt and give the reply a tinted surface. | Frame the choice as a response. |
| Narration | Constrain the reading width and use the reading face. | Keep the indicator and its explanation in reading order. |

Each control applies its [Expression styles](../packages/core/src/styles/form-expressions.css) to its wrapper. The native element keeps its value, selection, and accessibility attributes. A local choice on BlessForm or BlessField applies only to that component. Use a section provider to change the whole form.

## Set the Expression

Use the development build for this example. Set the application default in a parent component during initialization.

```svelte
<script lang="ts">
  import { provideExpression } from "blessing-ui";
  import type { Snippet } from "svelte";

  let { children }: { children: Snippet } = $props();

  provideExpression({ expression: "narration" });
</script>

{@render children()}
```

In a descendant such as `Review.svelte`, use a getter for a section choice that can change. The application supplies the delivery result and retry handler.

```svelte
<script lang="ts">
  import {
    BlessAlert, BlessButton, BlessCard, provideExpression, type BlessExpression
  } from "blessing-ui";

  let { section, pending, message, canRetry, retry }: {
    section?: BlessExpression;
    pending: boolean;
    message: string;
    canRetry: boolean;
    retry: () => void;
  } = $props();

  provideExpression(() => ({ expression: section }));
</script>

<BlessCard>
  <h2>Chapter 4</h2>
  <BlessAlert id="delivery">{message}</BlessAlert>
  {#if canRetry || pending}
    <BlessButton
      expression="dialogue"
      expressionMotion={false}
      aria-describedby="delivery"
      loading={pending}
      onclick={retry}
    >
      {pending ? "Sending reply…" : "Retry reply"}
    </BlessButton>
  {/if}
</BlessCard>
```

The card and alert follow the section. If the section omits its choice, both inherit Narration. The button keeps Dialogue with its cue off. If the button disappears after delivery, return focus to the receipt or the next relevant action.

- Call `provideExpression` at an application or section boundary. It supplies defaults to descendants.
- Use `expression` on a component for a local override. A card override leaves independent buttons inside the card unchanged.
- Omit `expressionMotion` to inherit. Use `false` to stop the cue. A local `true` can restore an inherited disabled cue.
- System reduced motion suppresses all Expression cues. Existing loading state and essential feedback remain available.
- For a custom block, call `useExpression` at initialization. Read its getter in markup or a derived value. See the [reply block](pilot/Reply.svelte).

Without a provider, the default is Continuity with cues enabled. The [resolver](../packages/svelte/src/runes/useExpression.svelte.ts) stores each provider in Svelte context. It does not write to storage, change the palette, or share state across server requests.

## Compare the four treatments

| Expression | Card | Button | Alert | Optional cue |
| --- | --- | --- | --- | --- |
| Continuity | Keep the media, body, and footer in order. | Keep a rounded target around the action. | Anchor the result to a leading rule. | A point follows the edge. |
| Composition | Separate the content and footer with rules. | Tighten the corners and separate icons from the label. | Frame the result on both sides. | The frame settles around the content. |
| Dialogue | Align the footer response to the end. | Give the reply a distinct trailing corner. | Pair the title with the body in a response frame. | The two edges respond in sequence. |
| Narration | Limit the reading width. | Use the reading face for the short label. | Follow the message with a closing rule. | A line traces the lower edge. |

The studio also arranges the surrounding comparison and animates the change in status. The application owns the request. A component never infers delivery from motion.

## Review progress

Run `node design/migration.mjs --remaining` to list the component sources. The inventory counts direct use of the shared resolver and props. Review the design separately for each component. Four internal files have no root export.

| Batch | Scope | Evidence to collect |
| --- | --- | --- |
| 1 · Review a change | Card, Button, Alert | Run the [studio checks](pilot/README.md#reproduce-the-review). Compare the saved result and the delivery attempts. |
| 2 · Correct a value | Field, Input, Textarea, Select, Checkbox, Radio, RadioGroup, Switch, Form | Change Expression during an invalid edit. Preserve the value, caret, label, error, and focus. |
| 3 · Work across boundaries | Dialogs, menus, navigation, and overlays | Preserve keyboard order, dismissal, and focus return across each boundary. |
| 4 · Compare records | Tables, lists, charts, and other data views | Keep units, labels, selection, and reading order at narrow widths. |
| 5 · Complete the inventory | Remaining components, internal helpers, and blocks | Record direct support or the parent that supplies context. Document any remaining gaps. |

Batches 3 through 5 are proposals. Use the [design review process](../DESIGN-LANGUAGE.md#design-review-process) for each change. Include the normal path and an interruption. A component that uses a migrated child still needs its own review.

## Reproduce the package checks

```sh
pnpm --filter @blessing-ui/core test
pnpm --filter blessing-ui test
pnpm --filter blessing-ui build
pnpm lint:package
node design/pilot/check.mjs
node design/pilot/interaction.mjs
node design/pilot/forms.mjs
```

The Chromium exercise covers the chapter and payroll in different viewport sizes. It includes the Eriri hover regression in Night. It does not establish screen reader behavior or participant preference.
