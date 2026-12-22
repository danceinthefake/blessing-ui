<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { tick, untrack } from "svelte";

  import {
    BlessAddressFields,
    BlessAlert,
    BlessButton,
    BlessCardInput,
    BlessCouponInput,
    BlessDeliveryPicker,
    BlessField,
    BlessGrid,
    BlessInput,
    BlessOrderSummary,
    BlessSteps,
    BlessText,
  } from "blessing-ui";
  import { mockCheckoutApi } from "./api";
  import { steps, useCheckout } from "./useCheckout.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const checkout = useCheckout(mockCheckoutApi, "2026-11-22");

  const money = new Intl.NumberFormat("en-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  });

  // a new step or the thanks replaces the panel: focus follows it, so a screen reader hears where it is
  let panel = $state<HTMLElement>();
  let watching = false;
  $effect(() => {
    void checkout.step;
    const orderId = checkout.orderId;
    if (!watching) return void (watching = true);
    if (!orderId) untrack(() => (checkout.problem = ""));
    tick().then(() => panel?.focus());
  });
</script>

<div class="checkout">
  {#if checkout.orderId}
    <section bind:this={panel} tabindex="-1" class="checkout__done" aria-labelledby="checkout-done">
      <BlessText id="checkout-done" as="h1" size="lg" weight="light">Thank you</BlessText>
      <BlessText as="p">
        Order <strong>{checkout.orderId}</strong>
        is placed. A confirmation is on its way to your email.
      </BlessText>
      <BlessButton href="#" variant="outline">Keep shopping</BlessButton>
    </section>
  {:else}
    <div class="checkout__main">
      <BlessText as="h1" size="lg" weight="light">Checkout</BlessText>
      <BlessSteps bind:value={checkout.step} {steps} clickable label="Checkout steps" />
      <section
        bind:this={panel}
        tabindex="-1"
        class="checkout__panel"
        aria-label={steps[checkout.step].label}
      >
        {#if checkout.step === 0}
          <BlessAddressFields bind:value={checkout.address} label="Delivery address" />
        {:else if checkout.step === 1}
          <BlessDeliveryPicker
            bind:value={checkout.window}
            days={checkout.days}
            currency="IDR"
            locale="en-ID"
          />
        {:else}
          <div class="checkout__card">
            <BlessField label="Card number">
              <BlessCardInput bind:value={checkout.card.number} validate />
            </BlessField>
            <BlessGrid columns={2}>
              <BlessField label="Expiry date" description="MM/YY">
                <BlessInput
                  bind:value={checkout.card.expiry}
                  inputmode="numeric"
                  autocomplete="cc-exp"
                />
              </BlessField>
              <BlessField label="Security code">
                <BlessInput
                  bind:value={checkout.card.cvc}
                  inputmode="numeric"
                  autocomplete="cc-csc"
                />
              </BlessField>
            </BlessGrid>
            <BlessText as="p" size="xs" muted>
              Test cards: 4242 4242 4242 4242 pays, 4000 0000 0000 0002 is declined.
            </BlessText>
          </div>
        {/if}
        {#if checkout.problem}
          <BlessAlert color="danger" class="checkout__problem">{checkout.problem}</BlessAlert>
        {/if}
      </section>
      <div class="checkout__actions">
        {#if checkout.step > 0}
          <BlessButton variant="outline" onclick={checkout.back}>Back</BlessButton>
        {/if}
        <BlessButton loading={checkout.placing} onclick={checkout.next}>
          {checkout.step === steps.length - 1 ? `Pay ${money.format(checkout.total)}` : "Continue"}
        </BlessButton>
      </div>
    </div>
    <aside class="checkout__aside" aria-label="Your order">
      <BlessOrderSummary
        lines={checkout.lines}
        currency="IDR"
        locale="en-ID"
        discount={checkout.discount}
        discountLabel={checkout.coupon?.code}
        shipping={checkout.shipping}
        tax={checkout.tax}
      />
      <BlessCouponInput
        applied={checkout.coupon && {
          code: checkout.coupon.code,
          saving: `${checkout.coupon.percent}% off`,
        }}
        error={checkout.couponError}
        loading={checkout.couponLoading}
        uppercase
        onapply={checkout.applyCoupon}
        onremove={() => {
          checkout.coupon = undefined;
        }}
      />
      <BlessText as="p" size="xs" muted>Try the code BLESS10.</BlessText>
    </aside>
  {/if}
</div>

<style>
  .checkout {
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    gap: var(--bless-space-8);
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .checkout__main {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
  }
  .checkout__panel {
    display: grid;
    gap: var(--bless-space-4);
  }
  .checkout__panel:focus,
  .checkout__done:focus {
    outline: none;
  }
  .checkout__card {
    display: grid;
    gap: var(--bless-space-4);
  }
  .checkout__actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--bless-space-2);
  }
  .checkout__aside {
    display: grid;
    gap: var(--bless-space-4);
    align-content: start;
    position: sticky;
    top: var(--bless-space-4);
    align-self: start;
  }
  .checkout__done {
    grid-column: 1 / -1;
    display: grid;
    gap: var(--bless-space-4);
    justify-items: start;
    max-width: 36rem;
  }
  @media (max-width: 760px) {
    .checkout {
      grid-template-columns: minmax(0, 1fr);
      padding-inline: var(--bless-space-4);
    }
    .checkout__aside {
      position: static;
    }
  }
</style>
