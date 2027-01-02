<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessAlert,
    BlessAlertDialog,
    BlessButton,
    BlessCard,
    BlessGrid,
    BlessInvoice,
    BlessModal,
    BlessQuotaUsage,
    BlessRadio,
    BlessRadioGroup,
    BlessSheet,
    BlessTable,
    BlessText,
    useToast,
  } from "blessing-ui";
  import { mockBillingApi } from "./api";
  import { useBilling } from "./useBilling.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const billing = useBilling(mockBillingApi);
  const toastApi = useToast();
  const money = new Intl.NumberFormat("en-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  });
  const day = (iso: string) =>
    iso
      ? new Intl.DateTimeFormat("en-ID", { dateStyle: "long", timeZone: "UTC" }).format(
          new Date(`${iso}T00:00:00Z`),
        )
      : "";
  const STATUS = { draft: "Draft", sent: "Sent", paid: "Paid", overdue: "Overdue" };

  const columns = [
    { key: "number" as const, label: "Invoice", header: true },
    { key: "issued" as const, label: "Issued" },
    { key: "amount" as const, label: "Amount", align: "right" as const },
    { key: "status" as const, label: "Status" },
  ];
  const rows = $derived(
    (billing.account?.bills ?? []).map((b) => ({
      number: b.number,
      issued: day(b.issued),
      amount: money.format(billing.total(b)),
      status: STATUS[b.status],
    })),
  );

  let busy = $state(false);
  async function run(job: () => Promise<unknown>) {
    busy = true;
    try {
      return await job();
    } finally {
      busy = false;
    }
  }

  let open = $state(false);
  let shownNumber = $state("");
  const shown = $derived(billing.account?.bills.find((b) => b.number === shownNumber));
  function view(number: string) {
    shownNumber = number;
    open = true;
  }
  async function onPay() {
    await run(() => billing.pay(shown!));
    open = false;
    toastApi.toast({ title: `${shownNumber} is paid`, color: "success" });
  }

  let changing = $state(false);
  let next = $state("");
  let problem = $state("");
  function startChange() {
    next = billing.account!.plan;
    problem = "";
    changing = true;
  }
  async function onChange() {
    problem = (await run(() => billing.changePlan(next))) as string;
    if (problem) return;
    changing = false;
    toastApi.toast({ title: `You are on ${billing.plan!.name} now`, color: "success" });
  }

  let cancelling = $state(false);
  async function onCancel() {
    await run(billing.cancel);
    cancelling = false;
  }
  const onResume = () => run(billing.resume);
</script>

<div class="billing">
  <BlessText as="h1" size="lg" weight="light">Billing</BlessText>
  {#if !billing.account}
    <BlessText as="p" muted>Loading the account…</BlessText>
  {:else}
    {#if billing.overdue.length}
      <BlessAlert color="danger" title="An invoice is overdue" class="billing__overdue">
        <p>You owe {money.format(billing.owed)}. Pay it to keep the Team features.</p>
        <BlessButton
          size="sm"
          onclick={() => {
            view(billing.overdue[0].number);
          }}
        >
          Pay {billing.overdue[0].number}
        </BlessButton>
      </BlessAlert>
    {/if}
    <BlessGrid min="16rem" class="billing__cards">
      <BlessCard label="Plan">
        <div class="billing__card">
          <BlessText as="h2" size="lg" weight="bold">{billing.plan?.name}</BlessText>
          <BlessText as="p">{money.format(billing.plan?.price ?? 0)} a month</BlessText>
          <BlessText as="p" size="sm" muted>
            {billing.account.ends
              ? `Ends on ${day(billing.account.ends)}`
              : `Renews on ${day(billing.account.renews)}`}
          </BlessText>
          <div class="billing__actions">
            {#if !billing.account.ends}
              <BlessButton size="sm" variant="outline" onclick={startChange}>
                Change plan
              </BlessButton><BlessButton
                size="sm"
                variant="ghost"
                onclick={() => {
                  cancelling = true;
                }}
              >
                Cancel plan
              </BlessButton>
            {:else}
              <BlessButton size="sm" variant="outline" loading={busy} onclick={onResume}>
                Keep the plan
              </BlessButton>
            {/if}
          </div>
        </div>
      </BlessCard>
      <BlessCard label="Usage">
        <BlessQuotaUsage
          quotas={[
            { label: "Seats", used: billing.account.usage.seats, limit: billing.plan?.seats ?? 0 },
            {
              label: "Storage",
              used: billing.account.usage.storage,
              limit: billing.plan?.storage ?? 0,
              unit: "GB",
            },
          ]}
          locale="en-ID"
        />
      </BlessCard>
      <BlessCard label="Card">
        <div class="billing__card">
          <BlessText as="p" weight="bold">
            {billing.account.card.brand} ending in {billing.account.card.last4}
          </BlessText>
          <BlessText as="p" size="sm" muted>Expires {billing.account.card.expires}</BlessText>
        </div>
      </BlessCard>
    </BlessGrid>
    <section class="billing__bills" aria-labelledby="billing-bills">
      <BlessText id="billing-bills" as="h2" size="md" weight="bold">Invoices</BlessText>
      <BlessTable {columns} {rows} rowKey="number">
        {#snippet cell({ column, value, row })}
          {#if column.key === "number"}
            <BlessButton
              size="sm"
              variant="ghost"
              onclick={() => {
                view(String(value));
              }}
            >
              {value}
            </BlessButton>{:else}{value}
          {/if}
        {/snippet}
      </BlessTable>
    </section>
  {/if}
  <BlessSheet bind:open title={shown?.number} size="40rem">
    {#if shown}
      <BlessInvoice
        {...shown}
        from={{ name: "Awan Kerja", lines: ["Jl. Dago 88", "Bandung 40135"] }}
        to={{ name: "Toko Senja", lines: ["Jl. Riau 5", "Bandung 40115"] }}
        currency="IDR"
        locale="en-ID"
      />
    {/if}
    {#snippet footer()}
      {#if shown && shown.status !== "paid"}
        <BlessButton loading={busy} onclick={onPay}>
          Pay {money.format(billing.total(shown))} with {billing.account?.card.brand}
          {billing.account?.card.last4}
        </BlessButton>{/if}
    {/snippet}
  </BlessSheet>
  <BlessModal bind:open={changing} title="Change plan" size="sm">
    <div class="billing__change">
      <BlessRadioGroup bind:value={next} label="Plan">
        {#each billing.account?.plans as p (p.id)}
          <BlessRadio
            value={p.id}
            description={`${money.format(p.price)} a month · ${p.seats} seats · ${p.storage} GB`}
          >
            {p.name}
          </BlessRadio>
        {/each}
      </BlessRadioGroup>
      {#if problem}
        <BlessAlert color="danger" class="billing__problem">{problem}</BlessAlert>
      {/if}
      <BlessButton loading={busy} onclick={onChange}>Save</BlessButton>
    </div>
  </BlessModal>
  <BlessAlertDialog
    bind:open={cancelling}
    title="Cancel the plan?"
    description={`You keep it until ${day(billing.account?.renews ?? "")}. After that, the team cannot sign in.`}
    labels={{ confirm: "Cancel plan", cancel: "Keep it" }}
    loading={busy}
    onconfirm={onCancel}
  />
</div>

<style>
  .billing {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 64rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  :global(.billing__overdue) :global(p) {
    margin: 0 0 var(--bless-space-3);
  }
  .billing__card {
    display: grid;
    gap: var(--bless-space-2);
    justify-items: start;
  }
  .billing__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--bless-space-2);
    margin-top: var(--bless-space-2);
  }
  .billing__bills,
  .billing__change {
    display: grid;
    gap: var(--bless-space-4);
  }
  .billing__change {
    justify-items: start;
  }
  @media (max-width: 760px) {
    .billing {
      padding-inline: var(--bless-space-4);
    }
  }
</style>
