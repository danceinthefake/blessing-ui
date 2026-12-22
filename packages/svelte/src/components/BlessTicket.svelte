<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTicketProps extends BlessExpressionOptions {
    event: string;
    subtitle?: string;
    date?: string;
    time?: string;
    venue?: string;
    seat?: string;
    holder?: string;
    code?: string;
    qr?: boolean[][];
    labels?: Partial<{
      date: string;
      time: string;
      venue: string;
      seat: string;
      holder: string;
      code: string;
    }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessQrCode from "./BlessQrCode.svelte";
  import "@blessing-ui/core/styles/components/BlessTicket.css";

  let {
    expression,
    expressionMotion,
    event,
    subtitle,
    date,
    time,
    venue,
    seat,
    holder,
    code,
    qr,
    labels,
    class: className = "",
    ...rest
  }: BlessTicketProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTicket");
  const text = $derived({
    date: "Date",
    time: "Time",
    venue: "Venue",
    seat: "Seat",
    holder: "Name",
    code: "Ticket code",
    ...(pack() as Partial<Record<string, string>>),
    ...labels,
  });

  const fields = $derived(
    (["date", "time", "venue", "seat", "holder"] as const)
      .filter((k) => {
        const v = { date, time, venue, seat, holder }[k];
        return v;
      })
      .map((k) => ({
        key: k,
        label: text[k],
        value: { date, time, venue, seat, holder }[k]!,
      })),
  );
</script>

<article
  class={["bless-ticket", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-ticket__main">
    <h3 class="bless-ticket__event">{event}</h3>
    {#if subtitle}
      <p class="bless-ticket__subtitle">{subtitle}</p>
    {/if}
    <dl class="bless-ticket__fields">
      {#each fields as f (f.key)}
        <div class={`is-${f.key}`}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      {/each}
    </dl>
  </div>
  {#if qr || code}
    <div class="bless-ticket__stub">
      {#if qr}
        <BlessQrCode matrix={qr} value={code ? `${text.code}: ${code}` : text.code} size={112} />
      {/if}
      {#if code}
        <p class="bless-ticket__code">
          <span class="bless-ticket__code-label">{text.code}</span>
          <code>{code}</code>
        </p>
      {/if}
    </div>
  {/if}
</article>
