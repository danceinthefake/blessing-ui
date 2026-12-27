<script lang="ts">
  import type { BlockView } from "./block-view";
  import { choice, updateView } from "./view";
  import {
    blessExpressions,
    useExpression,
    type BlessExpression,
  } from "../../packages/svelte/src/runes/useExpression.svelte";
  import "./structure.css";
  import type { Snippet } from "svelte";
  import Contrast from "./Contrast.svelte";
  let panels = $state<HTMLDivElement>();
  let {
    application = $bindable(),
    view = $bindable(),
    component,
    motion = $bindable(),
    structure = $bindable(),
    language = $bindable(),
    notice,
    children,
  }: {
    application: BlessExpression;
    view: BlockView;
    component: "Button" | "ApprovalFlow" | "Diff";
    motion: boolean;
    structure: boolean;
    language: "en" | "id";
    notice: string;
    children: Snippet;
  } = $props();
  const readSection = useExpression();
  const readComponent = useExpression(() => ({ expression: view[component] }));
  const expression = $derived(readSection().expression);
  const guides = {
    continuity: "Follow the marked line from the current status to the next action.",
    composition: "Compare the two framed panels. Read the evidence first, then the decision.",
    dialogue: "Follow the named request and the response beneath it.",
    narration: "Read down the page from the opening passage to its consequence.",
  };
  let width = $state(choice("width", ["auto", "260px", "460px"], "auto"));
  $effect(() =>
    updateView({
      lang: language !== "en" && language,
      width: width !== "auto" && width,
      cue: !motion && "off",
      structure: structure && "1",
      scenario: view.scenario !== "failed" && view.scenario,
      section: view.section,
      diff: view.Diff,
      button: view.Button,
      approval: view.ApprovalFlow,
    }),
  );
  let available = $state(0);

  // Narration stacks the panels. Keep a visible keyboard target in view through the reflow.
  $effect(() => {
    if (!panels || panels.dataset.expression !== expression) return;
    const target = document.activeElement;
    if (!(target instanceof HTMLElement) || !panels.contains(target)) return;
    const bounds = target.getBoundingClientRect();
    if (bounds.top < 8 || bounds.bottom > window.innerHeight - 8)
      target.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
  });
</script>

