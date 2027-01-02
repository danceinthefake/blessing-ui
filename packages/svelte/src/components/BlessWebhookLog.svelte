<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessWebhookDelivery {
    id: string | number;
    /** the name of the event, for example `episode.published` */
    event: string;
    /** the HTTP status of the reply; none while it is on its way */
    status?: number;
    /** when it was sent, as text */
    time: string;
    /** how long the reply took, in ms */
    duration?: number;
    /** the body that was sent: a text, or data that shows as JSON */
    request?: unknown;
    /** the body of the reply: a text, or data that shows as JSON */
    response?: unknown;
  }

  export interface BlessWebhookLogLabels {
    title: string;
    pending: string;
    ok: string;
    failed: string;
    retry: string;
    request: string;
    response: string;
    empty: string;
  }

  export interface BlessWebhookLogProps extends BlessExpressionOptions {
    deliveries: BlessWebhookDelivery[];
    /** ids that are being sent again: their retry button spins */
    retrying?: (string | number)[];
    labels?: Partial<BlessWebhookLogLabels>;
    class?: string;
    onretry?: (id: string | number) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { tick } from "svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/reveal.css";
  import "@blessing-ui/core/styles/components/BlessWebhookLog.css";

  let {
    expression,
    expressionMotion,
    deliveries,
    retrying,
    labels,
    class: className = "",
    onretry,
    ...rest
  }: BlessWebhookLogProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessWebhookLog");
  const text = $derived<BlessWebhookLogLabels>({
    title: "Webhook deliveries",
    pending: "Pending",
    ok: "Delivered",
    failed: "Failed",
    retry: "Send again",
    request: "Request",
    response: "Response",
    empty: "No deliveries yet",
    ...(pack() as Partial<BlessWebhookLogLabels>),
    ...labels,
  });

  function stateOf(d: BlessWebhookDelivery): "pending" | "ok" | "failed" {
    if (d.status === undefined) return "pending";
    return d.status >= 200 && d.status < 300 ? "ok" : "failed";
  }

  function show(v: unknown): string {
    return typeof v === "string" ? v : JSON.stringify(v, null, 2);
  }

  let root = $state<HTMLElement>();

  // A delivery that succeeds drops its retry button. Move focus from that button to its row.
  $effect.pre(() => {
    void deliveries.map((d) => d.status);
    const button = root?.querySelector<HTMLElement>(".bless-hooks__retry:focus");
    if (!button) return;
    const row = button.closest("li");
    void tick().then(() => {
      if (!button.isConnected) row?.querySelector("summary")?.focus();
    });
  });
</script>

<section
  bind:this={root}
  class={["bless-hooks", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  {#if !deliveries.length}
    <p class="bless-hooks__empty">{text.empty}</p>
  {:else}
    <ul class="bless-stagger bless-hooks__list">
      {#each deliveries as d (d.id)}
        {@const deliveryState = stateOf(d)}
        <li class={`bless-hooks__item is-${deliveryState}`}>
          <details class="bless-hooks__details">
            <summary class="bless-disclosure bless-hooks__head">
              <span class="bless-hooks__status">
                <span class="bless-hooks__dot" aria-hidden="true"></span>
                <strong>{d.status ?? "…"}</strong>
                <span class="bless-hooks__state">{text[deliveryState]}</span>
              </span>
              <code class="bless-hooks__event">{d.event}</code>
              <span class="bless-hooks__time">
                {d.time}{#if d.duration !== undefined}{" · "}{d.duration} ms{/if}
              </span>
            </summary>
            <div class="bless-hooks__body">
              {#if d.request !== undefined}
                <section>
                  <p class="bless-hooks__label">{text.request}</p>
                  <pre class="bless-hooks__data">{show(d.request)}</pre>
                </section>
              {/if}
              {#if d.response !== undefined}
                <section>
                  <p class="bless-hooks__label">{text.response}</p>
                  <pre class="bless-hooks__data">{show(d.response)}</pre>
                </section>
              {/if}
            </div>
          </details>
          <span class="bless-hooks__side">
            {#if deliveryState === "failed"}
              <BlessButton
                class="bless-hooks__retry"
                size="sm"
                variant="outline"
                loading={retrying?.includes(d.id)}
                onclick={() => onretry?.(d.id)}
              >
                {text.retry}
              </BlessButton>
            {/if}
          </span>
        </li>
      {/each}
    </ul>
  {/if}
</section>
