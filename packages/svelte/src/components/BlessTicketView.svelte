<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessTicketStatus = "open" | "pending" | "solved";
  export type BlessTicketPriority = "low" | "normal" | "high" | "urgent";

  export interface BlessTicketMessage {
    id: string;
    from: string;
    role: "customer" | "agent" | "note";
    time: string;
    body: string;
  }

  export interface BlessTicketViewProps extends BlessExpressionOptions {
    subject: string;
    number: string;
    customer: { name: string; email?: string };
    priority?: BlessTicketPriority;
    messages: BlessTicketMessage[];
    status?: BlessTicketStatus;
    labels?: Partial<
      Record<BlessTicketStatus, string> &
        Record<BlessTicketPriority, string> & {
          status: string;
          priority: string;
          reply: string;
          note: string;
          send: string;
          addNote: string;
          internal: string;
          placeholder: string;
        }
    >;
    class?: string;
    onreply?: (body: string, internal: boolean) => void;
    onstatus?: (status: BlessTicketStatus) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessTicketView.css";

  let {
    expression,
    expressionMotion,
    subject,
    number,
    customer,
    priority = "normal",
    messages,
    status = $bindable<BlessTicketStatus>("open"),
    labels,
    class: className = "",
    onreply,
    onstatus,
    ...rest
  }: BlessTicketViewProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTicketView");
  const text = $derived({
    open: "Open",
    pending: "Waiting for the customer",
    solved: "Solved",
    low: "Low",
    normal: "Normal",
    high: "High",
    urgent: "Urgent",
    status: "Status",
    priority: "Priority",
    reply: "Reply",
    note: "Internal note",
    send: "Send the reply",
    addNote: "Add the note",
    internal: "Only your team sees this note.",
    placeholder: "Write a message",
    ...(pack() as Partial<Record<string, string>>),
    ...labels,
  });

  const uid = $props.id();
  let mode = $state<"reply" | "note">("reply");
  let body = $state("");

  const PRIO = { low: "▽", normal: "○", high: "△", urgent: "▲" } as const;

  function send() {
    const b = body.trim();
    if (!b) return;
    onreply?.(b, mode === "note");
    body = "";
  }
</script>

<article
  class={["bless-tkview", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <header class="bless-tkview__head">
    <span class="bless-tkview__number">{number}</span>
    <h2 class="bless-tkview__subject">{subject}</h2>
    <div class="bless-tkview__meta">
      <span>
        {customer.name}{#if customer.email}{" · "}{customer.email}{/if}
      </span>
      <span class={["bless-tkview__prio", `is-${priority}`].join(" ")}>
        <span aria-hidden="true">{PRIO[priority]}</span>
        {text.priority}: {text[priority]}
      </span>
      <label class="bless-tkview__status">
        <span>{text.status}</span>
        <select
          bind:value={status}
          onchange={(e) =>
            onstatus?.((e.currentTarget as HTMLSelectElement).value as BlessTicketStatus)}
        >
          <option value="open">{text.open}</option>
          <option value="pending">{text.pending}</option>
          <option value="solved">{text.solved}</option>
        </select>
      </label>
    </div>
  </header>
  <ol class="bless-tkview__thread" role="list">
    {#each messages as m (m.id)}
      <li class={["bless-tkview__msg", `is-${m.role}`].join(" ")}>
        <div class="bless-tkview__box">
          <div class="bless-tkview__from">
            <BlessAvatar name={m.from} alt="" size="xs" />
            <strong>{m.from}</strong>
            {#if m.role === "note"}
              <span class="bless-tkview__tag">{text.note}</span>
            {/if}
            <span class="bless-tkview__time">{m.time}</span>
          </div>
          <p class="bless-tkview__body">{m.body}</p>
        </div>
      </li>
    {/each}
  </ol>
  <form
    class={["bless-tkview__reply", `is-${mode}`].join(" ")}
    onsubmit={(e) => (e.preventDefault(), send())}
  >
    <div class="bless-tkview__modes" role="radiogroup" aria-label={text.reply}>
      <label>
        <input type="radio" name={`${uid}-mode`} value="reply" bind:group={mode} />
        {text.reply}
      </label>
      <label>
        <input type="radio" name={`${uid}-mode`} value="note" bind:group={mode} />
        {text.note}
      </label>
    </div>
    <textarea
      bind:value={body}
      rows="4"
      aria-label={mode === "note" ? text.note : text.reply}
      placeholder={text.placeholder}
      aria-describedby={mode === "note" ? `${uid}-internal` : undefined}></textarea>
    {#if mode === "note"}
      <p id={`${uid}-internal`} class="bless-tkview__hint">{text.internal}</p>
    {/if}
    <BlessButton type="submit" size="sm" disabled={!body.trim()}>
      {mode === "note" ? text.addNote : text.send}
    </BlessButton>
  </form>
</article>