<div class="toolbar">
  <label>
    Expression<select bind:value={application} class="expression">
      {#each blessExpressions as option}<option value={option}>{option}</option>{/each}
    </select>
  </label>
  <label>
    Block language<select bind:value={language}>
      <option value="en">English</option>
      <option value="id" lang="id">Bahasa Indonesia</option>
    </select>
  </label>
  <label>
    Panel width<select bind:value={width}>
      <option value="auto">Auto</option>
      <option value="260px">260 px</option>
      <option value="460px">460 px</option>
    </select>
  </label>
  <label>
    <input
      type="checkbox"
      checked={motion && !structure}
      disabled={structure}
      onchange={(e) => (motion = e.currentTarget.checked)}
    /> Expression animation
  </label>
</div>
<div class="preview-info">
  <button
    aria-pressed={structure}
    class="structure-toggle"
    onclick={() => (structure = !structure)}
  >
    <span aria-hidden="true">{structure ? "✓" : "◐"}</span> Structure only
  </button>
  <small>{notice}</small>
  {#if width !== "auto"}<small>
      {#if available < parseInt(width)}Panels fit the available {available} px.{:else}Each panel is {parseInt(
          width,
        )} px wide.{/if}
    </small>{/if}
</div>
<details class="inheritance">
  <summary>
    Expression inheritance
    <span>
      {#if view.section || view[component]}
        {application} → {expression} → {readComponent().expression}
      {:else}
        {application}
      {/if}
    </span>
  </summary>
  <div class="chain">
    <div>Application<strong>{application}</strong></div>
    <label>
      Section<select bind:value={view.section}>
        <option value={undefined}>Inherit · {application}</option>
        {#each blessExpressions as option}<option value={option}>{option}</option>{/each}
      </select>
    </label>
    <label>
      {component}<select bind:value={view[component]}>
        <option value={undefined}>Inherit · {expression}</option>
        {#each blessExpressions as option}<option value={option}>{option}</option>{/each}
      </select>
    </label>
  </div>
  <p>
    Expression above sets the application default. The section controls the panels. A local choice
    affects only {component}.
  </p>
  {#if component === "Diff"}<p>
      Choose <b>Hold reply</b> under Simulate and apply an edit. Change the overrides while the reply
      is pending.
    </p>
  {:else if component === "Button"}
    <p>
      Choose <b>Hold submission</b> under Simulate and submit the hours. Change the overrides before finishing
      delivery. The submission count should stay at one.
    </p>
  {/if}
</details>
<Contrast {panels} {structure} />
{#if structure}
  <p class="guide">
    <strong>{expression}</strong>
    {guides[expression]} Artwork, color and motion are off.
  </p>
{/if}
<div
  data-expression={expression}
  bind:this={panels}
  bind:clientWidth={available}
  class="panels"
  lang={language}
  data-width={width}
  style:--panel-width={width}
>
  {@render children()}
</div>

<style>
  .inheritance {
    margin: 0 0 24px;
    padding: 4px 16px;
    background: var(--panel);
    border-radius: 12px;
    font-size: 0.875rem;
  }
  summary {
    cursor: pointer;
    font-weight: 650;
    min-height: 44px;
    padding: 12px 0;
  }
  summary span {
    display: inline-block;
    margin-inline-start: 12px;
    text-transform: capitalize;
    color: var(--pink);
  }
  .chain {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
    gap: 16px;
    margin: 12px 0 16px;
  }
  .chain label,
  .chain div {
    display: grid;
    gap: 4px;
    font-weight: 600;
  }
  .chain strong,
  .chain select {
    text-transform: capitalize;
    min-width: 0;
    background: var(--canvas);
  }
  .chain strong {
    display: flex;
    align-items: center;
    min-height: 44px;
    padding: 8px 12px;
    border-radius: 12px;
  }
  .inheritance:not([open]) > :not(summary) {
    display: none;
  }
  .inheritance p {
    margin: 8px 0 12px;
  }
  @media (max-width: 540px) {
    summary span {
      display: block;
      margin: 0;
    }
    .chain label:has(select) {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  .structure-toggle {
    display: inline-flex;
    gap: 8px;
    align-items: center;
    min-height: 44px;
    font-size: 0.875rem;
    font-weight: 600;
    border: 1px solid var(--edge-color);
    padding: 8px 16px;
    border-radius: 24px;
  }
  .structure-toggle[aria-pressed="true"] {
    background: var(--ink);
    color: var(--canvas);
  }
  .structure-toggle:focus-visible {
    outline-color: var(--ink);
  }
  .guide {
    margin: 0 0 24px;
    font-size: 0.875rem;
    line-height: 1.6;
  }
  .guide strong {
    text-transform: capitalize;
    margin-right: 8px;
  }
  .toolbar,
  .preview-info,
  label {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }
  .toolbar {
    gap: 16px 32px;
    margin-top: 32px;
    padding: 16px 0;
    border-block: 1px solid var(--line);
    font-weight: 600;
    font-size: 0.875rem;
  }
  label,
  select {
    min-height: 44px;
    min-width: 44px;
  }
  label {
    cursor: pointer;
    gap: 8px;
  }
  select {
    border: 1px solid var(--edge-color);
    padding: 8px 12px;
    border-radius: 12px;
    max-width: 100%;
  }
  .expression {
    text-transform: capitalize;
  }
  input {
    width: 20px;
    height: 20px;
    accent-color: var(--pink);
    margin: 0;
  }
  .preview-info {
    gap: 8px 24px;
    margin: 12px 0 24px;
    justify-content: space-between;
    color: var(--secondary);
  }
  .panels {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    gap: clamp(32px, 5vw, 76px);
    margin-bottom: 24px;
  }
  .panels:not([data-width="auto"]):not([data-expression="narration"]) {
    grid-template-columns: repeat(auto-fit, min(100%, var(--panel-width)));
    justify-content: center;
    gap: 32px;
  }
  .panels > :global(*) {
    min-width: 0;
  }
  .panels :global(.bless-button) {
    max-width: 100%;
    white-space: normal;
    line-height: 1.4;
    padding-block: 8px;
  }
  @media (max-width: 850px) {
    .panels {
      grid-template-columns: minmax(0, 1fr);
    }
    .toolbar {
      margin-top: 20px;
      gap: 12px 20px;
    }
  }
  @media (max-width: 540px) {
    .toolbar {
      display: grid;
      gap: 12px;
    }
    label:has(select) {
      display: grid;
      grid-template-columns: 7rem minmax(0, 1fr);
    }
  }
</style>
