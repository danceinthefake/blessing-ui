<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTerminalLine {
    /** "in" is a command that the person typed, "err" is an error, "out" is the rest */
    kind?: "in" | "out" | "err";
    text: string;
  }

  export interface BlessTerminalLabels {
    output: string;
    command: string;
    error: string;
  }

  export interface BlessTerminalProps extends BlessExpressionOptions {
    lines: BlessTerminalLine[];
    prompt?: string;
    title?: string;
    /** without input, the terminal only shows output, for example a build log */
    readonly?: boolean;
    labels?: Partial<BlessTerminalLabels>;
    class?: string;
    onrun?: (command: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessTerminal.css";

  let {
    expression,
    expressionMotion,
    lines,
    prompt = "$",
    title,
    readonly = false,
    labels,
    class: className = "",
    onrun,
    ...rest
  }: BlessTerminalProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTerminal");
  const text = $derived<BlessTerminalLabels>({
    output: "Terminal output",
    command: "Command",
    error: "Error:",
    ...(pack() as Partial<BlessTerminalLabels>),
    ...labels,
  });

  let draft = $state("");
  let box = $state<HTMLElement>();
  let input = $state<HTMLInputElement>();

  // the commands typed so far, newest last; the arrow keys walk them
  const history = $derived(lines.filter((l) => l.kind === "in").map((l) => l.text));
  let back = -1;

  function walk(d: 1 | -1) {
    if (!history.length) return;
    back = Math.max(-1, Math.min(history.length - 1, back + d));
    draft = back < 0 ? "" : history[history.length - 1 - back]!;
  }

  // a click moves the focus to the input, unless the person selects text to copy
  function focusInput() {
    if (typeof window !== "undefined" && !window.getSelection()?.toString()) {
      input?.focus();
    }
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    const c = draft.trim();
    back = -1;
    draft = "";
    if (c) onrun?.(c);
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      walk(1);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      walk(-1);
    }
  }

  let prevLen: number | undefined;
  $effect(() => {
    const len = lines.length;
    if (prevLen !== undefined && prevLen !== len) {
      tick().then(() => {
        box?.scrollTo?.({ top: box.scrollHeight });
      });
    }
    prevLen = len;
  });
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
  class={["bless-term", className].filter(Boolean).join(" ")}
  onclick={focusInput}
  {...rest}
  {...expressionFrame()}
>
  {#if title}
    <div class="bless-term__bar">{title}</div>
  {/if}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div bind:this={box} class="bless-term__screen" role="log" aria-label={text.output} tabindex="0">
    {#each lines as l, i (i)}
      <div class={`bless-term__line is-${l.kind ?? "out"}`}>
        {#if l.kind === "in"}<span class="bless-term__prompt" aria-hidden="true">
            {`${prompt} `}
          </span>{/if}{#if l.kind === "err"}<span class="bless-sr">
            {`${text.error} `}
          </span>{/if}{l.text}
      </div>
    {/each}
  </div>
  {#if !readonly}
    <form class="bless-term__input" onsubmit={handleSubmit}>
      <span class="bless-term__prompt" aria-hidden="true">{prompt}</span>
      <input
        bind:this={input}
        bind:value={draft}
        aria-label={text.command}
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        onkeydown={handleKeydown}
      />
    </form>
  {/if}
</div>
