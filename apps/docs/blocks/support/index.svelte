<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessBadge,
    BlessButton,
    BlessEmpty,
    BlessField,
    BlessSelect,
    BlessSlaTimer,
    BlessTabs,
    BlessText,
    BlessTicketView,
    useToast,
    type BlessTicketPriority,
    type BlessTicketStatus,
  } from "blessing-ui";
  import { mockSupportApi } from "./api";
  import { nextDeadline, type Hours, type Ticket } from "./domain";
  import { useSupport } from "./useSupport.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  // the team works Monday to Friday, 09:00 to 17:00 in Jakarta; "now" is Monday morning
  const HOURS: Hours = { days: [0, 1, 2, 3, 4], open: 9 * 60, close: 17 * 60, offset: 7 * 60 };
  const NOW = "2026-11-23T03:30:00Z";
  const support = useSupport(mockSupportApi, HOURS);
  const toastApi = useToast();

  const PRIORITY: Record<BlessTicketPriority, string> = {
    urgent: "Urgent",
    high: "High",
    normal: "Normal",
    low: "Low",
  };
  const COLOR = { urgent: "danger", high: "warning", normal: "info", low: "text" } as const;
  const priorities = Object.entries(PRIORITY).map(([value, label]) => ({
    value: value as BlessTicketPriority,
    label,
  }));
  const tabs = [
    { value: "open", label: "To do" },
    { value: "solved", label: "Solved" },
  ];
  function getView() {
    return support.solved ? "solved" : "open";
  }
  function setView(v: string) {
    support.solved = v === "solved";
  }

  const fmt = (o: Intl.DateTimeFormatOptions) => (iso: string) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", ...o }).format(Date.parse(iso));
  const stamp = fmt({
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
  const clock = fmt({ weekday: "short", hour: "2-digit", minute: "2-digit" });
  const windowOf = (from: string, to: string) => (Date.parse(to) - Date.parse(from)) / 60_000;
  function dueText(t: Ticket) {
    const d = nextDeadline(t, HOURS);
    if (!d) return "Done";
    return d < NOW ? `Late since ${clock(d)}` : `Due ${clock(d)}`;
  }

  async function onReply(body: string, internal: boolean) {
    await support.reply(body, internal);
    toastApi.toast({ title: internal ? "Note added" : "Reply sent", color: "success" });
  }
  async function onStatus(s: BlessTicketStatus) {
    await support.setStatus(s);
    if (s === "solved")
      toastApi.toast({ title: `#${support.open?.number} is solved`, color: "success" });
  }
</script>

<div class="desk">
  <BlessText as="h1" size="lg" weight="light">Support</BlessText>
  <div class="desk__body" class:is-open={!!support.open}>
    <section class="desk__queue" aria-label="Tickets">
      <BlessTabs bind:value={getView, setView} {tabs} label="Queue">
        <ul role="list" class="desk__list">
          {#each support.shown as t (t.id)}
            <li>
              <button
                type="button"
                class="desk__row"
                aria-current={t.id === support.openId ? "true" : undefined}
                onclick={() => {
                  support.openId = t.id;
                }}
              >
                <span class="desk__line">
                  <strong>{t.subject}</strong>
                  <BlessBadge color={COLOR[t.priority]} variant="outline">
                    {PRIORITY[t.priority]}
                  </BlessBadge>
                </span>
                <span class="desk__line desk__muted">
                  <span>#{t.number} · {t.customer.name}</span>
                  <span>{dueText(t)}</span>
                </span>
              </button>
            </li>
          {/each}
        </ul>
        {#if !support.shown.length}
          <BlessEmpty title="No tickets here" />
        {/if}
      </BlessTabs>
    </section>
    {#if support.open && support.limits}
      <section class="desk__ticket" aria-label="Ticket">
        <div class="desk__back">
          <BlessButton
            size="sm"
            variant="ghost"
            onclick={() => {
              support.openId = "";
            }}
          >
            Back to the queue
          </BlessButton>
        </div>
        <div class="desk__limits">
          <BlessSlaTimer
            label="First reply"
            due={support.limits.reply}
            window={windowOf(support.open.created, support.limits.reply)}
            warn={30}
            now={NOW}
            met={support.limits.replied}
          />
          <BlessSlaTimer
            label="Resolve"
            due={support.limits.resolve}
            window={windowOf(support.open.created, support.limits.resolve)}
            warn={120}
            now={NOW}
            met={support.limits.resolved}
          />
        </div>
        <BlessField label="Priority" class="desk__priority">
          <BlessSelect
            value={support.open.priority}
            options={priorities}
            onchange={(p) => p && support.setPriority(p)}
          />
        </BlessField>
        <BlessTicketView
          subject={support.open.subject}
          number={`#${support.open.number}`}
          customer={support.open.customer}
          priority={support.open.priority}
          messages={support.open.messages.map((m) => ({ ...m, time: stamp(m.at) }))}
          status={support.open.status}
          onstatus={onStatus}
          onreply={onReply}
        />
      </section>
    {:else}
      <BlessEmpty class="desk__ticket desk__none" title="No ticket open">
        Pick a ticket in the queue.
      </BlessEmpty>
    {/if}
  </div>
</div>

<style>
  .desk {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 72rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .desk__body {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    gap: var(--bless-space-6);
    align-items: start;
  }
  :global(.desk__ticket) {
    display: grid;
    gap: var(--bless-space-4);
    align-content: start;
  }
  .desk__list {
    margin: 0;
    padding: var(--bless-space-3) 0 0;
  }
  .desk__row {
    display: grid;
    gap: var(--bless-space-1);
    width: 100%;
    padding: var(--bless-space-3);
    border: 0;
    border-block-end: var(--bless-border-width) solid var(--bless-color-border);
    background: none;
    color: inherit;
    font: inherit;
    font-size: var(--bless-text-sm);
    text-align: start;
    cursor: pointer;
  }
  .desk__row:hover strong {
    text-decoration: underline;
  }
  /* the open ticket has a bar and no fill, so its muted line keeps its contrast */
  .desk__row[aria-current] {
    box-shadow: inset 4px 0 0 var(--bless-color-accent);
  }
  .desk__row:focus-visible {
    outline: 2px solid var(--bless-color-accent);
    outline-offset: -2px;
  }
  .desk__line {
    display: flex;
    justify-content: space-between;
    gap: var(--bless-space-3);
  }
  .desk__muted {
    font-size: var(--bless-text-xs);
    color: var(--bless-color-text-muted);
  }
  .desk__limits {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--bless-space-4);
  }
  :global(.desk__priority) {
    max-width: 12rem;
  }
  .desk__back {
    display: none;
  }
  @media (max-width: 760px) {
    .desk {
      padding-inline: var(--bless-space-4);
    }
    /* a phone shows one pane: the queue, or the open ticket */
    .desk__body {
      grid-template-columns: 1fr;
    }
    .desk__body.is-open .desk__queue,
    :global(.desk__body:not(.is-open)) :global(.desk__ticket) {
      display: none;
    }
    .desk__back {
      display: block;
    }
    .desk__limits {
      grid-template-columns: 1fr;
    }
  }
</style>
