<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessToolCallProps extends BlessExpressionOptions {
    name: string;
    status?: "running" | "done" | "error";
    summary?: string;
    input?: unknown;
    output?: unknown;
    open?: boolean;
    labels?: Partial<{
      running: string;
      done: string;
      error: string;
      input: string;
      output: string;
    }>;
    class?: string;
    inputContent?: Snippet;
    outputContent?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessSpinner from "./BlessSpinner.svelte";
  import "@blessing-ui/core/styles/reveal.css";
  import "@blessing-ui/core/styles/components/BlessToolCall.css";

  let {
    expression,
    expressionMotion,
    name,
    status = "running",
    summary,
    input,
    output,
    open = $bindable(false),
    labels,
    class: className = "",
    inputContent,
    outputContent,
    ...rest
  }: BlessToolCallProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessToolCall");
  const text = $derived({
    running: "Running",
    done: "Done",
    error: "Failed",
    input: "Input",
    output: "Output",
    ...(pack() as Partial<Record<string, string>>),
    ...labels,
  });

  function show(v: unknown) {
    return typeof v === "string" ? v : JSON.stringify(v, null, 2);
  }
</script>

<details
  class={["bless-toolcall", `bless-toolcall--${status}`, className].filter(Boolean).join(" ")}
  {open}
  ontoggle={(e) => {
    open = e.currentTarget.open;
  }}
  {...rest}
  {...expressionFrame()}
>
  <summary class="bless-disclosure bless-toolcall__head">
    <span class="bless-toolcall__icon" aria-hidden="true">
      {#if status === "running"}
        <BlessSpinner size="sm" label="" />
      {:else}
        <svg viewBox="0 0 16 16" width="14" height="14">
          <path
            d={status === "done" ? "M3 8.5 6.5 12 13 4.5" : "M4 4l8 8M12 4l-8 8"}
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      {/if}
    </span>
    <code class="bless-toolcall__name">{name}</code>
    {#if summary}
      <span class="bless-toolcall__summary">{summary}</span>
    {/if}
    <span class="bless-toolcall__status">{text[status]}</span>
  </summary>
  <div class="bless-toolcall__body">
    {#if input !== undefined || inputContent}
      <section>
        <p class="bless-toolcall__label">{text.input}</p>
        {#if inputContent}
          {@render inputContent()}
        {:else}
          <pre class="bless-toolcall__data">{show(input)}</pre>
        {/if}
      </section>
    {/if}
    {#if output !== undefined || outputContent}
      <section>
        <p class="bless-toolcall__label">{text.output}</p>
        {#if outputContent}
          {@render outputContent()}
        {:else}
          <pre class="bless-toolcall__data">{show(output)}</pre>
        {/if}
      </section>
    {/if}
  </div>
</details>
