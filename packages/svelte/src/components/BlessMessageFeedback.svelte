<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessMessageFeedbackEvent {
    rating: "good" | "bad";
    reason?: string;
    note?: string;
  }

  export interface BlessMessageFeedbackLabels {
    copyFailed?: string;
    good: string;
    bad: string;
    copy: string;
    copied: string;
    retry: string;
    ask: string;
    note: string;
    send: string;
    cancel: string;
    thanks: string;
  }

  export interface BlessMessageFeedbackProps extends BlessExpressionOptions {
    copy?: string;
    retry?: boolean;
    reasons?: string[];
    rating?: "good" | "bad" | undefined;
    labels?: Partial<BlessMessageFeedbackLabels>;
    class?: string;
    onfeedback?: (event: BlessMessageFeedbackEvent) => void;
    onretry?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useCopy } from "../internal/copy.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessTextarea from "./BlessTextarea.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessMessageFeedback.css";

  let {
    expression,
    expressionMotion,
    copy,
    retry = false,
    reasons,
    rating = $bindable<"good" | "bad" | undefined>(),
    labels,
    class: className = "",
    onfeedback,
    onretry,
    ...rest
  }: BlessMessageFeedbackProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessMessageFeedback");
  const text = $derived<BlessMessageFeedbackLabels>({
    copyFailed: "Copy failed. Try again.",
    good: "Good reply",
    bad: "Bad reply",
    copy: "Copy",
    copied: "Copied",
    retry: "Try again",
    ask: "What was wrong?",
    note: "Tell us more (optional)",
    send: "Send",
    cancel: "Cancel",
    thanks: "Thanks for the feedback",
    ...(pack() as Partial<BlessMessageFeedbackLabels>),
    ...labels,
  });

  let asking = $state(false);
  let reason = $state<string | undefined>();
  let note = $state("");
  let live = $state("");
  const clipboard = useCopy(() => copy);
  const copied = $derived(clipboard.copied);

  const ICON = {
    good: "M5 7v7H2.5V7H5Zm0 0 3-5.5c1 0 1.7.8 1.5 1.8L9 6h4a1.3 1.3 0 0 1 1.3 1.5l-1 5.3A1.5 1.5 0 0 1 11.8 14H5",
    copy: "M5.5 5.5V2.5h8v8h-3M2.5 5.5h8v8h-8z",
    check: "M3 8.5 6.5 12 13 4.5",
    retry: "M13.5 8a5.5 5.5 0 1 1-1.6-3.9M12 1.5v3h-3",
  };

  function done(e: BlessMessageFeedbackEvent) {
    onfeedback?.(e);
    asking = false;
    live = text.thanks;
  }

  function mark(r: "good" | "bad") {
    if (rating === r) {
      rating = undefined;
      asking = false;
      return;
    }
    rating = r;
    asking = r === "bad";
    reason = undefined;
    note = "";
    if (r === "good") done({ rating: "good" });
  }

  function send() {
    done({ rating: "bad", reason, note: note.trim() || undefined });
  }

  async function doCopy() {
    if (copy === undefined) return;
    live = "";
    if (await clipboard.write(copy)) live = text.copied;
  }
</script>

<div
  class={["bless-feedback", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-feedback__bar">
    {#if copy !== undefined}
      <BlessButton
        variant="ghost"
        size="sm"
        aria-label={copied ? text.copied : text.copy}
        title={text.copy}
        onclick={doCopy}
      >
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d={copied ? ICON.check : ICON.copy} />
        </svg>
      </BlessButton>
    {/if}
    <BlessButton
      variant="ghost"
      size="sm"
      class="bless-feedback__mark"
      aria-label={text.good}
      title={text.good}
      aria-pressed={rating === "good"}
      onclick={() => mark("good")}
    >
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <path d={ICON.good} />
      </svg>
    </BlessButton>
    <BlessButton
      variant="ghost"
      size="sm"
      class="bless-feedback__mark"
      aria-label={text.bad}
      title={text.bad}
      aria-pressed={rating === "bad"}
      onclick={() => mark("bad")}
    >
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" class="is-down">
        <path d={ICON.good} />
      </svg>
    </BlessButton>
    {#if retry}
      <BlessButton
        variant="ghost"
        size="sm"
        aria-label={text.retry}
        title={text.retry}
        onclick={() => onretry?.()}
      >
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d={ICON.retry} />
        </svg>
      </BlessButton>
    {/if}
    <span class="bless-sr" role="status">{live}</span>
  </div>
  {#if clipboard.failed}
    <span role="alert">{text.copyFailed}</span>
  {/if}
  {#if asking}
    <form
      class="bless-feedback__form"
      onsubmit={(e) => {
        e.preventDefault();
        send();
      }}
    >
      <p class="bless-feedback__ask">{text.ask}</p>
      {#if reasons?.length}
        <div class="bless-feedback__reasons">
          {#each reasons as r (r)}
            <button
              type="button"
              class="bless-feedback__reason"
              aria-pressed={reason === r}
              onclick={() => (reason = reason === r ? undefined : r)}
            >
              {r}
            </button>
          {/each}
        </div>
      {/if}
      <BlessTextarea bind:value={note} rows={2} aria-label={text.note} placeholder={text.note} />
      <div class="bless-feedback__actions">
        <BlessButton type="submit" size="sm">{text.send}</BlessButton>
        <BlessButton variant="ghost" size="sm" type="button" onclick={() => (asking = false)}>
          {text.cancel}
        </BlessButton>
      </div>
    </form>
  {/if}
</div>
