<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessDeployState = "queued" | "building" | "ready" | "failed" | "canceled";

  export interface BlessDeploy {
    id: string;
    state: BlessDeployState;
    /** for example "production" or "preview" */
    env: string;
    commit: string;
    message?: string;
    branch?: string;
    author?: string;
    /** when it started, as text */
    time: string;
    duration?: string;
    url?: string;
    /** the deploy that serves the environment now */
    live?: boolean;
  }

  export type BlessDeployListLabels = Record<BlessDeployState, string> & {
    live: string;
    open: string;
    rollback: string;
    redeploy: string;
    list: string;
  };

  export interface BlessDeployListProps extends BlessExpressionOptions {
    deploys: BlessDeploy[];
    labels?: Partial<BlessDeployListLabels>;
    onrollback?: (id: string) => void;
    onredeploy?: (id: string) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessDeployList.css";

  // Pair each state with a distinct symbol so status does not rely on color alone.
  const MARK: Record<BlessDeployState, string> = {
    queued: "○",
    building: "◐",
    ready: "●",
    failed: "✕",
    canceled: "–",
  };

  let {
    expression,
    expressionMotion,
    deploys,
    labels,
    onrollback,
    onredeploy,
    class: className = "",
    ...rest
  }: BlessDeployListProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessDeployList");
  const text = $derived<BlessDeployListLabels>({
    queued: "Queued",
    building: "Building",
    ready: "Ready",
    failed: "Failed",
    canceled: "Canceled",
    live: "Live",
    open: "Open",
    rollback: "Roll back to this",
    redeploy: "Deploy again",
    list: "Deploys",
    ...(pack() as Partial<BlessDeployListLabels>),
    ...labels,
  });
</script>

<ul
  class={["bless-stagger", "bless-deploys", className].filter(Boolean).join(" ")}
  role="list"
  aria-label={text.list}
  {...rest}
  {...expressionFrame()}
>
  {#each deploys as d (d.id)}
    <li>
      <div
        class={["bless-deploys__row", `is-${d.state}`, d.live ? "is-live" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <span class="bless-deploys__state">
          <span aria-hidden="true">{MARK[d.state]}</span>
          {text[d.state]}
        </span>
        <span class="bless-deploys__main">
          <span class="bless-deploys__env">
            {d.env}
            {#if d.live}
              <span class="bless-deploys__live">{text.live}</span>
            {/if}
          </span>
          <span class="bless-deploys__commit">
            <code>{d.commit.slice(0, 7)}</code>
            {#if d.message}
              <span class="bless-deploys__msg">{d.message}</span>
            {/if}
          </span>
          <span class="bless-deploys__meta">
            {#if d.branch}
              <span>{d.branch}</span>
            {/if}
            {#if d.author}
              <span>{d.author}</span>
            {/if}
            <span>{d.time}</span>
            {#if d.duration}
              <span>{d.duration}</span>
            {/if}
          </span>
        </span>
        <span class="bless-deploys__actions">
          {#if d.url && d.state === "ready"}
            <a href={d.url}>{text.open}</a>
          {/if}
          {#if d.state === "ready" && !d.live}
            <button type="button" onclick={() => onrollback?.(d.id)}>
              {text.rollback}
            </button>
          {/if}
          {#if d.state === "failed" || d.state === "canceled"}
            <button type="button" onclick={() => onredeploy?.(d.id)}>
              {text.redeploy}
            </button>
          {/if}
        </span>
      </div>
    </li>
  {/each}
</ul>
