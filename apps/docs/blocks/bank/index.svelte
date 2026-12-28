<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessBalanceCard,
    BlessBudgetBars,
    BlessButton,
    BlessField,
    BlessForm,
    BlessInput,
    BlessInputNumber,
    BlessPinPad,
    BlessSheet,
    BlessText,
    BlessTransactionList,
    useToast,
  } from "blessing-ui";
  import { mockBankApi } from "./api";
  import { useBank } from "./useBank.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const money = { currency: "IDR", locale: "en-ID" } as const;
  const bank = useBank(mockBankApi, "2026-11-19");
  const toastApi = useToast();
  async function onPin(code: string) {
    if (await bank.confirm(code))
      toastApi.toast({
        title: "Transfer sent",
        description: `To ${bank.transfer.to}`,
        color: "success",
      });
  }
</script>

<div class="bank">
  <div class="bank__side">
    <BlessBalanceCard
      label="Circle account"
      amount={bank.balance}
      {...money}
      change={bank.change}
      period="this week"
    >
      <BlessButton size="sm" onclick={bank.start}>Transfer</BlessButton><BlessButton
        size="sm"
        variant="outline"
      >
        Statement
      </BlessButton>
    </BlessBalanceCard>
    <section aria-labelledby="bank-budget">
      <BlessText id="bank-budget" as="h2" size="sm" weight="bold" class="bank__h">
        November budget
      </BlessText>
      <BlessBudgetBars budgets={bank.budgets} {...money} />
    </section>
  </div>
  <section class="bank__main" aria-labelledby="bank-recent">
    <BlessText id="bank-recent" as="h2" size="sm" weight="bold" class="bank__h">Recent</BlessText>
    <BlessTransactionList transactions={bank.transactions} {...money} />
  </section>
  <BlessSheet bind:open={bank.open} side="right" title="Transfer">
    {#if bank.step === "form"}
      <BlessForm onsubmit={bank.next}>
        <BlessField
          label="To"
          required
          error={bank.error && !bank.transfer.to.trim() ? bank.error : undefined}
        >
          <BlessInput bind:value={bank.transfer.to} required placeholder="Name or account number" />
        </BlessField>
        <BlessField
          label="Amount"
          required
          error={bank.error && bank.transfer.to.trim() ? bank.error : undefined}
        >
          <BlessInputNumber
            bind:value={bank.transfer.amount}
            min={0}
            step={50000}
            prefix="Rp"
            locale={money.locale}
          />
        </BlessField>
        <BlessButton type="submit">Next</BlessButton>
      </BlessForm>
    {:else}
      <div class="bank__pin">
        <BlessText as="p" size="sm">
          Enter your PIN to send the money. In this demo, the PIN is 1984.
        </BlessText>
        <BlessPinPad bind:value={bank.pin} invalid={bank.wrongPin} onfinish={onPin} />
        <BlessText as="p" size="sm" aria-live="polite" class="bank__wrong">
          {bank.wrongPin ? "Wrong PIN. Try again." : ""}
        </BlessText>
        <BlessButton
          variant="ghost"
          onclick={() => {
            bank.step = "form";
          }}
        >
          Back
        </BlessButton>
      </div>
    {/if}
  </BlessSheet>
</div>

<style>
  .bank {
    display: grid;
    grid-template-columns: minmax(260px, 1fr) minmax(0, 1.4fr);
    gap: var(--bless-space-6);
    padding: var(--bless-space-6);
    align-items: start;
  }
  .bank__side,
  .bank__main {
    display: grid;
    gap: var(--bless-space-4);
    min-width: 0;
  }
  :global(.bank__h) {
    margin: 0 0 var(--bless-space-2);
  }
  .bank__pin {
    display: grid;
    justify-items: center;
    gap: var(--bless-space-3);
    text-align: center;
  }
  :global(.bank__wrong) {
    min-height: 1.6em;
    margin: 0;
  }
  @media (max-width: 760px) {
    .bank {
      grid-template-columns: minmax(0, 1fr);
      padding: var(--bless-space-4);
    }
  }
</style>
