<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessAvatarGroupItem } from "./BlessAvatarGroup.svelte";

  export type BlessRsvpAnswer = "yes" | "maybe" | "no";

  export interface BlessRsvpLabels extends Partial<Record<BlessRsvpAnswer, string>> {
    question?: string;
    you?: string;
    goingCount?: (n: number) => string;
  }

  export interface BlessRsvpProps extends BlessExpressionOptions {
    counts?: Partial<Record<BlessRsvpAnswer, number>>;
    going?: BlessAvatarGroupItem[];
    label?: string;
    labels?: BlessRsvpLabels;
    answer?: BlessRsvpAnswer;
    onchange?: (answer: BlessRsvpAnswer | undefined) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatarGroup from "./BlessAvatarGroup.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessRsvp.css";

  const ANSWERS: BlessRsvpAnswer[] = ["yes", "maybe", "no"];

  let {
    expression,
    expressionMotion,
    counts = {},
    going = [],
    label,
    labels,
    answer = $bindable<BlessRsvpAnswer | undefined>(undefined),
    onchange,
    class: className = "",
    ...rest
  }: BlessRsvpProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessRsvp");
  const text = $derived({
    yes: "Going",
    maybe: "Maybe",
    no: "Can't go",
    question: "Are you going?",
    you: "you",
    goingCount: (n: number) => `${n} going`,
    ...(pack() as BlessRsvpLabels),
    ...labels,
  });

  const count = (a: BlessRsvpAnswer) => (counts[a] ?? 0) + (answer === a ? 1 : 0);
  function pick(a: BlessRsvpAnswer) {
    answer = answer === a ? undefined : a;
    onchange?.(answer);
  }
</script>

<div
  class={["bless-rsvp", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={label ?? text.question}
  {...rest}
  {...expressionFrame()}
>
  <p class="bless-rsvp__question" aria-hidden="true">{label ?? text.question}</p>
  <div class="bless-rsvp__answers">
    {#each ANSWERS as a (a)}
      <button
        type="button"
        class={["bless-rsvp__answer", `is-${a}`].join(" ")}
        aria-pressed={answer === a}
        onclick={() => pick(a)}
      >
        <span class="bless-rsvp__label">{text[a]}</span>
        <span class="bless-rsvp__count">{count(a)}</span>
      </button>
    {/each}
  </div>
  {#if going.length || count("yes")}
    <div class="bless-rsvp__going">
      {#if going.length}
        <BlessAvatarGroup
          items={answer === "yes" ? [{ name: text.you! }, ...going] : going}
          max={5}
          size="sm"
        />
      {/if}
      <span class="bless-rsvp__total">{text.goingCount!(count("yes"))}</span>
    </div>
  {/if}
</div>
