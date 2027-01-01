<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessCoachmarkLabels {
    dot: (text: string) => string;
    ok: string;
  }

  export interface BlessCoachmarkProps extends BlessExpressionOptions {
    /** what is new, said in the bubble and to screen readers */
    text: string;
    /** remembers a dismissal under this key (localStorage), so it shows once; omit to show until `dismissed` is set */
    id?: string;
    /** which corner of the wrapped element the dot sits on */
    placement?: "top-end" | "top-start" | "bottom-end" | "bottom-start";
    /** using the wrapped element (a click inside it) counts as seen */
    dismissOnUse?: boolean;
    dismissed?: boolean;
    labels?: Partial<BlessCoachmarkLabels>;
    class?: string;
    ondismiss?: () => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { readStore, writeStore } from "@blessing-ui/core/utils/storage";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessCoachmark.css";

  let {
    expression,
    expressionMotion,
    text,
    id,
    placement = "top-end",
    dismissOnUse = true,
    dismissed = $bindable(false),
    labels,
    class: className = "",
    ondismiss,
    children,
    ...rest
  }: BlessCoachmarkProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCoachmark");
  const copy = $derived<BlessCoachmarkLabels>({
    dot: (t: string) => `New: ${t}`,
    ok: "Got it",
    ...(pack() as Partial<BlessCoachmarkLabels>),
    ...labels,
  });

  const key = $derived(id ? `bless-coachmark:${id}` : null);
  let open = $state(false);
  let ready = $state(false); // storage is read after mount, so the server and first client render agree
  const uid = $props.id();
  const bubble = `${uid}-bubble`;

  $effect(() => {
    // blocked storage reads as empty: the mark then shows each visit
    if (key && readStore(key)) dismissed = true;
    ready = true;
  });

  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    open = false;
    if (key) writeStore(key, "1");
    ondismiss?.();
  }

  // a click on the wrapped element counts; a click on the dot or its bubble is the mark itself
  function used(e: MouseEvent) {
    if (
      dismissOnUse &&
      !(e.target as Element | null)?.closest?.(".bless-coachmark__dot, .bless-coachmark__bubble")
    ) {
      dismiss();
    }
  }

  function onKeydown(e: KeyboardEvent) {
    if (e.key === "Escape") open = false;
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<span
  class={["bless-coachmark", className].filter(Boolean).join(" ")}
  onclickcapture={used}
  onkeydown={onKeydown}
  {...rest}
>
  {@render children?.()}
  {#if ready && !dismissed}
    <button
      type="button"
      class="bless-coachmark__dot bless-coachmark__dot--{placement}"
      aria-label={copy.dot(text)}
      aria-expanded={open}
      aria-controls={bubble}
      onclick={(e) => {
        e.stopPropagation();
        open = !open;
      }}
    ></button>
    {#if open}
      <span
        id={bubble}
        {...expressionFrame()}
        class="bless-coachmark__bubble bless-coachmark__bubble--{placement}"
        role="status"
      >
        {text}
        <BlessButton size="sm" onclick={dismiss}>{copy.ok}</BlessButton>
      </span>
    {/if}
  {/if}
</span>
