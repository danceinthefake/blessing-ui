# Phase 7 · Svelte component migration

A writer presses **Apply and reply**. The chapter saves before the reply fails. If the card loses the chapter, the writer loses context. If the button repeats the save, it can apply the edit twice. If the alert says only “Failed,” the writer cannot tell which action remains.

The first batch moves these three responsibilities into the same [working example](pilot/README.md). The [Svelte package source](../packages/svelte/src/index.ts) accepts Expression choices on all 446 public components and 48 copyable blocks. This work is unreleased. Version 0.16.0 has no Expression props.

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
| Composition | Frame each answer once and align the caption with its text. | Give each option a separate boundary. |
| Dialogue | Use the accent on the prompt and tint the reply. | Frame the choice as a response. |
| Narration | Constrain the reading width and use the reading face. | Keep the indicator and its explanation in reading order. |

Each control applies its [Expression styles](../packages/core/src/styles/form-expressions.css) to its wrapper. The native element keeps its value, selection, and accessibility attributes. A local choice on BlessForm or BlessField applies only to that component. Use a section provider to change the whole form.

## Batch 3 · Hand off a revision

The writer opens the editor menu, selects Rani, and checks revision 4. A different choice of Expression must never change the recipient. The [handoff example](pilot/Handoff.svelte) keeps draft 5 and the notes private.

**Belonging and voice** gives the writer control of the audience. **Possibility and commitment** makes the last reversible step explicit. The confirmation names the recipient and the revision. A canceled send returns focus to the trigger. After delivery, the writer can inspect the sent copy. The editor choice and send action disappear. Focus moves to the single receipt.

| Components | Lead and reason | How the other principles help |
| --- | --- | --- |
| BlessTabs, BlessBottomTabs, BlessSidebarNav, BlessBreadcrumb, BlessPageNav, BlessNavigationMenu | Manuscript keeps the current destination visible. | Threshold identifies the next destination. Exchange shows which view opened. |
| BlessDropdownMenu, BlessContextMenu, BlessMenubar | Threshold separates the highlighted choice from a committed selection. | Manuscript keeps the choices together. Exchange returns focus when the menu closes. |
| BlessPopover, BlessTooltip | Manuscript explains a nearby action without moving the person away. | Threshold keeps the decision on the original control. Exchange keeps the explanation available from the keyboard. |
| BlessModal, BlessSheet, BlessDrawer | Manuscript keeps the relevant copy in view. | Threshold gives the person a way back. Exchange restores focus on dismissal. |
| BlessAlertDialog, BlessActionSheet | Threshold names the consequence before commitment. | Manuscript identifies the affected work. Exchange reports what happened after the choice. |

Continuity keeps the existing panel shape and follows its edge. Composition separates the header and content with a rule. Dialogue gives the panel a reply corner and emphasizes its heading. Narration uses the reading face and limits the width of long dialog text.

Use the [shared styles](../packages/core/src/styles/navigation-expressions.css) on the visible panel. The browser can place that panel above the page. The Svelte context still comes from the opening section. A local override changes the panel alone. Independent buttons inside it keep their own choices.

The [component tests](../packages/svelte/src/components/expression.test.ts) cover all 16 additions. The [Chromium exercise](pilot/navigation.mjs) covers tabs, dropdown, tooltip, popover, drawer, modal, and confirmation. The [companion fixture](pilot/NavigationFixture.svelte) exercises the other navigation layouts and menu variants in all four Expressions.

## Batch 4 · Find the extra hour

Rina logged 23 hours against a 22-hour schedule. The [Records scenario](pilot/Records.svelte) asks which shift needs checking. Sorting puts the longest shift first. The chart keeps May 17 between May 16 and May 18 so the reader can still see when the extra hour occurred.

| Moment | Lead and reason | How the other principles help |
| --- | --- | --- |
| Compare the shifts | Manuscript keeps the date, plan, and recorded hours together. The chart preserves chronology and supplies a text table with units. | Threshold offers sorting. Exchange reports the direction through the column header. |
| Choose a day | Threshold gives each shift a stable identity. Selecting a row only marks it for review. | Manuscript keeps the hours visible. Exchange updates the difference for the selection. |
| Read the result | Exchange pairs the difference with a dated list. A matching shift needs no follow-up. The extra hour needs confirmation from Rina. | Manuscript retains the selected dates. Threshold leaves approval open. |

**Belonging and voice** gives Rina a chance to explain the discrepancy. **Possibility and commitment** separates a recorded difference from authorization to change pay.

**Judgment.** Keep the Expression at the edges of the comparison. Continuity preserves the familiar grid. Composition frames groups. Dialogue marks the leading edge and emphasizes prompts. Narration uses the reading face and a closing rule. The [shared styles](../packages/core/src/styles/data-expressions.css) give each view its own optional cue. The cues leave the scale, series colors, and row order alone.

The first 260 px preview hid the logged value behind horizontal scrolling. The studio now wraps the headers and reserves space for selection. The [browser exercise](pilot/records.mjs) checks the table fits, the focused day survives a style change, and the chart retains the original dates and units. It covers DataTable, Stat, List, ListItem and BarChart together. Component tests check the Expression props on all 43 additions. The [Phase 13.4 review](records.md) adds focus return, touch selection, contrast and a server render of 42 documentation examples. Other chart geometries and assistive technology still need individual review.

