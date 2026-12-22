<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessIssueLevel = "info" | "watch" | "stop";

  export interface BlessHandoverIssue {
    id: string;
    text: string;
    level: BlessIssueLevel;
    closed?: boolean;
    owner?: string;
  }

  export interface BlessShiftHandoverProps extends BlessExpressionOptions {
    title: string;
    by: string;
    notes?: string;
    facts?: { label: string; value: string }[];
    readBy?: string;
    labels?: Partial<
      Record<BlessIssueLevel, string> & {
        issues: string;
        open: (count: number) => string;
        close: (text: string) => string;
        acknowledge: string;
        readBy: (name: string) => string;
        owner: (name: string) => string;
      }
    >;
    issues?: BlessHandoverIssue[];
    class?: string;
    onacknowledge?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessShiftHandover.css";

  const LEVEL_ORDER: BlessIssueLevel[] = ["stop", "watch", "info"];
  const MARK: Record<BlessIssueLevel, string> = { stop: "✕", watch: "!", info: "i" };

  let {
    expression,
    expressionMotion,
    title,
    by,
    notes,
    facts,
    readBy,
    labels,
    issues = $bindable<BlessHandoverIssue[]>([]),
    class: className = "",
    onacknowledge,
    ...rest
  }: BlessShiftHandoverProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessShiftHandover");
  const text = $derived({
    info: "Info",
    watch: "Watch",
    stop: "Stop",
    issues: "Open issues",
    open: (n: number) => (n === 1 ? "1 issue open" : `${n} issues open`),
    close: (t: string) => `Closed: ${t}`,
    acknowledge: "Read and take over",
    readBy: (n: string) => `Taken over by ${n}`,
    owner: (n: string) => `owner ${n}`,
    ...(pack() as object),
    ...labels,
  });

  const sorted = $derived(
    [...issues].sort(
      (a, b) =>
        Number(!!a.closed) - Number(!!b.closed) ||
        LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level),
    ),
  );
  const openCount = $derived(issues.filter((i) => !i.closed).length);

  function flip(id: string, closed: boolean) {
    issues = issues.map((i) => (i.id === id ? { ...i, closed } : i));
  }
</script>

<article
  class={["bless-handover", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <header class="bless-handover__head">
    <h3 class="bless-handover__title">{title}</h3>
    <span class="bless-handover__by">{by}</span>
  </header>
  {#if facts?.length}
    <dl class="bless-handover__facts">
      {#each facts as f (f.label)}
        <div>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      {/each}
    </dl>
  {/if}
  {#if notes}
    <div class="bless-handover__notes">{notes}</div>
  {/if}
  {#if issues.length}
    <section class="bless-handover__issues" aria-label={text.issues}>
      <p class="bless-handover__count" role="status">{text.open(openCount)}</p>
      <ul class="bless-stagger bless-handover__list" role="list">
        {#each sorted as i (i.id)}
          <li class={[`is-${i.level}`, i.closed ? "is-closed" : ""].filter(Boolean).join(" ")}>
            <label class="bless-handover__issue">
              <input
                type="checkbox"
                checked={!!i.closed}
                aria-label={text.close(i.text)}
                onchange={(e) => flip(i.id, (e.currentTarget as HTMLInputElement).checked)}
              />
              <span class="bless-handover__level">
                <span aria-hidden="true">{MARK[i.level]}</span>
                {text[i.level]}
              </span>
              <span class="bless-handover__text">
                {i.text}{#if i.owner}{" · "}{text.owner(i.owner)}{/if}
              </span>
            </label>
          </li>
        {/each}
      </ul>
    </section>
  {/if}
  <footer class="bless-handover__foot">
    {#if readBy}
      <p class="bless-handover__read">✓ {text.readBy(readBy)}</p>
    {:else}
      <BlessButton onclick={() => onacknowledge?.()}>{text.acknowledge}</BlessButton>
    {/if}
  </footer>
</article>
