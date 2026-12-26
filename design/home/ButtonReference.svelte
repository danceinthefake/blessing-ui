<script lang="ts">
  import ApiReference from "./ApiReference.svelte";
  import type { BlessExpression } from "../../packages/svelte/src/runes/useExpression.svelte";

  let {
    open = $bindable(),
    step,
    action,
    status,
    expression,
    resume,
  }: {
    open: boolean;
    step: number;
    action: string;
    status: string;
    expression: BlessExpression;
    resume: () => void;
  } = $props();
</script>

<ApiReference bind:open title="Button API" returnLabel="Return to “{action}”" {resume}>
  <div class="sequence">
    {#each ["Send", "Retry", "Delivered"] as stage, i}
      <span aria-current={i === step ? "step" : undefined}>{stage}</span>
    {/each}
  </div>
  <h3>
    {["What will I send?", "Will retrying save another copy?", "What happens if I start again?"][
      step
    ]}
  </h3>
  <p>{status}</p>
  <p>
    {[
      "The first click saves your work. This example then simulates a delivery failure.",
      "Only delivery runs again. The saved work stays as it is.",
      "The example returns to the first step. It won’t recall the delivery.",
    ][step]}
  </p>
  <pre><code
      >&lt;BlessButton
  variant="outline"
  color="accent"
  onclick=&#123;advance&#125;
&gt;
  {action}
&lt;/BlessButton&gt;</code
    ></pre>
  <dl>
    <dt><code>onclick</code></dt>
    <dd>
      Calls the example’s <code>advance</code> function. Your app handles saving and delivery.
    </dd>
    <dt><code>color</code></dt>
    <dd><code>accent</code> uses the selected palette. The default is <code>text</code>.</dd>
    <dt><code>type</code></dt>
    <dd>Defaults to <code>button</code>. Use <code>submit</code> to submit a form.</dd>
    <dt><code>expression</code></dt>
    <dd>Inherits <strong>{expression}</strong> here. Available in the development preview.</dd>
  </dl>
</ApiReference>

<style>
  .sequence {
    display: flex;
    gap: 12px;
    align-items: center;
    font-size: 0.875rem;
    font-weight: 600;
  }
  .sequence span {
    padding-bottom: 5px;
    border-bottom: 3px solid transparent;
  }
  .sequence [aria-current] {
    color: var(--pink);
    border-color: currentColor;
  }
  h3 {
    font: normal clamp(1.65rem, 4vw, 2.2rem)/1.1 var(--serif);
    margin: 18px 0 12px;
  }
  p + p {
    margin-top: 6px;
  }
  pre {
    background: #202133;
    color: white;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    padding: 16px 20px;
    border-radius: 14px;
    font-size: 0.9rem;
    margin: 20px 0;
  }
  dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 12px 20px;
    margin: 0;
    font-size: 0.9rem;
  }
  dt {
    font-weight: 700;
    color: var(--pink);
  }
  dd {
    margin: 0;
  }
  strong {
    text-transform: capitalize;
  }
  @media (max-width: 540px) {
    dl {
      display: block;
    }
    dd + dt {
      margin-top: 12px;
    }
  }
</style>