## Batch 5 · Recover a project list

A timeout leaves a team staring at an empty space. Did they lose their work? The [States block](../apps/docs/blocks/states/index.svelte) separates a failed load from an empty account. A retry keeps the same project region on screen. If the reader switches to another example while waiting, the earlier response can no longer replace that choice.

| Moment | Lead and reason | Supporting decisions |
| --- | --- | --- |
| The list fails | Manuscript keeps the subject and the cause together. | Exchange reports the timeout and leaves the project count unknown. Threshold offers one reload. |
| The reader retries | Threshold limits the request to loading projects. | Manuscript retains the region. Exchange announces the wait and the final count. Focus moves once when the retry begins. |
| A newer choice interrupts | Exchange respects the latest request. | Threshold invalidates the outstanding attempt. Manuscript keeps the selected example visible. |

**Belonging and voice** gives the reader the last word when the earlier response arrives late. **Possibility and commitment** asks for evidence before calling the account empty.

**Judgment.** Give each copied block a section boundary. A team can choose Dialogue for the projects inside a Composition card. The card's local choice must leave the projects alone. The two props resolve independently through the existing context.

| Source path | Count | Responsibility |
| --- | ---: | --- |
| Direct | 415 | Resolve the choice at the existing root. Panels frame the subject, controls emphasize focus and reading components change type or emphasis. |
| Forwarded | 30 | Pass both choices to the visible component. Button uses Skew as its root and retains its activation cue. |
| Boundary | 1 | ClientOnly has no element. Provide the choice to its content and fallback. |
| Copyable blocks | 48 | Provide a section choice. Omitted values inherit the surrounding context. |

The [shared styles](../packages/core/src/styles/component-expressions.css) keep layout helpers and individual marks visually neutral. Adding a separate frame or cue to every grid, icon, spinner and sparkline would compete with the decision. Their roots still expose the resolved choice. InputGroup keeps its existing focus line. System reduced motion suppresses Expression cues.

MenuList belongs to DropdownMenu, OrgChartNode to OrgChart, QueryGroup to QueryBuilder and TreeItem to Tree. These four internal helpers use the enclosing presentation. The two private block parts in Course and Dashboard inherit their block context.

The [Phase 13.5 review](recovery.md) follows a project reload through all four Expressions. The [example check](pilot/inventory.mjs) exercises 439 documentation examples on the server and three in Chromium. The [block check](pilot/block-ssr.mjs) uses the built package to check initial rendering with each Expression and motion disabled. Health, Product, Profile and Station wait for client data. The check mounts those four in Chromium. The [interaction exercise](pilot/blocks.mjs) covers the States interruption and focus path. Individual visual review, screen reader testing and task testing across the rest of the library remain open.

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

Run `node design/migration.mjs --all` to list the sources by role. Use `--remaining` to identify missing wiring. Review the design separately for each component. Four internal files have no root export.

| Batch | Scope | Evidence to collect |
| --- | --- | --- |
| 1 · Review a change | Card, Button, Alert | [Phase 13.1 findings](review.md) cover saving, delivery and recovery in both stories. |
| 2 · Correct a value | Field, Input, Textarea, Select, Checkbox, Radio, RadioGroup, Switch, Form | [Phase 13.2 findings](forms.md) cover invalid edits, focus, selection, privacy and rechecking the hours. |
| 3 · Work across boundaries | Dialogs, menus, navigation, and overlays | [Phase 13.3 findings](handoff.md) cover navigation, dismissal, focus return and the delivery receipt. |
| 4 · Compare records | Tables, lists, charts, and other data views | [Phase 13.4 findings](records.md) cover five components in the browser and 43 through documentation renders. Other layouts remain open. |
| 5 · Complete the inventory | Remaining components, internal helpers, and blocks | [Phase 13.5 findings](recovery.md) trace six private helpers, check 442 examples and 48 built blocks, and follow one interrupted reload in the browser. Individual reviews remain open. |

The [Phase 14 review](announcements.md) checks selected Orca announcements across all five batches in the six studio scenarios. Participant testing, audio playback and other browser and screen reader combinations remain open.

The [Phase 15 review](delivery.md) revisits Button, Alert and Card when a delivery check cannot establish whether the original request arrived. The studio owns the simulation. The [Phase 21 review](held-press.md) moves protection for a press begun while busy into the shared Button, including links.

Use the [design review process](../DESIGN-LANGUAGE.md#design-review-process) for each change. Include the normal path and an interruption. A component that uses a migrated child still needs its own review.

## Reproduce the package checks

```sh
pnpm --filter @blessing-ui/core test
pnpm --filter blessing-ui test
pnpm --filter blessing-ui build
pnpm lint:package
node design/pilot/check.mjs
node design/pilot/interaction.mjs
node design/pilot/review.mjs
node design/pilot/delivery.mjs
node design/home/check-held-press.mjs
node design/pilot/forms.mjs
node design/pilot/navigation.mjs
node design/pilot/records.mjs
node design/pilot/records-ssr.mjs
node design/migration.mjs --remaining
node design/pilot/inventory.mjs
node design/pilot/blocks.mjs
node design/pilot/block-ssr.mjs
```

The Chromium exercise covers the chapter and payroll in different viewport sizes. It includes the Eriri hover regression in Night. It does not establish screen reader behavior or participant preference.
