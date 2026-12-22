<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPollOption {
    value: string;
    label: string;
    votes: number;
  }

  export interface BlessPollLabels {
    vote: string;
    yours: string;
    votes: (n: number) => string;
  }

  export interface BlessPollProps extends BlessExpressionOptions {
    question: string;
    options: BlessPollOption[];
    closed?: boolean;
    voted?: string;
    labels?: Partial<BlessPollLabels>;
    onvote?: (value: string) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessRadio from "./BlessRadio.svelte";
  import BlessRadioGroup from "./BlessRadioGroup.svelte";
  import "@blessing-ui/core/styles/components/BlessPoll.css";

  let {
    expression,
    expressionMotion,
    question,
    options,
    closed = false,
    voted = $bindable<string | undefined>(undefined),
    labels,
    onvote,
    class: className = "",
    ...rest
  }: BlessPollProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPoll");
  const text = $derived<BlessPollLabels>({
    vote: "Vote",
    yours: "your vote",
    votes: (n: number) => `${n} ${n === 1 ? "vote" : "votes"}`,
    ...(pack() as Partial<BlessPollLabels>),
    ...labels,
  });

  const uid = $props.id();
  let pick = $state<string | undefined>(undefined);
  const results = $derived(closed || voted !== undefined);
  const total = $derived(options.reduce((a, o) => a + o.votes, 0));
  const barDur = $derived(reducedMotion() ? "0ms" : "var(--bless-duration-slow)");

  function pct(o: BlessPollOption) {
    return total ? Math.round((o.votes / total) * 100) : 0;
  }
  function submit() {
    if (pick === undefined) return;
    voted = pick;
    onvote?.(pick);
  }
</script>

<div class={["bless-poll", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  {#if !results}
    <form
      onsubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <BlessRadioGroup bind:value={pick} label={question}>
        {#each options as o (o.value)}
          <BlessRadio value={o.value}>{o.label}</BlessRadio>
        {/each}
      </BlessRadioGroup>
      <BlessButton type="submit" size="sm" disabled={pick === undefined}>{text.vote}</BlessButton>
    </form>
  {:else}
    <figure aria-labelledby={`${uid}-q`} class="bless-poll__results">
      <figcaption id={`${uid}-q`} class="bless-poll__question">{question}</figcaption>
      <ul class="bless-stagger bless-poll__list">
        {#each options as o (o.value)}
          <li class="bless-poll__row">
            <span class="bless-poll__label">
              {o.label}{#if o.value === voted}<span class="bless-poll__yours">
                  ({text.yours})
                </span>{/if}
            </span>
            <span class="bless-poll__bar" aria-hidden="true">
              <span
                class={["bless-poll__fill", o.value === voted ? "bless-poll__fill--yours" : ""]
                  .filter(Boolean)
                  .join(" ")}
                style={`inline-size: ${pct(o)}%; transition-duration: ${barDur}`}
              ></span>
            </span>
            <span class="bless-poll__num">{pct(o)}% · {text.votes(o.votes)}</span>
          </li>
        {/each}
      </ul>
    </figure>
  {/if}
</div>
