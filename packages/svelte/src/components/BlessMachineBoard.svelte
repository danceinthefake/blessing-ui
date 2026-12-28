<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessMachineState = "running" | "idle" | "setup" | "down" | "offline";

  export interface BlessMachine {
    id: string;
    name: string;
    state: BlessMachineState;
    /** minutes in this state */
    minutes?: number;
    /** what it makes now */
    job?: string;
    /** a short reading, for example "92 pcs/h" */
    reading?: string;
  }

  export type BlessMachineBoardLabels = Record<BlessMachineState, string> & {
    title: string;
    since: (time: string) => string;
    time: (h: number, m: number) => string;
    summary: (parts: string) => string;
  };

  export interface BlessMachineBoardProps extends BlessExpressionOptions {
    machines: BlessMachine[];
    /** put the machines that need help first */
    sort?: boolean;
    labels?: Partial<BlessMachineBoardLabels>;
    class?: string;
    onselect?: (id: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessMachineBoard.css";

  const ORDER: BlessMachineState[] = ["down", "offline", "setup", "idle", "running"];
  const MARK: Record<BlessMachineState, string> = {
    running: "▶",
    idle: "❚❚",
    setup: "◐",
    down: "✕",
    offline: "–",
  };

  let {
    expression,
    expressionMotion,
    machines,
    sort = true,
    labels,
    class: className = "",
    onselect,
    ...rest
  }: BlessMachineBoardProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessMachineBoard");
  const text = $derived<BlessMachineBoardLabels>({
    title: "Machines",
    running: "Running",
    idle: "Idle",
    setup: "Setup",
    down: "Down",
    offline: "Offline",
    since: (t: string) => `for ${t}`,
    time: (h: number, m: number) => (h ? `${h} h ${m} min` : `${m} min`),
    summary: (p: string) => p,
    ...(pack() as Partial<BlessMachineBoardLabels>),
    ...labels,
  });

  const list = $derived(
    sort ? [...machines].sort((a, b) => ORDER.indexOf(a.state) - ORDER.indexOf(b.state)) : machines,
  );

  const summary = $derived(
    text.summary(
      ORDER.slice()
        .reverse()
        .map((s) => [s, machines.filter((m) => m.state === s).length] as const)
        .filter(([, n]) => n > 0)
        .map(([s, n]) => `${n} ${text[s].toLowerCase()}`)
        .join(", "),
    ),
  );

  function span(m: number) {
    return text.time(Math.floor(m / 60), m % 60);
  }
</script>

<section
  class={["bless-machines", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <p class="bless-machines__summary" role="status">{summary}</p>
  <ul class="bless-stagger bless-machines__grid" role="list">
    {#each list as m (m.id)}
      <li>
        <button
          type="button"
          class={`bless-machines__tile is-${m.state}`}
          onclick={() => onselect?.(m.id)}
        >
          <span class="bless-machines__name">{m.name}</span>
          <span class="bless-machines__state">
            <span aria-hidden="true">{MARK[m.state]}</span>
            {` ${text[m.state]}`}{#if m.minutes !== undefined}{` ${text.since(span(m.minutes))}`}{/if}
          </span>
          {#if m.job}
            <span class="bless-machines__job">{m.job}</span>
          {/if}
          {#if m.reading}
            <span class="bless-machines__reading">{m.reading}</span>
          {/if}
        </button>
      </li>
    {/each}
  </ul>
</section>
